'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');
const { getAgentRootDir, isAgentConfigurable, resolveSelectedAgents } = require('./harness-detection.cjs');
const { loadHeimdallState } = require('./profiles.cjs');

const DEFAULT_HARNESS_IDS = ['claude', 'gemini', 'codex', 'hermes', 'openclaw', 'vscode', 'agents'];

function isDanglingSymlink(targetPath) {
  try {
    fs.lstatSync(targetPath);
    return !fs.existsSync(targetPath);
  } catch {
    return false;
  }
}

const AGENTS_DIR_HARNESSES = new Set(['claude', 'gemini', 'codex', 'openclaw', 'vscode']);

function checkHarnessLinks(harnesses) {
  const active = harnesses.filter((h) => h.dir && fs.existsSync(h.dir));
  if (active.length === 0) {
    return {
      id: 'harness-links',
      name: 'Harness Links',
      status: 'warn',
      message: 'No installed AI harness directories found.',
      remediation: 'Run: node setup.mjs --link --clean --yes'
    };
  }

  const broken = [];
  const missing = [];
  for (const harness of active) {
    const subs = AGENTS_DIR_HARNESSES.has(harness.id) ? ['skills', 'agents'] : ['skills'];
    for (const sub of subs) {
      const target = path.join(harness.dir, sub);
      if (isDanglingSymlink(target)) {
        broken.push(`${harness.id}/${sub}`);
        continue;
      }
      if (!fs.existsSync(target)) {
        missing.push(`${harness.id}/${sub}`);
        continue;
      }
      try {
        for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
          if (entry.isSymbolicLink() && isDanglingSymlink(path.join(target, entry.name))) {
            broken.push(`${harness.id}/${sub}/${entry.name}`);
          }
        }
      } catch {
        // Ignore unreadable entries
      }
    }
  }

  if (broken.length > 0) {
    return {
      id: 'harness-links',
      name: 'Harness Links',
      status: 'fail',
      message: `Broken symlinks/junctions: ${broken.join(', ')}`,
      remediation: 'Run: node setup.mjs --link --clean --yes'
    };
  }

  if (missing.length > 0) {
    return {
      id: 'harness-links',
      name: 'Harness Links',
      status: 'warn',
      message: `Unlinked directories: ${missing.join(', ')}`,
      remediation: 'Run: node setup.mjs sync'
    };
  }

  return {
    id: 'harness-links',
    name: 'Harness Links',
    status: 'pass',
    message: `Verified skills & agents across ${active.map((h) => h.id).join(', ')}.`
  };
}

