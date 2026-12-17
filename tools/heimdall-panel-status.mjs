#!/usr/bin/env node
'use strict';

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const { targetPaths, targetAgentPaths, isAgentConfigurable, resolveSelectedAgents } = require('../lib/harness-detection.cjs');
const { runDoctor } = require('../lib/doctor.cjs');
const { loadHeimdallState } = require('../lib/profiles.cjs');

function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

const rawArgs = process.argv.slice(2);
const args = new Set(rawArgs);
const checkUpstream = args.has('--check-upstream');
const ackIdx = rawArgs.indexOf('--ack');
const ackSource = ackIdx !== -1 ? rawArgs[ackIdx + 1] : null;

const skillsCatalog = readJsonSafe(path.join(rootDir, 'config', 'skills.json'), { suites: {}, skills: {} });
const mcpData = readJsonSafe(path.join(rootDir, 'config', 'mcp.resolved.json'), { mcpServers: {} });
const pkgData = readJsonSafe(path.join(rootDir, 'package.json'), { version: '1.9.2' });

const skillNames = Object.keys(skillsCatalog.skills || {});
const agentFiles = fs.existsSync(path.join(rootDir, 'agents'))
  ? fs.readdirSync(path.join(rootDir, 'agents')).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''))
  : [];
const mcpNames = Object.keys(mcpData.mcpServers || {});
const hookFiles = [];
if (fs.existsSync(path.join(rootDir, 'hooks'))) {
  for (const entry of fs.readdirSync(path.join(rootDir, 'hooks'), { withFileTypes: true })) {
    if (entry.isFile()) hookFiles.push(entry.name);
    else if (entry.isDirectory()) {
      for (const sub of fs.readdirSync(path.join(rootDir, 'hooks', entry.name))) {
        hookFiles.push(`${entry.name}/${sub}`);
      }
    }
  }
}

// Per-harness live sync status (scoped to configured harnesses when saved)
const savedState = loadHeimdallState();
const allowedAgents = resolveSelectedAgents({}, savedState);
const isAllowed = (id) => allowedAgents.includes('all') || allowedAgents.includes(id);

const targets = [];
for (const [id, skillsDir] of Object.entries(targetPaths)) {
  if (!isAllowed(id) || !isAgentConfigurable(id)) continue;
  const agentsDir = targetAgentPaths[id];
  const skillsOk = Boolean(skillsDir && fs.existsSync(skillsDir));
  const agentsOk = !agentsDir || fs.existsSync(agentsDir);
  let installedSkillCount = 0;
  if (skillsOk) {
    try {
      installedSkillCount = skillNames.filter((s) => fs.existsSync(path.join(skillsDir, s))).length;
    } catch {}
  }
  const missingSkills = Math.max(0, skillNames.length - installedSkillCount);
  const inSync = skillsOk && agentsOk && missingSkills === 0;
  targets.push({ id, inSync, skillsOk, agentsOk, installedSkillCount, missingSkills });
}

