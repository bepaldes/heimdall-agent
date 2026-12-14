import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

// ─── Model Registry Cross-Reference Integrity ───

test('Model Registry Cross-Reference Integrity', async (t) => {
  const modelsConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'config', 'models.json'), 'utf8'));
  const agentsConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'config', 'agents.json'), 'utf8'));
  const harnessModelsContent = fs.readFileSync(path.join(rootDir, 'lib', 'harness-models.cjs'), 'utf8');
  const modelContextContent = fs.readFileSync(path.join(rootDir, 'lib', 'model-context.cjs'), 'utf8');
  const modelRouterContent = fs.readFileSync(path.join(rootDir, 'lib', 'model-router.cjs'), 'utf8');

  // Collect all canonical model IDs from models.json (vendor-keyed arrays: google, anthropic, openai, etc.)
  const canonicalIds = new Set();
  for (const value of Object.values(modelsConfig)) {
    if (Array.isArray(value)) {
      for (const entry of value) {
        if (entry && typeof entry === 'object' && entry.id) canonicalIds.add(entry.id);
      }
    }
  }

  await t.test('no stale gemini-4 bare ID exists in models.json', () => {
    const staleEntry = (modelsConfig.models || []).find(m => m.id === 'gemini-4');
    assert.equal(staleEntry, undefined, 'Stale bare "gemini-4" entry found in config/models.json — should be gemini-4-carbon');
  });

  await t.test('no Argon displayName exists in models.json', () => {
    const argonEntry = (modelsConfig.models || []).find(m => /argon/i.test(m.displayName || ''));
    assert.equal(argonEntry, undefined, `Stale Argon displayName found: ${argonEntry?.displayName}`);
  });

  await t.test('no stale gemini-4 bare ID exists in harness-models.cjs', () => {
    const hasBareGemini4 = /id:\s*['"]gemini-4['"]/.test(harnessModelsContent);
    assert.equal(hasBareGemini4, false, 'Stale bare gemini-4 ID found in lib/harness-models.cjs');
  });

  await t.test('no Argon displayName exists in harness-models.cjs', () => {
    const hasArgon = /Gemini 4 \(Argon\)/i.test(harnessModelsContent);
    assert.equal(hasArgon, false, 'Stale Argon displayName found in lib/harness-models.cjs');
  });

  await t.test('model-context.cjs context map keys match canonical model IDs', () => {
    const contextKeyRegex = /['"](gemini-[\w-]+)['"]:\s*\d+/g;
    let match;
    while ((match = contextKeyRegex.exec(modelContextContent)) !== null) {
      assert.ok(canonicalIds.has(match[1]), `model-context.cjs references non-canonical model ID: ${match[1]}`);
    }
  });

  await t.test('agents.json vendorPreferences reference only canonical model IDs', () => {
    for (const [key, agent] of Object.entries(agentsConfig.agents || {})) {
      const prefs = agent.vendorPreferences || {};
      for (const [vendor, modelId] of Object.entries(prefs)) {
        if (typeof modelId === 'string' && modelId.startsWith('gemini')) {
          assert.ok(canonicalIds.has(modelId), `${key}.vendorPreferences.${vendor} references non-canonical ID: ${modelId}`);
        }
      }
    }
  });

  await t.test('agents.json recommendedModels reference only canonical model IDs', () => {
    for (const [key, agent] of Object.entries(agentsConfig.agents || {})) {
      for (const modelId of agent.recommendedModels || []) {
        if (typeof modelId === 'string' && modelId.startsWith('gemini')) {
          assert.ok(canonicalIds.has(modelId), `${key}.recommendedModels references non-canonical ID: ${modelId}`);
        }
      }
    }
  });

  await t.test('agents.json crossReviewers reference only canonical model IDs', () => {
    for (const [key, agent] of Object.entries(agentsConfig.agents || {})) {
      for (const reviewer of agent.crossReviewers || []) {
        if (typeof reviewer === 'string' && reviewer.startsWith('gemini')) {
          assert.ok(canonicalIds.has(reviewer), `${key}.crossReviewers references non-canonical ID: ${reviewer}`);
        }
      }
    }
  });

  await t.test('HUD quota logic does not reference stale argon key', () => {
    const hudContent = fs.readFileSync(path.join(rootDir, 'tools', 'heimdall-hud.mjs'), 'utf8');
    const hasArgonRef = /argon/i.test(hudContent);
    assert.equal(hasArgonRef, false, 'tools/heimdall-hud.mjs still references stale "argon" in quota logic');
  });
});

