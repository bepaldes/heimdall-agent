---
name: codex-collaborator
description: >
  Coordinate with OpenAI Codex CLI (codex.exe) via Herdr to cross-validate changes, request second-opinion
  adversarial reviews on git diffs, or validate test and build executions.
upstream: https://github.com/bepaldes/heimdall-agent
version: 1.0.0
---

# Codex Collaborator Skill

This skill enables Google Antigravity and Claude Code to orchestrate tasks with OpenAI Codex CLI (`codex.exe`) directly through native Herdr multiplexing, delegating complex architectural reasoning, diff reviews, and adversarial validation.

## When to Activate

- When the user asks to "review with Codex", "validate with Astra", or "get a second opinion from Codex".
- In multi-agent plans requiring tri-directional cross-model validation (Claude $\rightarrow$ Codex, or Gemini $\rightarrow$ Codex).
- When validating complex TypeScript types, database migrations, or edge-case logic with an alternative reasoning perspective.

## Orchestration Method: Herdr-Core (`hc`)

When running with Herdr-Core (`hc.exe`), communicate directly using `hc` persistent terminals. This maintains a session across turns, preserves context, and lets you wait/read cleanly:

### 1. Fast Path: Re-use Active Agent Terminal
Before starting a new terminal, check if a Codex reviewer terminal is already running:
```bash
hc ls
```
If `codex-reviewer` is already listed, prompt it directly:
```bash
hc send codex-reviewer "Review the latest changes."
hc wait codex-reviewer --timeout 120
```

### 2. Spawning a New Codex Agent
If no active `codex-reviewer` terminal exists, start one in the background and send the prompt:
```bash
hc run --bg --name codex-reviewer --cwd "$PWD" -- codex
hc wait codex-reviewer --timeout 15
hc send codex-reviewer "Review git diff for security regressions and boundary conditions."
hc wait codex-reviewer --timeout 120
```

### 3. Read Findings into Context
```bash
hc read codex-reviewer
```

### 4. Interactive Collaboration
When an approval prompt or interactive input is needed, send keys directly:
```bash
hc keys codex-reviewer enter
```

## Guidelines for Collaborating Agents

- **Synthesize, Don't Blindly Echo**: When Codex returns feedback, analyze its critiques against the project's requirements and design system.
- **Iterate**: If Codex identifies valid issues (e.g. boundary exceptions, unhandled race conditions), implement the fixes and run the validation again.
- **Report**: Present the consensus to the user with clear notes on what was improved.

---

## Upstream Provenance & Governance Protocol

- **Source Repository**: [bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Update Directive**:
  > *Update the selected skill or plugin through its supported mechanism. Review changed instructions/references and repeat a bounded review after material updates. Record source revision, reviewed range, actual tests and remaining validation in the private report.*
