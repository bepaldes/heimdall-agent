# Heimdall Agent — Antigravity (Gemini) Project Guidelines

> **Universal Doctrine**: Inherits cross-agent protocols, 6-model registry, Playwright standards, and skills hierarchy from [C:/Apps/AGENTS.md](file:///C:/Apps/AGENTS.md).

## Repo Purpose

Curated toolkit of agent personas, skills, and playbooks for AI coding assistants. No app code — this repo is the instruction layer itself.

## Antigravity Execution Guidelines

- **Large Context Utilization**: Leverage 2M window to batch-read entire skill suites (`skills/*/SKILL.md`) for cross-skill consistency audits and upstream drift detection.
- **Progressive Disclosure Enforcement**: Verify no skill duplicates global AGENTS.md content. Skills must load instructions on demand via frontmatter triggers, not inline bloat.
- **Subagent Restraint**: Single execution loop for skill authoring and sync operations. Reserve subagents for parallel upstream repository comparison sweeps.
- **No Build Step**: This repo has no compilation or bundling. Verify via file structure validity and frontmatter schema compliance only.