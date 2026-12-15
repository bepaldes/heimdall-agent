# Playbook 05: Canonical 7-Section Plan Template

> **For Desktop & Web AI**: Use this schema when generating implementation plans (`/plan`, plan mode, or architectural prompts). Adapt sections to the task's Tier and surface — never copy-paste hardcoded example rows or N/A boilerplate.
>
> **Cross-Reference Resolution**: All relative links in this playbook resolve against your Heimdall installation root. Read the path from `~/.config/herdr-app/heimdall-root.txt` (written by `setup.mjs`). If the file is missing, fall back to `~/.heimdall`. Never resolve cross-references against the current project working directory.

## Mandatory Plan Storage & Archiving Lifecycle
1. **Creation Path & Naming**:
   - All plans MUST be written directly to disk under the `docs/designs/` directory.
   - The file name MUST strictly follow the format: `YYYY-MM-DD <plan name>.md` (e.g. `docs/designs/2026-10-31 user-authentication-flow.md`).
2. **Archiving Upon Completion**:
   - Once all phases of the plan have finished, tests have passed, and functionality is confirmed working, the plan file MUST be moved into:
     `docs/designs/old/YYYY-MM-DD <plan name>.md`
   - Active plans remain in `docs/designs/`; only finalized, delivered work is archived to `docs/designs/old/`.

---

````markdown
# Plan: [Feature / Task Name]

## 1. Active Skills & Directives Checklist
- [x] `grill-me` / `brainstorming` — Intent discovered via Frontier questioning, assumptions surfaced, tradeoffs evaluated
- [x] `domain-modeling` — [Required for Tier 3] Architectural decisions recorded in `docs/adr/`, domain terms aligned
- [x] `codebase-design` — Deep module boundaries established, pass-through layers rejected, deletion test applied
- [x] `karpathy-guidelines` — Simplicity first, surgical edits, no speculative bloat
- [x] `antislop` — Clean comments, no AI boilerplate, accessible contrast
- [x] `communication-doctrine` — BLUF macro layout, STE imperative steps (<=20 words), zero vague qualifiers
- [x] `impeccable` — [Required for UI / Features] Surface mode declared, design system tokens and pre-ship critique enforced

## 2. Context & Design Read (Omit if non-UI / backend-only)
- **Design Read**: Reading this as: <page kind> for <audience>, with <vibe>, leaning toward <design system / tokens>.
- **Design System Tokens**: Explicit mapping to workspace tokens (e.g. `--bg`, `--panel`, `--line`, `--accent`, `--text`).
- **Anti-Default Discipline**: Specific AI tropes explicitly rejected for this surface.

## 3. Multi-Agent Orchestration & Model Allocation Matrix

> **Dynamic Model & Harness Resolution (MANDATORY)**:
> - **Do NOT copy example models.** Resolve each task's `Assigned Model` and `Cross-Reviewer` from `config/agents.json` (`agents.<persona>.capabilityTier`, `recommendedModels`, `crossReviewers`) and `config/models.json`.
> - **Cross-Family Invariant**: `Cross-Reviewer` MUST come from a different `family` than `Assigned Model` (e.g., `anthropic` ↔ `google` ↔ `openai` ↔ `z-ai` ↔ `tencent` ↔ `xiaomi`).
> - **Tier Policy**: Reserve quota-limited flagships (`gemini-4-carbon`, `gemini-4-neon`) for specialized architecture/final audits; use unlimited workhorses (`claude-opus-5-5`, `claude-fable-5.2`, `gpt-6-astra`, `claude-sonnet-5-5`, `z-ai/glm-5.3`, `tencent/Hy4-preview`, `XiaomiMiMo/MiMo-V2.6-Pro`) for core implementation; use `gemini-4-hydrogen` as mid-tier cross-reviewer; use fast utilities (`gemini-3.8-flash`, `z-ai/glm-5.3-flash`, `deepseek-ai/DeepSeek-V4.1-Flash-1017`, `claude-sonnet-5`) for scans/scaffolding.
> - **Herdr Harness Mapping**: Map every model to its `--kind` (`claude`, `codex`, `agy`, `hermes`) per `playbooks/06-model-registry-matrix.md` Section 7.

