---
name: gemini-collaborator
description: Coordinate with Google Antigravity / Gemini CLI (agy.exe) via Herdr to cross-validate changes, request second opinions on architecture/diffs, or execute adversarial code reviews.
---

# Gemini Collaborator Skill

This skill enables Claude Code to orchestrate tasks with Google Antigravity / Gemini CLI (`agy.exe`) directly through native Herdr multiplexing, delegating complex architectural reasoning, diff reviews, codebase scans, and adversarial validation.

## When to Activate

- When the user asks to "review with Gemini", "validate with Gemini", "ask Antigravity", or "get a second opinion from Gemini".
- After making non-trivial code edits or architectural refactors, to verify there are no hidden regressions from Gemini's perspective.
- When facing ambiguous design choices where Gemini's large context window and deep multi-perspective reasoning help pick the best approach.

## Orchestration Method: Herdr-Core (`hc`)

When running with Herdr-Core (`hc.exe`), communicate directly using `hc` persistent terminals. This maintains a session across turns, preserves context, and lets you wait/read cleanly:

### 1. Fast Path: Re-use Active Agent Terminal
Before starting a new terminal, check if a Gemini/Antigravity reviewer terminal is already running:
```bash
hc ls
```
If `gemini-reviewer` is already listed, prompt it directly:
```bash
hc send gemini-reviewer "Review the latest changes."
hc wait gemini-reviewer --timeout 120
```

### 2. Spawning a New Gemini Agent
If no active `gemini-reviewer` terminal exists, start one in the background and send the prompt:
```bash
hc run --bg --name gemini-reviewer --cwd "$PWD" -- agy
hc wait gemini-reviewer --timeout 15
hc send gemini-reviewer "Review git diff for security regressions and type errors."
hc wait gemini-reviewer --timeout 120
```

### 3. Read Findings into Context
```bash
hc read gemini-reviewer
```

### 4. Interactive Collaboration
When an approval prompt or interactive input is needed, send keys directly:
```bash
hc keys gemini-reviewer enter
```

## Guidelines for Claude Code

- **Synthesize, Don't Blindly Echo**: When Gemini returns feedback, analyze its critiques against the project's requirements, architectural documentation, and existing patterns.
- **Iterate**: If Gemini identifies valid issues (e.g. edge cases, unhandled promises, memory leaks, or missing error branches), implement the fixes and run the validation again.
- **Report**: Present the consensus to the user with clear notes on what was improved through the collaboration.