// External upstream skill sources aggregated per skill from config/skills.json
const sourcesMap = new Map();
for (const [skillName, skill] of Object.entries(skillsCatalog.skills || {})) {
  const upstream = skill.upstream || 'heimdall-agent (local)';
  const key = upstream.replace(/^https?:\/\/github\.com\//, '').replace(/^https?:\/\//, '');
  if (!sourcesMap.has(key)) {
    sourcesMap.set(key, {
      source: key,
      upstream: skill.upstream || null,
      skills: [],
      count: 0,
      tier1Count: 0,
      tier2Count: 0,
      tierLabel: 'Native',
      status: 'local'
    });
  }
  const entry = sourcesMap.get(key);
  entry.skills.push(skillName);
  entry.count += 1;
  if (skill.integrationMode === 'mirror') entry.tier1Count += 1;
  else if (skill.integrationMode === 'adapted') entry.tier2Count += 1;
  entry.tierLabel = entry.tier1Count > 0 && entry.tier2Count > 0
    ? 'T1+T2'
    : entry.tier2Count > 0
      ? 'Tier 2'
      : entry.tier1Count > 0
        ? 'Tier 1'
        : 'Native';
}

const upstreamCachePath = path.join(os.homedir(), '.cache', 'heimdall', 'upstream-shas.json');
const baselineShas = readJsonSafe(upstreamCachePath, {});
let cacheDirty = false;

const isGitRemote = (url) => Boolean(
  url && (url.startsWith('https://github.com/') || url.startsWith('https://gitlab.com/') || url.endsWith('.git'))
);

if (ackSource) {
  const entry = Array.from(sourcesMap.values()).find((e) => e.source === ackSource);
  if (entry && isGitRemote(entry.upstream)) {
    try {
      const { stdout } = await execFileAsync('git', ['ls-remote', entry.upstream, 'HEAD'], { encoding: 'utf8', timeout: 5000 });
      const remoteSha = stdout.trim().split(/\s+/)[0] || null;
      if (remoteSha) {
        baselineShas[entry.source] = remoteSha;
        fs.mkdirSync(path.dirname(upstreamCachePath), { recursive: true });
        fs.writeFileSync(upstreamCachePath, JSON.stringify(baselineShas, null, 2) + '\n', 'utf8');
        entry.status = 'up_to_date';
      }
    } catch {}
  }
}

let localHeadSha = null;
try {
  localHeadSha = execFileSync('git', ['-C', rootDir, 'rev-parse', 'HEAD'], { encoding: 'utf8', timeout: 3000 }).trim() || null;
} catch {}

if (checkUpstream) {
  await Promise.all(Array.from(sourcesMap.values()).map(async (entry) => {
    if (!isGitRemote(entry.upstream)) return;
    try {
      const { stdout } = await execFileAsync('git', ['ls-remote', entry.upstream, 'HEAD'], { encoding: 'utf8', timeout: 5000 });
      const remoteSha = stdout.trim().split(/\s+/)[0] || null;
      if (remoteSha) {
        if (entry.source === 'bepaldes/heimdall-agent' && localHeadSha && localHeadSha === remoteSha) {
          if (baselineShas[entry.source] !== remoteSha) {
            baselineShas[entry.source] = remoteSha;
            cacheDirty = true;
          }
          entry.status = 'up_to_date';
        } else if (!baselineShas[entry.source]) {
          baselineShas[entry.source] = remoteSha;
          cacheDirty = true;
          entry.status = 'up_to_date';
        } else if (baselineShas[entry.source] !== remoteSha) {
          entry.status = 'update_available';
        } else {
          entry.status = 'up_to_date';
        }
      } else {
        entry.status = 'unknown';
      }
    } catch {
      entry.status = 'unreachable';
    }
  }));
  if (cacheDirty) {
    try {
      fs.mkdirSync(path.dirname(upstreamCachePath), { recursive: true });
      fs.writeFileSync(upstreamCachePath, JSON.stringify(baselineShas, null, 2) + '\n', 'utf8');
    } catch {}
  }
}

// Doctor summary
const doctor = runDoctor({ rootDir });

// Local repo status
let behind = 0;
let branch = 'main';
try {
  branch = execFileSync('git', ['-C', rootDir, 'rev-parse', '--abbrev-ref', 'HEAD'], { encoding: 'utf8', timeout: 3000 }).trim();
  if (checkUpstream) {
    execFileSync('git', ['-C', rootDir, 'fetch', '--quiet'], { stdio: 'ignore', timeout: 8000 });
  }
  behind = parseInt(execFileSync('git', ['-C', rootDir, 'rev-list', '--count', 'HEAD..@{u}'], { encoding: 'utf8', timeout: 3000 }).trim(), 10) || 0;
} catch {}

console.log(JSON.stringify({
  version: pkgData.version,
  counts: {
    skills: skillNames.length,
    agents: agentFiles.length,
    mcp: mcpNames.length,
    hooks: hookFiles.length
  },
  targets,
  targetsNeedingSync: targets.filter((t) => !t.inSync).length,
  doctor: {
    status: doctor.status,
    pass: doctor.summary.pass,
    warn: doctor.summary.warn,
    fail: doctor.summary.fail
  },
  repo: { branch, behind },
  sources: Array.from(sourcesMap.values()).sort((a, b) => b.count - a.count),
  items: {
    skills: skillNames,
    agents: agentFiles,
    mcp: mcpNames,
    hooks: hookFiles
  }
}));