function isLocalPathArg(val) {
  const str = String(val);
  if (!str || str.startsWith('-') || /^https?:\/\//i.test(str)) return false;
  return str.includes('/') || str.includes('\\');
}

function checkMcpEntrypoints(rootDir) {
  const resolvedPath = path.join(rootDir, 'config', 'mcp.resolved.json');
  if (!fs.existsSync(resolvedPath)) {
    return {
      id: 'mcp-entrypoints',
      name: 'MCP Entrypoints',
      status: 'warn',
      message: 'config/mcp.resolved.json not found.',
      remediation: 'Run: node scripts/resolve-mcp.mjs'
    };
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(resolvedPath, 'utf8'));
  } catch (err) {
    return {
      id: 'mcp-entrypoints',
      name: 'MCP Entrypoints',
      status: 'fail',
      message: `Invalid JSON in config/mcp.resolved.json: ${err.message}`,
      remediation: 'Run: node scripts/resolve-mcp.mjs'
    };
  }

  const servers = data.mcpServers || {};
  const failures = [];

  for (const [id, srv] of Object.entries(servers)) {
    if (!srv || srv.disabled === true || !srv.config) continue;
    const { command, args, env } = srv.config;
    if (!command) continue;

    if (String(command).includes('_UNRESOLVED}}')) {
      failures.push(`${id} (unresolved command)`);
      continue;
    }

    if (isLocalPathArg(command) && !fs.existsSync(command)) {
      failures.push(`${id} (missing command: ${command})`);
      continue;
    }

    if (Array.isArray(args)) {
      for (const rawArg of args) {
        const entry = String(rawArg);
        if (entry.includes('_UNRESOLVED}}')) {
          failures.push(`${id} (unresolved arg: ${entry})`);
          break;
        }
        if (isLocalPathArg(entry) && !fs.existsSync(entry)) {
          failures.push(`${id} (missing path: ${entry})`);
          break;
        }
      }
    }

    if (env && typeof env === 'object') {
      for (const [k, v] of Object.entries(env)) {
        if (String(v).includes('_UNRESOLVED}}')) {
          failures.push(`${id} (unresolved env: ${k})`);
          break;
        }
      }
    }
  }

  if (failures.length > 0) {
    return {
      id: 'mcp-entrypoints',
      name: 'MCP Entrypoints',
      status: 'fail',
      message: `Invalid enabled MCP servers: ${failures.join('; ')}`,
      remediation: 'Run: node scripts/resolve-mcp.mjs'
    };
  }

  return {
    id: 'mcp-entrypoints',
    name: 'MCP Entrypoints',
    status: 'pass',
    message: 'All enabled local MCP server entrypoints exist.'
  };
}

function checkClaudeHooks(rootDir, claudeDir, claudeSettingsPath) {
  const hookScript = path.join(rootDir, 'hooks', 'heimdall-hook.cjs');
  if (!fs.existsSync(hookScript)) {
    return {
      id: 'claude-hooks',
      name: 'Claude Lifecycle Hooks',
      status: 'fail',
      message: 'hooks/heimdall-hook.cjs is missing from repository.',
      remediation: 'Restore hooks/heimdall-hook.cjs from git.'
    };
  }

  const settingsFile = claudeSettingsPath || (claudeDir ? path.join(claudeDir, 'settings.json') : null);
  if (!settingsFile || !fs.existsSync(settingsFile)) {
    return {
      id: 'claude-hooks',
      name: 'Claude Lifecycle Hooks',
      status: 'pass',
      message: 'Claude settings.json not present; hook registration skipped.'
    };
  }

  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));
  } catch (err) {
    return {
      id: 'claude-hooks',
      name: 'Claude Lifecycle Hooks',
      status: 'fail',
      message: `Invalid JSON in Claude settings.json: ${err.message}`,
      remediation: 'Fix JSON syntax in ~/.claude/settings.json and re-run setup.'
    };
  }

  if (!parsed || !parsed.hooks || !JSON.stringify(parsed.hooks).includes('heimdall-hook.cjs')) {
    return {
      id: 'claude-hooks',
      name: 'Claude Lifecycle Hooks',
      status: 'warn',
      message: 'Claude settings.json does not reference heimdall-hook.cjs.',
      remediation: 'Run: node setup.mjs --agents claude --link --yes'
    };
  }

  return {
    id: 'claude-hooks',
    name: 'Claude Lifecycle Hooks',
    status: 'pass',
    message: 'Claude settings.json registers heimdall-hook.cjs.'
  };
}

