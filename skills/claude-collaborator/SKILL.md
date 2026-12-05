---
name: claude-collaborator
description: Coordinate with Claude Code CLI (claude.exe) via Herdr to cross-validate changes, request second-opinion reviews on git diffs, or validate test runs.
---

# Claude Collaborator Skill

This skill enables Antigravity (Gemini) to orchestrate tasks with Claude Code (`claude.exe`) directly through native Herdr multiplexing, delegating complex architectural reasoning, diff reviews, and adversarial validation.

## When to Activate

- When the user asks to "review with Claude", "validate with Claude", or "get a second opinion from Claude".
- After making non-trivial code edits or architectural refactors, to verify there are no hidden regressions.
- When facing ambiguous design choices where a second model's critique helps pick the best approach.

## Orchestration Method: Herdr-Core (`hc`)

When running with Herdr-Core (`hc.exe`), communicate directly using `hc` persistent terminals. This maintains a session across turns, preserves context, and lets you wait/read cleanly:

### 1. Fast Path: Re-use Active Agent Terminal
Before starting a new terminal, check if a Claude reviewer terminal is already running:
```bash
hc ls
```
If `claude-reviewer` is already listed, prompt it directly:
```bash
hc send claude-reviewer "Review the latest changes."
hc wait claude-reviewer --timeout 120
```

### 2. Spawning a New Claude Agent
If no active `claude-reviewer` terminal exists, start one in the background and send the prompt:
```bash
hc run --bg --name claude-reviewer --cwd "$PWD" -- claude --model claude-sonnet-5
hc wait claude-reviewer --timeout 15
hc send claude-reviewer "Review git diff for security regressions and type errors."
hc wait claude-reviewer --timeout 120
```

### 3. Read Findings into Context
```bash
hc read claude-reviewer
```

### 4. Interactive Collaboration
When an approval prompt or interactive input is needed, send keys directly:
```bash
hc keys claude-reviewer enter
```

## Guidelines for Antigravity

- **Synthesize, Don't Blindly Echo**: When Claude returns feedback, analyze its critiques against the platform's requirements (`docs/03.REQUIREMENTS.md`, `docs/06.DECISIONS.md`, `docs/02.GLOSSARY.md`).
- **Iterate**: If Claude identifies valid issues (e.g. edge cases, unhandled promises, type mismatches), implement the fixes and run the validation again.
- **Report**: Present the consensus to the user with clear notes on what was improved.
