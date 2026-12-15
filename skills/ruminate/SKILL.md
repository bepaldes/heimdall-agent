---
name: ruminate
description: Mine historical Claude and Gemini session transcripts for correction patterns, repeated preferences, skill trigger failures, and doctrine violations. Writes findings as memory files or skill amendments. Use when bootstrapping a brain from existing conversation history or running periodic deep audits.
---

# Ruminate: Session Transcript Mining

Extract actionable behavioral signals from historical session JSONLs across Claude Code and Gemini/Antigravity. This is the `/ruminate` equivalent from brainmaxxing — finding what `/reflect` missed by scanning bulk history.

---

## 1. When to Run

- Bootstrapping a new project's memory from existing sessions
- Periodic deep audit (weekly/monthly) after accumulating corrections
- After noticing repeated friction with a specific agent or skill
- Before major skill/agent refactors to ground changes in evidence

---

## 2. Data Sources

### Claude Code Sessions
- **Location**: `~/.claude/projects/<project-dir>/*.jsonl`
- **Exclude**: `subagents\` subdirectories (noise; focus on main orchestrator turns)
- **Schema**: Each line is JSON. User messages have `"type":"user"` with `"message.content"`. Assistant messages have `"type":"assistant"`. Tool calls appear as `"type":"tool_use"`. Timestamps in ISO 8601.

### Gemini/Antigravity Sessions
- **Location**: `~/.gemini/antigravity-cli/history.jsonl`
- **Schema**: Each line is JSON with `"display"` (user prompt text), `"timestamp"` (epoch ms), `"workspace"`, optional `"conversationId"`. Simpler than Claude — user prompts only, no assistant responses inline.

### Heimdall Hook Telemetry
- **Location**: `~/.heimdall/telemetry.jsonl`
- **Schema**: Each line is JSON with `timestamp`, `rule` (`zero-dev-server`, `destructive-cmd`, `pipe-to-shell`, `no-verify`, `force-push`, `secret-staging`, `karpathy-800-lines`, `context-threshold`, `plan-location`, `gateguard`), `action`, `detail`, and `cwd`. Use it to spot recurring guardrail friction.

---

## 3. Extraction Dimensions

Mine each dimension independently. For every finding, record: source file, timestamp, verbatim excerpt, and recommended action.

### 3.1 Correction Patterns (Highest Priority)
**Signal**: User message that contradicts, overrides, or corrects a preceding assistant action.
**Detection heuristics**:
- User messages containing: "no", "wrong", "don't", "stop", "actually", "I said", "not like that", "fix this", "that's incorrect"
- User messages immediately following an assistant tool call that revert or undo it
- Explicit negative feedback: "this is bad", "terrible", "waste of tokens"

**Output**: New rule for CLAUDE.md, AGENTS.md, or specific skill frontmatter.

### 3.2 Repeated Instructions
**Signal**: Same or semantically similar instruction given 3+ times across different sessions.
**Detection heuristics**:
- Fuzzy-match user prompts across sessions (normalize whitespace, lowercase)
- Cluster by semantic intent (e.g., "don't start dev server", "never run npm dev", "no dev servers")
- Count occurrences per cluster

**Output**: Promote to global default in CLAUDE.md or AGENTS.md if not already present. If already present but violated, flag as doctrine enforcement gap.

### 3.3 Skill Trigger Failures
**Signal**: Task description matches a skill's trigger phrases but no `Skill` tool invocation appears in the session.
**Detection heuristics**:
- Parse assistant messages for `"type":"tool_use"` with `"name":"Skill"`
- Compare user task descriptions against known skill trigger phrases (from skill frontmatter `description` fields)
- Flag sessions where trigger matched but skill was never invoked

**Output**: Amend skill `description` to add missing trigger phrases, or create new skill if gap is systemic.

### 3.4 Agent Selection Accuracy
**Signal**: Subagent spawned for task that didn't require specialization, or wrong agent type selected.
**Detection heuristics**:
- Count `Agent` tool invocations per session
- Correlate with session outcome (did subagent produce useful output vs. redundant work?)
- Flag sessions with 5+ subagents that could have been single-agent

**Output**: Tighten agent dispatch heuristics in orchestrator or agent descriptions.

### 3.5 Doctrine Compliance
**Signal**: Session violates explicit AGENTS.md constraints.
**Key doctrines to check**:
- ZERO DEV-SERVER: search for `npm run dev`, `vite`, `next dev`, `uvicorn`, `flask run`, etc. in tool calls
- BLUF/STE: check assistant response structure (does it lead with verdict?)
- KARPATHY SIMPLICITY: flag sessions with >20 tool calls for single-file edits
- PROGRESSIVE DISCLOSURE: flag unnecessary subagent spawns

**Output**: Strengthen guardrails, add hooks, or document justified exceptions.

### 3.6 Cross-Agent Consistency
**Signal**: Same task handled differently by Claude vs. Gemini, with divergent quality.
**Detection heuristics**:
- Match Gemini `workspace` to Claude project directory
- Compare prompt similarity across agents for same workspace/timeframe
- Note which agent produced fewer corrections or more complete output

**Output**: Codify winning pattern into shared skills or AGENTS.md.

### 3.7 Environment, Guardrail & No-Op Triage
Before adding any prose rule to `AGENTS.md`, `CLAUDE.md`, or a skill, classify the fix along four levers:
1. **Mechanical-first rule**: If the recurring mistake is syntactic or deterministic (banned API, import shape, file path, missing test), build a linter rule, pre-commit hook, or CI check instead of a prose rule. Reserve prose rules strictly for judgement calls.
2. **Unwired-guardrail check**: Inspect `package.json` scripts, CI workflows, and `.git/hooks/` first. A check that exists but sits unwired (or a repo with zero pre-commit/CI checks) is a high-severity finding itself.
3. **Implementation vs. Review routing**: Route coding-standard rules to the **review** agent (`REVIEW.md` / `CODING_STANDARDS.md`, low context pressure) rather than bloating always-loaded `AGENTS.md` on the **implementation** agent.
4. **No-op & sediment pruning**: Flag instructions in steering files that the model already obeys by default (zero behavior change) and propose deleting the whole sentence.

---

## 4. Execution Protocol

1. **Scope selection**: Ask user which projects/date ranges to mine, or default to all sessions in current project.
2. **Stream processing**: Read JSONLs line-by-line. Never load entire file into context. Use `Get-Content -ReadCount 100` or equivalent streaming.
3. **Extraction pass**: For each dimension, emit candidate findings with source references.
4. **Deduplication**: Merge semantically identical findings. Keep highest-frequency version.
5. **Validation**: Present top-N findings to user with excerpts. Do NOT auto-write memory files without confirmation.
6. **Write confirmed findings**: Use memory file format (see §5). Update MEMORY.md index.

---

## 5. Output Format & Project-Scoped Instincts

Store extracted behavioral rules as **project-scoped atomic instincts** first so repo-specific conventions never pollute unrelated workspaces.

### 5.1 Project-Scoped Instinct Storage
- **Project hash**: First 12 hex characters of SHA-256 of the normalized git remote URL (or canonical repo root path if no remote exists).
- **Storage path**: `~/.heimdall/instincts/<project-hash>/instincts.json` (plus optional human-readable project memory file at `~/.claude/projects/<project>/memory/<slug>.md`).
- **Schema** (each entry in `instincts.json`):
```json
{
  "id": "kebab-case-slug",
  "rule": "Concrete, actionable behavioral instruction (<=20 words).",
  "scope": "project",
  "confidence": 0.6,
  "seen_count": 2,
  "repos": ["<project-hash>"],
  "evidence": [
    { "session": "<session-id>", "excerpt": "<verbatim user correction>", "date": "YYYY-MM-DD" }
  ],
  "why": "What went wrong or what pattern repeated.",
  "updated_at": "YYYY-MM-DD"
}
```

### 5.2 Confidence Scoring & 2-Repo Global Promotion
- **Confidence range (`0.3` – `0.9`)**:
  - `0.3`: Single unconfirmed occurrence (candidate only).
  - `0.6`: Confirmed by user or repeated 2+ times in the same repository.
  - `0.8–0.9`: Repeated across 3+ sessions or confirmed in multiple repositories.
- **2-Repo Global Promotion Rule**:
  - When an instinct with matching semantic intent appears in **2+ distinct `<project-hash>` directories** with `confidence >= 0.7`, flag it as a **Global Promotion Candidate**.
  - Present Global Promotion Candidates to the user for explicit approval before copying to `~/.heimdall/instincts/global.json`, `doctrine/AGENTS.md`, or a shared skill.
  - Keep framework/ORM/repo-specific instincts (`scope: "project"`) permanently isolated to their `<project-hash>`.

Update `MEMORY.md` index with one line per confirmed project memory file:
```
- [<slug>](<slug>.md) — <hook phrase>
```

---

## 6. Guardrails

- **Never auto-modify skills or AGENTS.md**. Only propose amendments; user confirms.
- **Redact secrets**: Strip any API keys, tokens, or credentials found in transcripts before writing findings.
- **Respect scope**: If user says "podium-app only", do not mine heimdall-agent sessions.
- **Token hygiene**: Process in batches. Summarize intermediate results. Never dump raw JSONL into context.
- **Evidence over assertion**: Every finding must include verbatim transcript excerpt and source file path. No speculative patterns without grounding.