| Task ID | Phase & Task Description | Heimdall Agent Persona | Required Skills (`SKILL.md`) | Assigned Model | Effort | Harness (`--kind`) | Selection Rationale | Cross-Reviewer (`family` != Author, `--kind`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| T1 | Phase 1: <task scope> | `<persona>` | `<skill-1>, <skill-2>` | `<resolve from agents.json>` | `<low\|medium\|high\|xhigh>` | `<claude\|codex\|agy\|hermes>` | `<why this tier & model fit T1>` | `<cross-family model>` (`agents/reviewer.md`, `--kind <kind>`) |
| T2 | Phase 2: <task scope> | `<persona>` | `<skill-1>, <skill-2>` | `<resolve from agents.json>` | `<low\|medium\|high\|xhigh>` | `<claude\|codex\|agy\|hermes>` | `<why this tier & model fit T2>` | `<cross-family model>` (`agents/reviewer.md`, `--kind <kind>`) |

## 4. Multi-Phase Implementation Plan
### Phase 1: Architecture & Scaffolding
### Phase 2: Core Implementation
### Phase 3: Integration & Playwright E2E Verification
### Phase 4: Review, Purge & Handoff

## 5. Herdr Task Dispatch & Cross-Family Validation Loop
- **Runtime Harness & Environment Detection**:
  - Detect if running inside Herdr (`$env:HERDR_ENV = "1"`).
- **Branch A: In Herdr (`HERDR_ENV=1`) — Task & Review Multiplexing**:
  - **Hot-Agent Reuse First**: Run `herdr agent list`. If an `idle` or `done` agent matching the target `--kind` and model exists, prompt it directly.
  - **Task Execution Dispatch**: When a task's `Assigned Model` / `Harness (--kind)` differs from the current session, split a side pane and launch the target harness with its assigned model:
    - `$p = (herdr pane split --current --direction right --cwd "$pwd" --no-focus | ConvertFrom-Json).result.pane.pane_id`
    - `herdr agent start <task-agent> --kind <claude|codex|agy|hermes> --pane $p -- --model <assigned-model>` (omit `-- --model ...` for `agy`)
    - `herdr agent prompt <task-agent> "Adopt agents/<persona>.md and skills (<skills>). Execute Task N: <brief>." --wait --timeout 120000`
    - `herdr agent read <task-agent> --source recent-unwrapped --lines 120`
    - `herdr pane close $p`
  - **Adversarial Cross-Family Review**:
    - **Mandatory Persona & Skill Injection**: Goldfish reviews MUST adopt `agents/reviewer.md` or `agents/code-sentinel.md` (and `agents/security-auditor.md` when touching auth, visibility, or crypto) and verify the diff against the task's `Required Skills (SKILL.md)` column.
    - Launch reviewer on a distinct model family via `herdr agent start reviewer --kind <kind> --pane $p -- --model <cross-reviewer-model>`.
    - Await verdict: `herdr agent prompt reviewer "Adopt agents/reviewer.md. Review git diff against Required Skills (<skills>) for security regressions, boundary conditions, and type errors." --wait --timeout 120000`.
    - Ingest output with `herdr agent read reviewer --source recent-unwrapped --lines 120`, triage findings, and close pane: `herdr pane close $p`.
    - *Background Mode*: If background execution is requested, omit `--wait` and `pane close` to allow live asynchronous observation in Herdr.
- **Branch B: In Standalone Harnesses (Antigravity IDE, Claude Code CLI, Codex CLI, VS Code Copilot)**:
  - Do NOT call Herdr commands. Dispatch via harness native subagent / task:
    - In Antigravity: `invoke_subagent` (stateless goldfish review subagent).
    - In Claude Code: `Agent` tool (`subagent` with `model` parameter set to the assigned/reviewer model).
    - In Codex CLI: child subagent.
  - Maintain zero parent conversation context (Stateless Goldfish invariant).
  - Ingest review findings directly back into the main session thread.

## 6. Orchestrator Heartbeat (Omit for synchronous single-agent runs)
- Orchestrator monitors progress every 3 minutes during async/parallel runs.

## 7. Verification Harness
- **Strict Zero Dev-Server Policy**: NEVER include steps to run or launch dev servers (`npm run dev`, `vite`, `next dev`, etc.) unless the user explicitly requests a live preview in a Herdr pane. All automated verification must be non-interactive and terminating (`npm test`, `npm run build`, `vitest run`, `lint`, `typecheck`).
- **Playwright E2E Gate (Required for UI or backend-with-UI-impact; omit for pure CLI/docs)**: Real browser execution (DOM state, visibility assertions, non-zero bounding box checks) strictly against pre-existing human-managed servers or static build artifacts. When `HERDR_ENV=1` and `herdr-web-browser` is installed, a browser side panel may complement Playwright for interactive validation, mockups, or user-requested live previews (keep open for previews/mockups; close after quick checks).
- **Rejection of Pseudo-Verification**: No task sign-off on `tsc`, `curl`, `grep`, or container health alone.
- **Local Verification Gates**: Explicit terminating commands for this workspace (e.g., `npm test`, `pnpm boundaries`).
````

---

## Required Section Contents & Effort Rules

### Section Requirements
1. **Section 1: Active Skills & Directives Checklist**:
   - Must explicitly list all active skills governing execution.
   - Baseline minimum: `brainstorming`, `karpathy-guidelines`, `antislop`, `communication-doctrine`.
   - Any UI, styling, or frontend surface requires `impeccable` (and `ui-ux-pro-max` when seeding a greenfield design system).
2. **Section 2: Context & Design Read (Conditional)**:
   - Required only for user-facing features or UI changes; omit for pure backend, CLI, or doc tasks.
   - Must declare page kind, target audience, aesthetic vibe, and exact design token mappings.
   - Must state specific anti-default rejections (e.g., no centered dark mesh heroes, no generic card layouts).
3. **Section 3: Model Allocation Matrix**:
   - Decomposes plan into discrete tasks with explicit task IDs.
   - Each task assigns a `Heimdall Agent Persona` (`agents/*.md`), `Required Skills (SKILL.md)`, `Harness (--kind)`, canonical model, and effort level resolved from `config/agents.json` and [`playbooks/06-model-registry-matrix.md`](./06-model-registry-matrix.md).
   - Declares a `Cross-Reviewer` from a strictly different model `family` and its `--kind`.
4. **Section 4: Multi-Phase Implementation Plan**:
   - Organized into logical progression (Scaffolding -> Core Implementation -> E2E Verification -> Review/Handoff).
   - Strict TDD: failing test first, minimal code, passing test, self-review.
   - Strict STE Step Granularity: Every step begins with an approved imperative verb (`Create`, `Modify`, `Assert`, `Verify`, `Delete`, `Run`), contains <= 20 words, and contains zero banned vague qualifiers (`ensure`, `properly`, `appropriately`, `as needed`).
5. **Section 5: Herdr Task Dispatch & Cross-Model Validation Loop**:
   - Defines task execution and validation commands with adaptive runtime branching.
   - In Herdr (`HERDR_ENV=1`): Checks `herdr agent list` for hot agents, otherwise splits an ephemeral pane (`herdr pane split --current --direction right --cwd "$pwd" --no-focus`), launches `herdr agent start <name> --kind <kind> --pane $p -- --model <model>`, prompts with `--wait`, reads output, and closes `$p` (`herdr pane close $p`).
   - In Standalone Harnesses (Antigravity, Claude Code, Codex, VS Code): Fires stateless child subagent / task via harness native tool (`invoke_subagent`, `Agent` tool, or child process).
6. **Section 6: Orchestrator Heartbeat (Conditional)**:
   - Cadence for monitoring task progress during async/parallel subagent runs; omit for synchronous single-agent execution.
7. **Section 7: Verification Harness**:
   - Zero Dev-Server policy: No agent may start background or dev servers (`npm run dev`, `vite`, `next dev`) unless the user explicitly requests a live preview in a Herdr pane.
   - Primary verification standard for UI or backend-with-UI-impact is Playwright E2E with real DOM state and non-zero bounding box assertions against pre-existing servers or static builds (omit Playwright for pure CLI/docs); `herdr-web-browser` side panels in `HERDR_ENV=1` complement Playwright for visual inspection and mockups.
   - Enforces the strict ban on pseudo-verification (`curl`, `grep`, `tsc --noEmit` alone, container status).

### Effort Constraint & Tier Rules
- Every task must explicitly declare one of the registered models, an allowed effort level (`low`, `medium`, `high`, `xhigh`), and a **Selection Rationale** column explaining why that tier fits the task.
- Avoid uniform model assignments across all rows; match each task to its tier (`Quota-Limited Flagship`, `Unlimited Workhorse`, `Mid-Tier Reviewer`, or `Fast Utility`).
- Tasks requiring deep architectural reasoning, type safety, or complex algorithms must use `high` or `xhigh`.
- Fast scans, boilerplate scaffolding, or rapid audits may use `low` or `medium`.
- When Gemini 4 Carbon or Neon reaches quota cooldown, fallback in order: `Gemini 4 Hydrogen` → `Gemini 3.8 Flash` → GhostCLI unlimited workhorses (`Claude Opus 5.5` / `GPT-6 Astra`).
