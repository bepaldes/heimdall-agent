'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'when', 'use', 'this', 'that', 'from', 'into',
  'your', 'are', 'you', 'can', 'will', 'all', 'any', 'not', 'but', 'our', 'via',
  'using', 'skill', 'agent', 'agents', 'code', 'files', 'file', 'user'
]);

const DOCTRINE_MARKERS = [
  'cross-agent-harness-directives:start',
  '<cross_agent_harness_discipline',
  'CRITICAL_OVERRIDE'
];

function parseFrontmatter(content) {
  const match = String(content || '').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const block = match[1];
  const lines = block.split(/\r?\n/);
  const result = {};
  let currentKey = null;

  for (const line of lines) {
    const kv = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
    if (kv) {
      currentKey = kv[1].trim();
      let val = kv[2].trim();
      if (val === '>' || val === '>-' || val === '>+' || val === '|-' || val === '|+' || val === '|>' || val === '|') {
        result[currentKey] = '';
      } else {
        result[currentKey] = val.replace(/^["']|["']$/g, '');
      }
    } else if (currentKey && /^\s+/.test(line)) {
      result[currentKey] = (result[currentKey] ? result[currentKey] + ' ' : '') + line.trim();
    }
  }
  return result;
}

function tokenizeDescription(desc) {
  const words = String(desc || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 3 && !STOPWORDS.has(w));
  return new Set(words);
}

function jaccardSimilarity(setA, setB) {
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const w of setA) {
    if (setB.has(w)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function detectChangedSkillsFromGit(rootDir) {
  try {
    const out = execSync('git status --porcelain -- skills/', {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    });
    const changed = new Set();
    for (const line of out.split(/\r?\n/)) {
      const m = line.match(/skills\/([^/\s]+)\//);
      if (m) changed.add(m[1]);
    }
    return [...changed];
  } catch {
    return [];
  }
}

function runStocktake(options = {}) {
  const rootDir = options.rootDir || path.join(__dirname, '..');
  const skillsDir = path.join(rootDir, 'skills');
  const catalogPath = path.join(rootDir, 'config', 'skills.json');
  const changedOnly = Boolean(options.changedOnly);
  const findings = [];

  const allDirs = fs.existsSync(skillsDir)
    ? fs.readdirSync(skillsDir, { withFileTypes: true })
        .filter(d => d.isDirectory())
        .map(d => d.name)
        .sort()
    : [];

  let targetDirs = allDirs;
  if (changedOnly) {
    const changed = Array.isArray(options.changedSkills)
      ? options.changedSkills
      : detectChangedSkillsFromGit(rootDir);
    const changedSet = new Set(changed);
    targetDirs = allDirs.filter(d => changedSet.has(d));
  }

  let catalogSkills = {};
  if (fs.existsSync(catalogPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
      catalogSkills = parsed.skills || {};
    } catch (err) {
      findings.push({
        rule: 'catalog-invalid-json',
        severity: 'fail',
        skill: 'config/skills.json',
        message: `Invalid JSON in config/skills.json: ${err.message}`
      });
    }
  }

  const targetSet = new Set(targetDirs);
  const nameOwners = new Map();
  const tokenMap = new Map();

  // Index all skills for cross-skill duplicate-name and trigger-collision checks
  for (const dir of allDirs) {
    const skillFile = path.join(skillsDir, dir, 'SKILL.md');
    if (!fs.existsSync(skillFile)) {
      if (targetSet.has(dir)) {
        findings.push({
          rule: 'missing-skill-md',
          severity: 'fail',
          skill: dir,
          message: `skills/${dir}/SKILL.md is missing.`
        });
      }
      continue;
    }

    const raw = fs.readFileSync(skillFile, 'utf8');
    const fm = parseFrontmatter(raw);
    if (!fm || !fm.name || !fm.description) {
      if (targetSet.has(dir)) {
        findings.push({
          rule: 'missing-frontmatter',
          severity: 'fail',
          skill: dir,
          message: `skills/${dir}/SKILL.md is missing required YAML frontmatter (name, description).`
        });
      }
    } else {
      const prev = nameOwners.get(fm.name);
      if (prev) {
        if (targetSet.has(dir) || targetSet.has(prev)) {
          findings.push({
            rule: 'duplicate-name',
            severity: 'fail',
            skill: dir,
            message: `Duplicate frontmatter name '${fm.name}' (also declared in skills/${prev}/SKILL.md).`
          });
        }
      } else {
        nameOwners.set(fm.name, dir);
      }
      tokenMap.set(dir, tokenizeDescription(fm.description));
    }

    if (targetSet.has(dir)) {
      if (Object.keys(catalogSkills).length > 0 && !catalogSkills[dir]) {
        findings.push({
          rule: 'catalog-missing-entry',
          severity: 'warn',
          skill: dir,
          message: `skills/${dir} is not registered in config/skills.json.`
        });
      }

      const matchedMarker = DOCTRINE_MARKERS.find(marker => raw.includes(marker));
      if (matchedMarker) {
        findings.push({
          rule: 'doctrine-duplication',
          severity: 'warn',
          skill: dir,
          message: `skills/${dir}/SKILL.md embeds global AGENTS.md marker '${matchedMarker}'.`
        });
      }
    }
  }

  // Check orphan catalog entries (only during full stocktake)
  if (!changedOnly && Object.keys(catalogSkills).length > 0) {
    const diskSet = new Set(allDirs);
    for (const key of Object.keys(catalogSkills)) {
      if (!diskSet.has(key)) {
        findings.push({
          rule: 'catalog-orphan-entry',
          severity: 'fail',
          skill: key,
          message: `config/skills.json references '${key}', but skills/${key}/ does not exist.`
        });
      }
    }
  }

  // Check trigger description collisions involving any targeted skill
  const allWithTokens = [...tokenMap.entries()];
  for (let i = 0; i < allWithTokens.length; i++) {
    for (let j = i + 1; j < allWithTokens.length; j++) {
      const [dirA, tokA] = allWithTokens[i];
      const [dirB, tokB] = allWithTokens[j];
      if (!targetSet.has(dirA) && !targetSet.has(dirB)) continue;
      const sim = jaccardSimilarity(tokA, tokB);
      if (sim >= 0.65 && Math.min(tokA.size, tokB.size) >= 4) {
        findings.push({
          rule: 'trigger-collision',
          severity: 'warn',
          skill: `${dirA} <-> ${dirB}`,
          message: `High trigger description overlap (${Math.round(sim * 100)}%) between '${dirA}' and '${dirB}'.`
        });
      }
    }
  }

  const summary = {
    fail: findings.filter(f => f.severity === 'fail').length,
    warn: findings.filter(f => f.severity === 'warn').length,
    total: findings.length
  };
  const status = summary.fail > 0 ? 'fail' : (summary.warn > 0 ? 'warn' : 'pass');

  return {
    status,
    mode: changedOnly ? 'changed' : 'full',
    scannedCount: targetDirs.length,
    totalSkills: allDirs.length,
    summary,
    findings
  };
}

module.exports = { runStocktake, parseFrontmatter };