function checkAntigravityHooks(rootDir, geminiDir) {
  const hookScript = path.join(rootDir, 'hooks', 'heimdall-hook.cjs');
  if (!fs.existsSync(hookScript)) {
    return {
      id: 'antigravity-hooks',
      name: 'Antigravity Lifecycle Hooks',
      status: 'fail',
      message: 'hooks/heimdall-hook.cjs is missing from repository.',
      remediation: 'Restore hooks/heimdall-hook.cjs from git.'
    };
  }
  if (!geminiDir || !fs.existsSync(geminiDir)) {
    return {
      id: 'antigravity-hooks',
      name: 'Antigravity Lifecycle Hooks',
      status: 'pass',
      message: 'Antigravity directory not present; hook registration skipped.'
    };
  }
  const hooksFile = path.join(geminiDir, 'config', 'hooks.json');
  if (!fs.existsSync(hooksFile)) {
    return {
      id: 'antigravity-hooks',
      name: 'Antigravity Lifecycle Hooks',
      status: 'warn',
      message: '~/.gemini/config/hooks.json not found.',
      remediation: 'Run: node setup.mjs --agents gemini --link --yes'
    };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(hooksFile, 'utf8'));
    if (!JSON.stringify(parsed).includes('heimdall-hook.cjs')) {
      return {
        id: 'antigravity-hooks',
        name: 'Antigravity Lifecycle Hooks',
        status: 'warn',
        message: '~/.gemini/config/hooks.json does not reference heimdall-hook.cjs.',
        remediation: 'Run: node setup.mjs --agents gemini --link --yes'
      };
    }
  } catch (err) {
    return {
      id: 'antigravity-hooks',
      name: 'Antigravity Lifecycle Hooks',
      status: 'fail',
      message: `Invalid JSON in ~/.gemini/config/hooks.json: ${err.message}`,
      remediation: 'Fix JSON syntax in ~/.gemini/config/hooks.json and re-run setup.'
    };
  }
  return {
    id: 'antigravity-hooks',
    name: 'Antigravity Lifecycle Hooks',
    status: 'pass',
    message: '~/.gemini/config/hooks.json registers heimdall-hook.cjs.'
  };
}

function checkCodexHooks(rootDir, codexDir) {
  const hookScript = path.join(rootDir, 'hooks', 'heimdall-hook.cjs');
  if (!fs.existsSync(hookScript)) {
    return {
      id: 'codex-hooks',
      name: 'Codex Lifecycle Hooks',
      status: 'fail',
      message: 'hooks/heimdall-hook.cjs is missing from repository.',
      remediation: 'Restore hooks/heimdall-hook.cjs from git.'
    };
  }
  if (!codexDir || !fs.existsSync(codexDir)) {
    return {
      id: 'codex-hooks',
      name: 'Codex Lifecycle Hooks',
      status: 'pass',
      message: 'Codex directory not present; hook registration skipped.'
    };
  }
  const hooksFile = path.join(codexDir, 'hooks.json');
  if (!fs.existsSync(hooksFile)) {
    return {
      id: 'codex-hooks',
      name: 'Codex Lifecycle Hooks',
      status: 'warn',
      message: '~/.codex/hooks.json not found.',
      remediation: 'Run: node setup.mjs --agents codex --link --yes'
    };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(hooksFile, 'utf8'));
    if (!JSON.stringify(parsed).includes('heimdall-hook.cjs')) {
      return {
        id: 'codex-hooks',
        name: 'Codex Lifecycle Hooks',
        status: 'warn',
        message: '~/.codex/hooks.json does not reference heimdall-hook.cjs.',
        remediation: 'Run: node setup.mjs --agents codex --link --yes'
      };
    }
  } catch (err) {
    return {
      id: 'codex-hooks',
      name: 'Codex Lifecycle Hooks',
      status: 'fail',
      message: `Invalid JSON in ~/.codex/hooks.json: ${err.message}`,
      remediation: 'Fix JSON syntax in ~/.codex/hooks.json and re-run setup.'
    };
  }
  return {
    id: 'codex-hooks',
    name: 'Codex Lifecycle Hooks',
    status: 'pass',
    message: '~/.codex/hooks.json registers heimdall-hook.cjs.'
  };
}

