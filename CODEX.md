# Heimdall Agent — OpenAI Codex CLI Project Guidelines

> **Universal Doctrine**: Inherits cross-agent protocols, dynamic model registry, Playwright standards, and skills hierarchy from [doctrine/AGENTS.md](doctrine/AGENTS.md).

## Repo Purpose

Curated toolkit of agent personas, skills, and playbooks for AI coding assistants. No app code — this repo is the instruction layer itself.

## Navigation Protocol

- Run `git ls-files "skills/*/SKILL.md"` to discover all skills; never assume skill names from memory.
- Frontmatter schema: YAML block with `name`, `description`, optional `model`, `skills` array.
- Docs lifecycle: Active plans in `docs/designs/`; move to `docs/designs/old/` upon completion.

## Directory Architecture

```
skills/           Modular skills (canonical counts in config/skills.json), each with YAML-frontmattered SKILL.md
agents/           10 Heimdall persona definitions
hooks/            Cross-harness lifecycle hooks (Claude Code, Antigravity, Codex CLI) + git pre-push
playbooks/        Numbered operational runbooks (01-08+)
lib/              Installer engine, TUI, doctor, stocktake, catalog sync, MCP & model routers
config/           models.json, agents.json, profiles.json, skills.json, mcp.template.json
test/             Node native test suite (`npm test`)
docs/designs/     Active plans; docs/designs/old/ for archived
docs/SKILLS.md    Canonical skills & suites directory
```

## Editing Protocol

- Use structured diff tools over shell string substitution for skill edits.
- Verify changes via `npm test`, `node setup.mjs stocktake`, and `node setup.mjs sync-docs`.

## Upstream Sync

```bash
heimdall update-skill <name>   # Single skill
heimdall update-skill all      # Full audit
```

Or invoke `/upstream-skill-sync` for interactive triage.