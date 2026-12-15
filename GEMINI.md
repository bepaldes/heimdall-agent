# Heimdall Agent — Antigravity (Gemini) Project Guidelines

> **Universal Doctrine**: Inherits cross-agent protocols, dynamic model registry, Playwright standards, and skills hierarchy from [doctrine/AGENTS.md](doctrine/AGENTS.md).

## Repo Purpose

Curated toolkit of agent personas, skills, and playbooks for AI coding assistants. No app code — this repo is the instruction layer itself.

## Antigravity Execution Guidelines

- **Large Context Utilization**: Leverage 2M window to batch-read entire skill suites (`skills/*/SKILL.md`) for cross-skill consistency audits and upstream drift detection.
- **Progressive Disclosure Enforcement**: Verify no skill duplicates global AGENTS.md content. Skills must load instructions on demand via frontmatter triggers, not inline bloat.
- **Subagent Restraint**: Single execution loop for skill authoring and sync operations. Reserve subagents for parallel upstream repository comparison sweeps.
- **No Build Step**: Verify changes via `npm test`, `node setup.mjs stocktake`, and `node setup.mjs sync-docs`.