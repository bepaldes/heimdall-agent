import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  resolveHerdrKindForModel,
  buildHerdrLaunchCommand,
  buildDispatchCommand,
  validatePlanAllocations
} from '../lib/plan-validator.cjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('Canonical Plan, Orchestrator, Reviewer & Doctrine Integrity', async (t) => {
  await t.test('agents/orchestrator.md lists all canonical agent personas and injection rule', () => {
    const agentFiles = fs.readdirSync(path.join(ROOT, 'agents'))
      .filter(f => f.endsWith('.md'))
      .map(f => f.replace(/\.md$/, ''));
    const orch = fs.readFileSync(path.join(ROOT, 'agents', 'orchestrator.md'), 'utf8');

    assert.match(orch, /Persona & Skill Injection Rule/i);
    for (const persona of agentFiles) {
      assert.ok(orch.includes(`\`${persona}\``), `orchestrator.md must list persona '${persona}'`);
    }
  });

  await t.test('playbooks/05-canonical-plan-template.md enforces Persona, Required Skills, Harness, and valid Herdr dispatch', () => {
    const tpl = fs.readFileSync(path.join(ROOT, 'playbooks', '05-canonical-plan-template.md'), 'utf8');
    assert.match(tpl, /Heimdall Agent Persona/);
    assert.match(tpl, /Required Skills \(`SKILL\.md`\)/);
    assert.match(tpl, /Harness \(`--kind`\)/);
    assert.match(tpl, /agents\/reviewer\.md/);
    assert.match(tpl, /agents\/security-auditor\.md/);
    assert.match(tpl, /herdr agent start <task-agent> --kind/);
    assert.match(tpl, /-- --model/);
    assert.doesNotMatch(tpl, /herdr-app do pane\.split/);
  });

  await t.test('agents/reviewer.md and doctrine/AGENTS.md enforce Persona & Skill compliance', () => {
    const rev = fs.readFileSync(path.join(ROOT, 'agents', 'reviewer.md'), 'utf8');
    const doc = fs.readFileSync(path.join(ROOT, 'doctrine', 'AGENTS.md'), 'utf8');
    assert.match(rev, /Persona & Skill Compliance Gate/);
    assert.match(rev, /-- --model <model-id>/);
    assert.doesNotMatch(rev, /herdr-app do pane\.split/);
    assert.match(doc, /PERSONA & SKILL INJECTION/);
    assert.match(doc, /Heimdall Agent Persona/);
  });

  await t.test('plan-validator maps models to Herdr --kind and builds launch commands', () => {
    assert.equal(resolveHerdrKindForModel('gemini-4-hydrogen'), 'agy');
    assert.equal(resolveHerdrKindForModel('gpt-6-astra'), 'codex');
    assert.equal(resolveHerdrKindForModel('claude-opus-5-5'), 'claude');
    assert.equal(resolveHerdrKindForModel('z-ai/glm-5.3'), 'claude');
    assert.equal(resolveHerdrKindForModel('tencent/Hy4-preview'), 'claude');

    assert.equal(
      buildHerdrLaunchCommand('reviewer', 'gpt-6-astra', '$p'),
      'herdr agent start reviewer --kind codex --pane $p -- --model gpt-6-astra'
    );
    assert.equal(
      buildHerdrLaunchCommand('reviewer', 'gemini-4-hydrogen', '$p'),
      'herdr agent start reviewer --kind agy --pane $p'
    );

    assert.equal(
      buildDispatchCommand('reviewer', 'gpt-6-astra', { runner: 'hc' }),
      'hc run --bg --name reviewer -- codex --model gpt-6-astra'
    );
    assert.equal(
      buildDispatchCommand('reviewer', 'gemini-4-hydrogen', { runner: 'hc' }),
      'hc run --bg --name reviewer -- agy'
    );
    assert.equal(
      buildDispatchCommand('reviewer', 'claude-opus-5-5', { runner: 'opencode' }),
      'opencode run -m claude-opus-5-5'
    );
    assert.equal(
      buildDispatchCommand('reviewer', 'claude-opus-5-5', { runner: 'hermes' }),
      'hermes --model claude-opus-5-5'
    );
    assert.equal(
      buildDispatchCommand('reviewer', 'gpt-6-astra', { runner: 'cli' }),
      'codex exec --model gpt-6-astra'
    );
  });

  await t.test('plan-validator accepts valid cross-family plans and rejects same-family or mismatched-harness rows', () => {
    const validPlan = `
| Task ID | Phase & Task Description | Heimdall Agent Persona | Required Skills (\`SKILL.md\`) | Assigned Model | Effort | Harness (\`--kind\`) | Selection Rationale | Cross-Reviewer |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| T1 | Core logic | \`code-sentinel\` | \`karpathy-guidelines\` | \`z-ai/glm-5.3\` | \`high\` | \`claude\` | Workhorse | \`gemini-4-hydrogen\` (\`agents/reviewer.md\`) |
| T2 | E2E suite | \`tester\` | \`verification-before-completion\` | \`tencent/Hy4-preview\` | \`high\` | \`claude\` | Long agentic run | \`z-ai/glm-5.3\` (\`agents/reviewer.md\`) |
`;
    const ok = validatePlanAllocations(validPlan, ROOT);
    assert.equal(ok.valid, true, `Expected valid plan, got errors: ${ok.errors.join('; ')}`);

    const badPlan = `
| Task ID | Phase & Task Description | Heimdall Agent Persona | Required Skills (\`SKILL.md\`) | Assigned Model | Effort | Harness (\`--kind\`) | Selection Rationale | Cross-Reviewer |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| T1 | Same family review | \`code-sentinel\` | \`karpathy-guidelines\` | \`z-ai/glm-5.3-flash\` | \`medium\` | \`claude\` | Fast | \`z-ai/glm-5.3\` |
| T2 | Wrong harness | \`tester\` | \`verification-before-completion\` | \`gemini-4-hydrogen\` | \`medium\` | \`claude\` | Mismatch | \`z-ai/glm-5.3\` |
| T3 | Unknown model | \`reviewer\` | \`antislop\` | \`nonexistent-model-99\` | \`low\` | \`claude\` | Invalid | \`gemini-4-hydrogen\` |
`;
    const bad = validatePlanAllocations(badPlan, ROOT);
    assert.equal(bad.valid, false);
    assert.equal(bad.errors.length, 3);
    assert.match(bad.errors[0], /same family/i);
    assert.match(bad.errors[1], /incompatible/i);
    assert.match(bad.errors[2], /unknown Assigned Model/i);
  });
});
