import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function makeTempRepo(skillsMap, catalogSkills, agentsMd = '# Doctrine\n') {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'heimdall-stocktake-'));
  fs.mkdirSync(path.join(root, 'skills'), { recursive: true });
  fs.mkdirSync(path.join(root, 'config'), { recursive: true });
  fs.mkdirSync(path.join(root, 'doctrine'), { recursive: true });

  for (const [dir, content] of Object.entries(skillsMap)) {
    const skillDir = path.join(root, 'skills', dir);
    fs.mkdirSync(skillDir, { recursive: true });
    fs.writeFileSync(path.join(skillDir, 'SKILL.md'), content, 'utf8');
  }

  fs.writeFileSync(
    path.join(root, 'config', 'skills.json'),
    JSON.stringify({ toolkits: {}, skills: catalogSkills }, null, 2),
    'utf8'
  );
  fs.writeFileSync(path.join(root, 'doctrine', 'AGENTS.md'), agentsMd, 'utf8');
  return root;
}

test('lib/stocktake.cjs audits skills for frontmatter, duplicates, catalog drift, and doctrine duplication', async (t) => {
  const { runStocktake } = require('../lib/stocktake.cjs');

  await t.test('passes clean skill repository', () => {
    const root = makeTempRepo(
      {
        'alpha-skill': '---\nname: alpha-skill\ndescription: Audits database migrations and index safety.\n---\n# Alpha\n',
        'beta-skill': '---\nname: beta-skill\ndescription: Generates SVG brand assets and color palettes.\n---\n# Beta\n'
      },
      {
        'alpha-skill': { name: 'alpha-skill' },
        'beta-skill': { name: 'beta-skill' }
      }
    );
    try {
      const report = runStocktake({ rootDir: root });
      assert.equal(report.status, 'pass');
      assert.equal(report.summary.fail, 0);
      assert.equal(report.summary.warn, 0);
      assert.equal(report.scannedCount, 2);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  await t.test('detects missing frontmatter, duplicate names, catalog drift, trigger collisions, and AGENTS.md duplication', () => {
    const root = makeTempRepo(
      {
        'bad-frontmatter': '# No frontmatter here\n',
        'dup-a': '---\nname: same-name\ndescription: Reviews pull requests for security vulnerabilities and auth flaws.\n---\n# A\n',
        'dup-b': '---\nname: same-name\ndescription: Reviews pull requests for security vulnerabilities and auth flaws.\n---\n<!-- cross-agent-harness-directives:start -->\n'
      },
      {
        'dup-a': { name: 'dup-a' },
        'orphan-catalog-entry': { name: 'orphan-catalog-entry' }
      }
    );
    try {
      const report = runStocktake({ rootDir: root });
      assert.equal(report.status, 'fail');
      const ids = report.findings.map(f => f.rule);
      assert.ok(ids.includes('missing-frontmatter'), 'Must flag missing frontmatter');
      assert.ok(ids.includes('duplicate-name'), 'Must flag duplicate frontmatter name');
      assert.ok(ids.includes('catalog-missing-entry'), 'Must flag unregistered skill dir');
      assert.ok(ids.includes('catalog-orphan-entry'), 'Must flag orphan catalog entry');
      assert.ok(ids.includes('doctrine-duplication'), 'Must flag AGENTS.md directive duplication');
      assert.ok(ids.includes('trigger-collision'), 'Must flag overlapping trigger descriptions');
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  await t.test('changedOnly filters scanned skills to provided list', () => {
    const root = makeTempRepo(
      {
        'clean-skill': '---\nname: clean-skill\ndescription: Clean helper.\n---\n# Clean\n',
        'broken-skill': '# Missing frontmatter\n'
      },
      {
        'clean-skill': { name: 'clean-skill' },
        'broken-skill': { name: 'broken-skill' }
      }
    );
    try {
      const report = runStocktake({ rootDir: root, changedOnly: true, changedSkills: ['clean-skill'] });
      assert.equal(report.scannedCount, 1);
      assert.equal(report.status, 'pass');
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  await t.test('changedOnly still catches duplicate names against unmodified skills', () => {
    const root = makeTempRepo(
      {
        'existing-skill': '---\nname: shared-name\ndescription: Original skill.\n---\n# Existing\n',
        'new-skill': '---\nname: shared-name\ndescription: New conflicting skill.\n---\n# New\n'
      },
      {
        'existing-skill': { name: 'existing-skill' },
        'new-skill': { name: 'new-skill' }
      }
    );
    try {
      const report = runStocktake({ rootDir: root, changedOnly: true, changedSkills: ['new-skill'] });
      assert.equal(report.status, 'fail');
      assert.ok(report.findings.some(f => f.rule === 'duplicate-name'));
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });
});
