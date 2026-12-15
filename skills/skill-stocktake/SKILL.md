---
name: skill-stocktake
description: Audits installed Heimdall skills for frontmatter compliance, duplicate names, trigger-phrase collisions, AGENTS.md duplication, and config/skills.json catalog drift using deterministic CLI checks. Use when auditing skill quality, pruning overlapping skills, or validating new skill additions.
---

# Skill Stocktake (`heimdall stocktake`)

Run deterministic quality and hygiene audits across Heimdall's skill catalog.

## CLI Usage
```bash
# Full catalog stocktake
heimdall stocktake

# Audit only git-modified skills (quick scan)
heimdall stocktake --changed

# Machine-readable JSON output for CI
heimdall stocktake --json
```

## Checks Performed
1. **Frontmatter Validity**: Verifies every `skills/*/SKILL.md` declares YAML `name` and `description`.
2. **Duplicate Names**: Flags distinct skill directories declaring the same frontmatter `name`.
3. **Catalog Sync**: Detects unregistered skill folders and orphan `config/skills.json` entries.
4. **Doctrine Duplication**: Flags skills that copy global `doctrine/AGENTS.md` directive blocks inline.
5. **Trigger Collisions**: Flags skill pairs with >=65% description token overlap.
