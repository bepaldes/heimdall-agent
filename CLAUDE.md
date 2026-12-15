# Heimdall Agent — Claude Code Project Guidelines

> **Universal Doctrine**: Inherits cross-agent protocols, dynamic model registry, Playwright standards, and skills hierarchy from [doctrine/AGENTS.md](doctrine/AGENTS.md).

## Repo Purpose

Curated toolkit of agent personas, skills, and playbooks for AI coding assistants (Claude Code, Gemini CLI, Codex CLI). No app code — this repo is the instruction layer itself.

## Folder Taxonomy

```
skills/           Modular skills (canonical counts in config/skills.json), each with YAML-frontmattered SKILL.md
agents/           10 Heimdall persona definitions (orchestrator, reviewer, tester, etc.)
hooks/            Cross-harness lifecycle hooks (Claude Code, Antigravity, Codex CLI) + git pre-push
playbooks/        Numbered operational runbooks (01-08+)
lib/              Installer engine, TUI, doctor, stocktake, catalog sync, MCP & model routers
config/           models.json, agents.json, profiles.json, skills.json, mcp.template.json
test/             Node native test suite (`npm test`)
docs/designs/     Active plans; docs/designs/old/ for archived completed plans
docs/SKILLS.md    Canonical skills & suites directory (human-readable index)
```

## Skill Authoring

- Follow `skills/writing-skills/SKILL.md` contract for new or edited skills.
- Every skill must have YAML frontmatter with `name`, `description`, and optional `model`/`skills` array.
- Progressive disclosure is mandatory: load instructions on demand, never inline full skill content into prompts.
- Reference upstream source in skill metadata when applicable.

## Upstream Sync Workflow

```bash
heimdall update-skill <name>   # Update single skill from upstream
heimdall update-skill all      # Audit all skills for updates
```

Or use the `/upstream-skill-sync` skill for interactive triage (Safe 1:1 / Defer / Reject).

## Verification

No build step. Verify every change via:
- `npm test` — Full integrity, hook, TUI, stocktake, doctor, and cross-reference test suite
- `node setup.mjs stocktake` — Skill frontmatter, duplicate, catalog drift, and trigger-overlap audit
- `node setup.mjs sync-docs` — Converges skill/suite counts across catalog and docs

## Plan Lifecycle

Active plans live in `docs/designs/YYYY-MM-DD <name>.md`. Move to `docs/designs/old/` upon completion and verification.