function runAgentShieldCheck(targetDir, options = {}) {
  const runner = options.securityRunner || ((args) => {
    const npxCli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npx-cli.js');
    if (fs.existsSync(npxCli)) {
      return spawnSync(process.execPath, [npxCli, ...args], {
        encoding: 'utf8',
        timeout: options.securityTimeoutMs || 30000
      });
    }
    return spawnSync('npx', args, {
      encoding: 'utf8',
      timeout: options.securityTimeoutMs || 30000
    });
  });

  const res = runner(['--yes', 'ecc-agentshield', 'scan', '--path', targetDir, '--format', 'json']);
  if (!res || res.error || (res.status !== 0 && !res.stdout)) {
    return {
      id: 'agentshield-security',
      name: 'AgentShield Security Scan',
      status: 'warn',
      message: `AgentShield unavailable (${res?.error?.message || res?.stderr?.trim() || 'offline or not installed'}).`,
      remediation: 'Run manually when online: npx --yes ecc-agentshield scan'
    };
  }

  try {
    const parsed = JSON.parse(String(res.stdout).trim());
    const findings = Array.isArray(parsed.findings) ? parsed.findings : [];
    const critical = findings.filter(f => String(f.severity || '').toLowerCase() === 'critical').length;
    const high = findings.filter(f => String(f.severity || '').toLowerCase() === 'high').length;
    const grade = parsed.grade || parsed.score?.grade || 'N/A';
    if (critical > 0) {
      return {
        id: 'agentshield-security',
        name: 'AgentShield Security Scan',
        status: 'fail',
        message: `AgentShield grade ${grade}: ${critical} critical, ${high} high (${findings.length} total findings).`,
        remediation: 'Run: npx --yes ecc-agentshield scan --fix'
      };
    }
    if (high > 0) {
      return {
        id: 'agentshield-security',
        name: 'AgentShield Security Scan',
        status: 'warn',
        message: `AgentShield grade ${grade}: 0 critical, ${high} high (${findings.length} total findings).`,
        remediation: 'Review findings via: npx --yes ecc-agentshield scan'
      };
    }
    return {
      id: 'agentshield-security',
      name: 'AgentShield Security Scan',
      status: 'pass',
      message: `AgentShield grade ${grade}: 0 critical, 0 high (${findings.length} total findings).`
    };
  } catch {
    return {
      id: 'agentshield-security',
      name: 'AgentShield Security Scan',
      status: 'warn',
      message: 'AgentShield returned non-JSON output.',
      remediation: 'Run manually: npx --yes ecc-agentshield scan'
    };
  }
}

function resolveGitDir(repoDir) {
  const dotGit = path.join(repoDir, '.git');
  if (!fs.existsSync(dotGit)) return null;
  try {
    const stat = fs.statSync(dotGit);
    if (stat.isDirectory()) return dotGit;
    if (stat.isFile()) {
      const match = fs.readFileSync(dotGit, 'utf8').match(/^gitdir:\s*(.+)$/m);
      if (match) return path.resolve(repoDir, match[1].trim());
    }
  } catch {
    return null;
  }
  return null;
}

function checkGitPrePush(rootDir, repoDir) {
  const gitDir = resolveGitDir(repoDir);
  if (!gitDir) {
    return {
      id: 'git-pre-push',
      name: 'Git Pre-Push Hook',
      status: 'pass',
      message: 'Current directory is not a git repository; skipped.'
    };
  }

  const prePush = path.join(gitDir, 'hooks', 'pre-push');
  const sourceHook = path.join(rootDir, 'hooks', 'git', 'pre-push');
  if (!fs.existsSync(prePush)) {
    return {
      id: 'git-pre-push',
      name: 'Git Pre-Push Hook',
      status: 'warn',
      message: 'Optional .git/hooks/pre-push hook is not installed.',
      remediation: `Copy ${sourceHook} to ${prePush}`
    };
  }

  if (process.platform !== 'win32') {
    try {
      const mode = fs.statSync(prePush).mode;
      if ((mode & 0o111) === 0) {
        return {
          id: 'git-pre-push',
          name: 'Git Pre-Push Hook',
          status: 'warn',
          message: 'Git pre-push hook is not executable (+x).',
          remediation: `Run: chmod +x "${prePush}"`
        };
      }
    } catch {
      // Ignore stat failures
    }
  }

  return {
    id: 'git-pre-push',
    name: 'Git Pre-Push Hook',
    status: 'pass',
    message: '.git/hooks/pre-push is installed.'
  };
}

