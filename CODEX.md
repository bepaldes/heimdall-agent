# Heimdall Agent — OpenAI Codex CLI Project Guidelines

> **Universal Doctrine**: Inherits cross-agent protocols, 6-model registry, Playwright standards, and skills hierarchy from [C:/Apps/AGENTS.md](file:///C:/Apps/AGENTS.md).

## Repo Purpose

Curated toolkit of agent personas, skills, and playbooks for AI coding assistants. No app code — this repo is the instruction layer itself.

## Navigation Protocol

- Run `git ls-files "skills/*/SKILL.md"` to discover all skills; never assume skill names from memory.
- Frontmatter schema: YAML block with `name`, `description`, optional `model`, `skills` array.
- Docs lifecycle: Active plans in `docs/designs/`; move to `docs/designs/old/` upon completion.

## Directory Architecture

```
skills/           33 primary toolkits (72 modules), each with YAML-frontmattered SKILL.md
playbooks/        Numbered operational runbooks (01-08+)
agents/           10 Heimdall persona definitions
config/           models.json, skills.json (upstream provenance)
docs/designs/     Active plans; docs/designs/old/ for archived
docs/SKILLS.md    Canonical skills & suites directory
```

## Editing Protocol

- Use structured diff tools over shell string substitution for skill edits.
- Verify frontmatter validity after every edit (YAML parse check).
- No build step; verification is file structure and cross-reference integrity only.

## Upstream Sync

```bash
heimdall update-skill <name>   # Single skill
heimdall update-skill all      # Full audit
```

Or invoke `/upstream-skill-sync` for interactive triage.