// ─── SKILLS.md ↔ Config Cross-Reference Integrity ───

test('SKILLS.md ↔ Config Cross-Reference Integrity', async (t) => {
  const skillsConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'config', 'skills.json'), 'utf8'));
  const skillsDoc = fs.readFileSync(path.join(rootDir, 'docs', 'SKILLS.md'), 'utf8');

  const skillNames = Object.keys(skillsConfig.skills || {});

  await t.test('every skill in config/skills.json has a section in docs/SKILLS.md', () => {
    for (const name of skillNames) {
      // Skills appear as anchor targets like <a id="skill-name"> or as ### headings
      const hasAnchor = skillsDoc.includes(`<a id="${name}"`) || skillsDoc.includes(`id="${name}"`);
      const hasHeading = skillsDoc.includes(`### ${name}`) || skillsDoc.match(new RegExp(`\\b${name}\\b`, 'i'));
      assert.ok(hasAnchor || hasHeading, `Skill "${name}" missing from docs/SKILLS.md`);
    }
  });

  await t.test('every TOC link in docs/SKILLS.md resolves to an anchor in the same file', () => {
    const tocLinkRegex = /\]\(#([\w-]+)\)/g;
    let match;
    const brokenLinks = [];
    while ((match = tocLinkRegex.exec(skillsDoc)) !== null) {
      const anchor = match[1];
      const hasTarget = skillsDoc.includes(`id="${anchor}"`) || skillsDoc.includes(`<a id="${anchor}"`);
      if (!hasTarget) brokenLinks.push(anchor);
    }
    assert.equal(brokenLinks.length, 0, `Broken TOC links: ${brokenLinks.join(', ')}`);
  });

  await t.test('every skill directory on disk is registered in config/skills.json', () => {
    const skillsDir = path.join(rootDir, 'skills');
    const diskSkills = fs.readdirSync(skillsDir, { withFileTypes: true })
      .filter(d => d.isDirectory() && fs.existsSync(path.join(skillsDir, d.name, 'SKILL.md')))
      .map(d => d.name);

    for (const name of diskSkills) {
      assert.ok(skillsConfig.skills[name], `Skill directory "${name}" exists on disk but is missing from config/skills.json`);
    }
  });

  await t.test('every skill in config/skills.json has a valid SKILL.md on disk', () => {
    for (const name of skillNames) {
      const skillFile = path.join(rootDir, 'skills', name, 'SKILL.md');
      assert.ok(fs.existsSync(skillFile), `config/skills.json lists "${name}" but no SKILL.md found at skills/${name}/SKILL.md`);
    }
  });
});

// ─── Playbook Model Reference Integrity ───

test('Playbook Model Reference Integrity', async (t) => {
  const playbookDir = path.join(rootDir, 'playbooks');
  const playbookFiles = fs.readdirSync(playbookDir).filter(f => f.endsWith('.md'));

  await t.test('no playbook references stale gemini-4-argon string', () => {
    for (const file of playbookFiles) {
      const content = fs.readFileSync(path.join(playbookDir, file), 'utf8');
      assert.ok(!content.includes('gemini-4-argon'), `${file} contains stale gemini-4-argon reference`);
    }
  });

  await t.test('no playbook references bare gemini-4 without variant suffix', () => {
    const bareGemini4Regex = /gemini-4(?!-)[\s,)\]}|]/;
    for (const file of playbookFiles) {
      const content = fs.readFileSync(path.join(playbookDir, file), 'utf8');
      assert.ok(!bareGemini4Regex.test(content), `${file} contains bare gemini-4 reference without variant suffix`);
    }
  });

  await t.test('no playbook contains absolute file:///C: URIs', () => {
    for (const file of playbookFiles) {
      const content = fs.readFileSync(path.join(playbookDir, file), 'utf8');
      assert.ok(!content.includes('file:///C:'), `${file} contains absolute file:///C: URI`);
    }
  });
});