function resolveHarnessDir(id, homeDir) {
  if (homeDir === os.homedir()) return getAgentRootDir(id);
  const map = { claude: '.claude', gemini: '.gemini', codex: '.codex', hermes: '.hermes', openclaw: '.openclaw', vscode: '.copilot', agents: '.agents' };
  return map[id] ? path.join(homeDir, map[id]) : null;
}

/**
 * Run deterministic health checks across Heimdall links, MCP entrypoints, hooks, and git pre-push.
 */
function runDoctor(options = {}) {
  const rootDir = options.rootDir || path.join(__dirname, '..');
  const homeDir = options.homeDir || os.homedir();
  const repoDir = options.repoDir || process.cwd();
  let harnesses = options.harnesses;
  if (!harnesses) {
    const savedState = loadHeimdallState(homeDir);
    const selected = resolveSelectedAgents(options, savedState);
    const candidateIds = selected.includes('all')
      ? DEFAULT_HARNESS_IDS
      : selected.filter((id) => DEFAULT_HARNESS_IDS.includes(id));
    harnesses = candidateIds
      .filter((id) => homeDir !== os.homedir() || isAgentConfigurable(id, homeDir))
      .map((id) => ({ id, dir: resolveHarnessDir(id, homeDir) }));
  }
  const claudeHarness = harnesses.find((h) => h.id === 'claude');
  const claudeDir = claudeHarness ? claudeHarness.dir : path.join(homeDir, '.claude');
  const geminiHarness = harnesses.find((h) => h.id === 'gemini');
  const geminiDir = geminiHarness ? geminiHarness.dir : null;
  const codexHarness = harnesses.find((h) => h.id === 'codex');
  const codexDir = codexHarness ? codexHarness.dir : null;

  const checks = [
    checkHarnessLinks(harnesses),
    checkMcpEntrypoints(rootDir),
    checkClaudeHooks(rootDir, claudeDir, options.claudeSettingsPath),
    checkAntigravityHooks(rootDir, geminiDir),
    checkCodexHooks(rootDir, codexDir),
    checkGitPrePush(rootDir, repoDir)
  ];

  if (options.security) {
    checks.push(runAgentShieldCheck(options.securityTargetDir || repoDir, options));
  }

  const summary = { pass: 0, warn: 0, fail: 0, total: checks.length };
  for (const check of checks) {
    if (check.status === 'pass') summary.pass++;
    else if (check.status === 'warn') summary.warn++;
    else summary.fail++;
  }

  const status = summary.fail > 0 ? 'fail' : (summary.warn > 0 ? 'warn' : 'pass');
  return { status, summary, checks };
}

/**
 * Aggregates guardrail block/warn telemetry from ~/.heimdall/telemetry.jsonl.
 */
function readTelemetrySummary(telemetryPath = path.join(os.homedir(), '.heimdall', 'telemetry.jsonl')) {
  const result = { total: 0, byRule: {}, recent: [] };
  if (!fs.existsSync(telemetryPath)) return result;
  try {
    const lines = fs.readFileSync(telemetryPath, 'utf8').trim().split('\n').filter(Boolean);
    for (const line of lines) {
      try {
        const evt = JSON.parse(line);
        result.total++;
        const rule = evt.rule || 'unknown';
        result.byRule[rule] = (result.byRule[rule] || 0) + 1;
        result.recent.push(evt);
      } catch {}
    }
    result.recent = result.recent.slice(-10).reverse();
  } catch {}
  return result;
}

module.exports = { runDoctor, readTelemetrySummary, runAgentShieldCheck };
