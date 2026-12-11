'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { inferModelFamily, collectCatalogModels } = require('./model-router.cjs');

const MODEL_ALIASES = new Set(['gemini-4-carbon']);

/**
 * Maps a model ID to its primary Herdr `--kind` harness.
 */
function resolveHerdrKindForModel(modelId) {
  const family = inferModelFamily(modelId);
  if (family === 'unknown') return null;
  if (family === 'google') return 'agy';
  if (family === 'openai') return 'codex';
  return 'claude';
}

/**
 * Builds the `herdr agent start` command for a given agent name, model ID, and pane target.
 */
function buildHerdrLaunchCommand(agentName, modelId, paneRef = '$p') {
  const kind = resolveHerdrKindForModel(modelId);
  if (!kind) return null;
  if (kind === 'agy') {
    return `herdr agent start ${agentName} --kind agy --pane ${paneRef}`;
  }
  return `herdr agent start ${agentName} --kind ${kind} --pane ${paneRef} -- --model ${modelId}`;
}

/**
 * Builds a harness-agnostic dispatch command for any supported runner
 * ('hc', 'herdr', 'opencode', 'hermes', or 'cli').
 */
function buildDispatchCommand(agentName, modelId, options = {}) {
  const runner = (options.runner || 'hc').toLowerCase();
  const kind = resolveHerdrKindForModel(modelId);
  if (!kind) return null;

  if (runner === 'herdr') {
    return buildHerdrLaunchCommand(agentName, modelId, options.paneRef || '$p');
  }

  if (runner === 'opencode') {
    return `opencode run -m ${modelId}`;
  }

  if (runner === 'hermes') {
    return `hermes --model ${modelId}`;
  }

  if (runner === 'cli') {
    if (kind === 'agy') return 'agy';
    if (kind === 'codex') return `codex exec --model ${modelId}`;
    return `claude -p --model ${modelId}`;
  }

  // Default: 'hc' (Herdr-Core persistent terminal)
  const cwdFlag = options.cwd ? ` --cwd "${options.cwd}"` : '';
  if (kind === 'agy') {
    return `hc run --bg --name ${agentName}${cwdFlag} -- agy`;
  }
  return `hc run --bg --name ${agentName}${cwdFlag} -- ${kind} --model ${modelId}`;
}

function stripBackticks(value) {
  return String(value || '').replace(/`/g, '').trim();
}

function extractFirstCodeOrToken(cell) {
  const codeMatch = String(cell || '').match(/`([^`]+)`/);
  if (codeMatch) return codeMatch[1].trim();
  return String(cell || '').trim().split(/\s+/)[0] || '';
}

/**
 * Parses the Model Allocation Matrix table from a plan markdown string.
 */
function parsePlanAllocationMatrix(markdown) {
  const lines = String(markdown || '').split(/\r?\n/);
  const rows = [];
  let headers = null;

  for (const line of lines) {
    if (!line.trim().startsWith('|')) {
      if (headers) break;
      continue;
    }
    const cells = line.split('|').slice(1, -1).map(c => c.trim());
    if (cells.length === 0) continue;

    if (!headers) {
      if (cells.some(c => /Assigned Model/i.test(c)) && cells.some(c => /Cross-Reviewer/i.test(c))) {
        headers = cells.map(c => c.toLowerCase());
      }
      continue;
    }

    if (cells.every(c => /^:?-{2,}:?$/.test(c))) continue;

    const col = (pattern) => {
      const idx = headers.findIndex(h => pattern.test(h));
      return idx >= 0 ? (cells[idx] || '') : '';
    };

    const taskId = stripBackticks(col(/task id/i));
    const persona = stripBackticks(col(/persona/i));
    const assignedModel = stripBackticks(col(/assigned model/i));
    const effort = stripBackticks(col(/effort/i));
    const harness = stripBackticks(col(/harness/i));
    const crossReviewer = extractFirstCodeOrToken(col(/cross-reviewer/i));

    if (taskId) {
      rows.push({ taskId, persona, assignedModel, effort, harness, crossReviewer });
    }
  }

  return rows;
}

/**
 * Validates plan task model allocations against config/models.json, cross-family rules, and Herdr harness mapping.
 */
function validatePlanAllocations(markdown, catalogOrRoot) {
  let catalog = catalogOrRoot;
  if (typeof catalogOrRoot === 'string') {
    const modelsPath = path.join(catalogOrRoot, 'config', 'models.json');
    catalog = JSON.parse(fs.readFileSync(modelsPath, 'utf8'));
  }

  const knownIds = new Set(collectCatalogModels(catalog).map(m => m.id));
  for (const alias of MODEL_ALIASES) knownIds.add(alias);

  const rows = parsePlanAllocationMatrix(markdown);
  const errors = [];

  if (rows.length === 0) {
    errors.push('No Model Allocation Matrix rows found.');
    return { valid: false, rows, errors };
  }

  for (const row of rows) {
    const isPlaceholder = /^<.*>$/.test(row.assignedModel);
    if (!isPlaceholder && !knownIds.has(row.assignedModel)) {
      errors.push(`${row.taskId}: unknown Assigned Model '${row.assignedModel}'.`);
    }

    if (row.crossReviewer && !/^<.*>$/.test(row.crossReviewer)) {
      if (!knownIds.has(row.crossReviewer)) {
        errors.push(`${row.taskId}: unknown Cross-Reviewer '${row.crossReviewer}'.`);
      } else if (!isPlaceholder && inferModelFamily(row.assignedModel) === inferModelFamily(row.crossReviewer)) {
        errors.push(`${row.taskId}: Cross-Reviewer '${row.crossReviewer}' is in the same family as '${row.assignedModel}'.`);
      }
    }

    if (row.harness && !/^<.*>$/.test(row.harness) && !isPlaceholder) {
      const expectedKind = resolveHerdrKindForModel(row.assignedModel);
      const allowed = expectedKind === 'agy'
        ? new Set(['agy', 'antigravity'])
        : expectedKind === 'codex'
          ? new Set(['codex', 'claude', 'hermes', 'opencode'])
          : new Set(['claude', 'codex', 'hermes', 'opencode']);

      if (expectedKind && !allowed.has(row.harness.toLowerCase())) {
        errors.push(`${row.taskId}: Harness '${row.harness}' is incompatible with '${row.assignedModel}' (expected '${expectedKind}').`);
      }
    }
  }

  return { valid: errors.length === 0, rows, errors };
}

module.exports = {
  resolveHerdrKindForModel,
  buildHerdrLaunchCommand,
  buildDispatchCommand,
  parsePlanAllocationMatrix,
  validatePlanAllocations
};
