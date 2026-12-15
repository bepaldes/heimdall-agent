# `heimdall-agent` — Multi-Agent Engineering Sentinel & Environment Bootstrapper

<p align="left">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="License: MIT" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%3E%3D18.0.0-339933.svg?style=flat-square&logo=node.js&logoColor=white" alt="Node >= 18" /></a>
  <a href="#10-predefined-agent-personas"><img src="https://img.shields.io/badge/agents-10%20predefined-orange.svg?style=flat-square" alt="Agents: 10 Predefined" /></a>
  <a href="#skill-inventory-80-modules-across-35-toolkits"><img src="https://img.shields.io/badge/skills-35%20toolkits%20%2880%20modules%29-blueviolet.svg?style=flat-square" alt="Skills: 35 Toolkits (80 Modules)" /></a>
  <a href="#supported-tools--runtimes"><img src="https://img.shields.io/badge/runtimes-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Hermes%20%7C%20OpenClaw-black.svg?style=flat-square" alt="Runtimes" /></a>
</p>

🌐 **Language / Idioma:** **English** | [Português (Brasil)](README.pt-BR.md)

Heimdall is a portable bootstrap toolkit and quality sentinel for multi-agent software engineering. It enforces planning gates before code generation, prevents AI slop, isolates module boundaries, and synchronizes **10 specialized agent personas** and **80 modular skills** across **Google Antigravity**, **Claude Code**, **OpenAI Codex CLI**, **Hermes Agent**, **OpenClaw**, **OpenDesign**, and **Claude Desktop**.

---

<a id="table-of-contents"></a>
## Table of Contents

- [1. What is Heimdall?](#1-what-is-heimdall)
- [2. What it Does](#2-what-it-does)
- [3. How it Works (Architecture, Files & Hooks)](#3-how-it-works)
- [4. How to Install](#4-how-to-install)
- [5. How to Use (CLI & Slash Commands)](#5-how-to-use)
- [6. Full List of Skills & Agents](#6-full-list-of-skills--agents)
- [7. Additional Companion Tools](#7-additional-companion-tools)
- [License](#license)

---

<a id="1-what-is-heimdall"></a>
## 1. What is Heimdall?

**Heimdall** is an environment bootstrapper and multi-agent coordination layer for AI coding tools. More than a skill aggregator, it installs a complete, opinionated **way of working and coding**—combining structured communication, empirical verification, surgical code restraint, and runtime safety hooks into a deterministic, verified engineering environment.

Instead of manually maintaining scattered custom instructions, system prompts, and configuration files across different AI clients, Heimdall provides a single source of truth:
* **Modular Skills**: 80 task-activated capabilities (such as database design, security audits, design token enforcement, progressive disclosure, and debugging) that load on demand instead of wasting prompt tokens.
* **Specialized Agent Personas**: 10 predefined roles with isolated context windows (`orchestrator`, `tester`, `frontend-designer`, `mobile-designer`, `reviewer`, `security-auditor`, `database-architect`, `code-sentinel`, `modernizer`, `cloud-engineer`).
* **Universal Doctrine**: Central rules (`AGENTS.md`) synchronized across all harnesses, enforcing planning gates, test-driven development (TDD), and minimal surgical code edits.

Heimdall runs on **Windows, macOS, and Linux**, using native filesystem junctions and symlinks to keep all AI harnesses synchronized with zero file duplication.

[↑ Back to top](#table-of-contents)

---

<a id="2-what-it-does"></a>
## 2. What it Does

Heimdall transforms unconstrained AI coding assistants into disciplined, multi-agent engineering teams:

1. **Enforces Interactive Planning Gates**: Halts immediate code generation on complex tasks. Interrogates requirements, asks probing questions on failure modes, and presents architectural alternatives before locking the plan.
2. **Eliminates AI Slop & Restrains Code**: Enforces Karpathy simplicity guidelines (50 lines over 200, surgical edits only) and purges AI conversational fluff, boilerplate comments, and decorative CSS defaults.
3. **Implements Test-Driven Development (TDD)**: Requires failing automated tests before writing implementation code. Prohibits pseudo-verification (`curl 200`, `grep`, container status).
4. **Mandates Playwright E2E Browser Testing**: Requires active Playwright browser verification for any interactive UI or user-facing changes.
5. **Adversarial Peer Review**: Dispatches context-blinded reviewers to inspect git diffs for edge cases, silent regressions, and unhandled failure branches.
6. **Intercepts Dangerous Operations**: Evaluates shell commands and file mutations via lifecycle hooks to block destructive root wiping and force-pushes to protected branches.

### Core Methodology & Native Workspace Suite

- **BLUF & ASD-STE100 (`communication-doctrine`):** Verdict and blast radius in the first 1–2 sentences; imperative steps ≤ 20 words with zero vague qualifiers.
- **High-Rigor Craft (`pstack-discipline`, `karpathy-guidelines`, `thermo`, `ponytail`):** Prove it works, fix root causes, subtract before adding, and keep diffs surgical.
- **Self-Healing Context (`ruminate`, `handoff`, Context Sentinel):** Learns from session history and warns before context rot (`hooks/heimdall-hook.cjs`).
- **Dynamic Cross-Family Routing (`heimdall sync-models`):** Routes personas across model families (`claude`, `gemini`, `codex`, `glm`, `hunyuan`, `mimo`) with zero lock-in.
- **Native Herdr-App Suite (`heimdall herdr`) & Terminal HUD (`heimdall hud`):** Ships the `heimdall` Herdr layout (Golden Ratio Bifrost & Night-Blue light/dark themes, Sessions Cockpit + Auto-Resume, live Skills Monitor & Library, git-aware `All | Changed` file tree, and cross-platform clipboard fixes), optional `MattJColes/herdr-web-browser` Chrome side-panel setup, plus a 2-line terminal HUD statusline.

### Comparison: Vanilla AI Coding vs. Heimdall

| Area | Vanilla AI Coding | With Heimdall |
| :--- | :--- | :--- |
| **Initial Prompt** | AI immediately generates 300 lines of unverified code. | **Interactive Gate**: AI pauses, interrogates edge cases, and presents 2 architectural options. |
| **Communication** | Verbose prose, buried verdicts, and vague *"ensure it works properly"* steps. | **BLUF + ASD-STE100**: Verdict in lines 1–2; imperative, ≤20-word testable steps. |
| **Code Review** | AI rubber-stamps its own code with conversational praise. | **Context-Blinded Review**: Stateless Goldfish reviewer inspects diffs without conversational bias. |
| **Code Restraint** | Bloated wrappers, defensive boilerplate, speculative options. | **Karpathy & `pstack` Discipline**: Subtract before adding, fix root causes, surgical edits only. |
| **Verification** | AI claims "done!" without testing or relies on shallow checks. | **TDD & Playwright**: Failing test first; empirical proof via tests and browser DOM assertions. |
| **Safety** | AI can launch hanging dev servers, run `rm -rf`, or force push `main`. | **Lifecycle Hooks**: Blocks dev servers, destructive commands, secrets, and force pushes at runtime and Git level. |
| **Configuration** | Scattered, drifting prompt files across multiple tools. | **Single Source of Truth**: Linked via native junctions/symlinks in 1 second; self-audited via `ruminate`. |

[↑ Back to top](#table-of-contents)

---

<a id="3-how-it-works"></a>
## 3. How it Works (Architecture, Files & Hooks)

Heimdall sits between your AI coding clients and your codebase, deploying standardized files, hooks, and doctrine across your system.

### 1. Files & Directories Touched

When Heimdall bootstraps, it establishes live junctions (Windows) or symlinks (POSIX) from this repository to your target tool configuration directories:

| Source in Heimdall | Deployed Location | Purpose |
| :--- | :--- | :--- |
| `skills/` | `~/.<tool>/skills/` | 80 domain toolkits loaded progressively on demand. |
| `agents/` | `~/.<tool>/agents/` | 10 specialized agent persona definitions. |
| `hooks/` | `~/.claude/hooks/`<br>`~/.gemini/config/hooks.json`<br>`~/.codex/hooks.json` | Event-driven lifecycle hooks across Claude Code, Antigravity, and Codex CLI. |
| `hooks/git/` | `.git/hooks/` (optional) | Universal native Git pre-push hook for all tools. |
| `doctrine/AGENTS.md` | `~/.claude/CLAUDE.md`<br>`~/.gemini/GEMINI.md`<br>`~/.codex/AGENTS.md`<br>`~/.hermes/AGENTS.md` | Universal cross-agent doctrine and operational constraints. |
| `playbooks/` | `~/.<tool>/playbooks/` | Operational playbooks (grilling gate, TDD, reviews, plans, backlog & CR flow). |
| `commands/` | `~/.claude/commands/` | Slash commands (`/orchestrator`, `/orchestrate`, `/plan`, `/grill-me`, `/council`). |
| `tools/` | `PATH` candidate directory | Cross-model bridge scripts (`claude-bridge`, `gemini-bridge`, `codex-bridge`) and `heimdall` CLI. |
| `docs/designs/` | Workspace root | Canonical plan home (`YYYY-MM-DD <name>.md`); verified plans archived to `old/`. |
| `docs/backlog.md` | Workspace root | Single-source-of-truth product backlog and Change Request ledger. |

### 2. The Google Elephant-Goldfish Model (EGM)

Heimdall adopts the core division of labor from [`google/elephant-goldfish-model`](https://github.com/google/elephant-goldfish-model):

* **The Elephant (Coordinator)**: The primary session and [`orchestrator`](#10-predefined-agent-personas) persona retain long-term memory, project narrative, and deep contextual history.
* **The Goldfish (Reviewers & Testers)**: Subagents dispatched for code review (`reviewer`) and bug diagnosis (`tester`) are intentionally blinded to conversational backstory and author debates. They evaluate raw git diffs and acceptance criteria directly, preventing confirmation bias and rubber-stamping.
* **The 3-Tier Boundary Ladder**:
  - **Tier 1 (Spike / Bugfix < 50 LOC)**: Zero ceremony. Minimal surgical code with a failing test first.
  - **Tier 2 (Bounded Feature)**: Fast in-chat design check with critic and readiness reviews.
  - **Tier 3 (Architectural)**: Spec written to disk (`docs/designs/<feature>.md`), 4-stage review (Zoom Out, Comprehension, Critique, Readiness), and a 5-round convergence ledger.
* **Adaptive Multi-Model Execution**: In Herdr (`HERDR_ENV=1`), Heimdall routes reviews across different models (e.g. Gemini Elephant validated by Claude/Codex) via ephemeral side-panels (`herdr pane split` -> `herdr agent prompt` -> `herdr pane close` upon completion, or persistent background execution); otherwise, it falls back to stateless child subagents on the same model.

### 3. Event-Driven Lifecycle Hooks

Heimdall includes zero-dependency runtime hooks ([`hooks/heimdall-hook.cjs`](hooks/heimdall-hook.cjs)) wired across **Claude Code** (`~/.claude/settings.json`), **Google Antigravity** (`~/.gemini/config/hooks.json`), and **OpenAI Codex CLI** (`~/.codex/hooks.json`):

* **`UserPromptSubmit`**:
  - **Communication Doctrine Injection**: Reinforces BLUF (conclusion in first 1–2 sentences) and ASD-STE100 rules (imperative verb first, ≤20 words/step, zero banned qualifiers) on every prompt.
* **`PreToolUse` (Bash/PowerShell)**:
  - **Blocks Destructive Commands**: Halts operations like `rm -rf /` or `rmdir /s /q C:\` (exit code 2 / deny).
  - **Blocks Pipe-to-Shell & Hook Bypass**: Halts quote-aware `curl|sh`, `wget|bash`, `git --no-verify`, and `git commit -n`.
  - **Strict Zero Dev-Server Policy**: Blocks hanging dev server commands (`npm run dev`, `vite`, `next dev`, `uvicorn`, `python manage.py runserver`) and enforces non-interactive terminating checks.
  - **Branch-Aware Force Push Protection**: Blocks `git push --force` targeting `main`, `master`, `release`, or `production` (explicitly or while checked out on those branches). Force pushes to feature branches (`feature/*`, `bugfix/*`) are permitted with an advisory.
  - **Blocks Secret Commits**: Halts staging unencrypted `.env`, `id_rsa`, or `*.pem` files.
  - **Context Sentinel**: Tracks session turns and estimated token usage against the active model's context limit, warning at 75% capacity or 40 turns.
* **`PreToolUse` (Write/Edit & Read)**:
  - **Karpathy Restraint Warning**: Emits an advisory if an AI attempts to generate a single file exceeding 800 lines (exempting HTML/SVG/OpenDesign canvas artifacts) and updates Context Sentinel tracking.
  - **Opt-In GateGuard (`HEIMDALL_GATEGUARD=1`)**: When enabled, blocks first edits to existing unread files in the current session until the file is read.
* **`PreCompact`**:
  - **Compaction State Reset & Reminder**: Clears temporary session tracking state and reminds the agent to persist active tasks, rulings, and pending ledger items to disk before context compression.
* **Universal Native Git Pre-Push Hook** ([`hooks/git/pre-push`](hooks/git/pre-push)):
  - Shell hook installable into any repository (`.git/hooks/pre-push`) that blocks non-fast-forward pushes to `main`/`master` universally across all AI harnesses and terminal users.

*(See [Section 6: Full List of Skills & Agents](#6-full-list-of-skills--agents) for detailed skill and persona inventories).*

[↑ Back to top](#table-of-contents)

---

<a id="4-how-to-install"></a>
## 4. How to Install

### Option 1: AI-Assisted Install (1-Prompt)

Paste this prompt into any AI coding harness with local terminal access (Claude Code, Antigravity, Codex CLI, Cursor, or Hermes):

```text
Read https://raw.githubusercontent.com/bepaldes/heimdall-agent/main/INSTALL.md and install Heimdall for me.
```

Your AI will ask for consent, run `node setup.mjs --audit` to detect installed harnesses, let you pick a profile, execute `setup.mjs` deterministically, and verify health via `node setup.mjs doctor`.

### Option 2: Quick Automated Installation (CLI)

Clone the repository and run the setup script with live junctions:

```powershell
# 1. Clone repository
git clone https://github.com/bepaldes/heimdall-agent.git
cd heimdall-agent

# 2. Bootstrap full ecosystem with live junctions
node setup.mjs --clean --link --yes
```

> **Interactive Wizard**: Run `node setup.mjs` without flags to interactively select specific AI tools, destination paths, and profiles.

### Installation Profiles

Select a profile tier based on your machine and workflow needs:

| Profile | Skills | Predefined Agents | Description | Best For |
| :--- | :---: | :---: | :--- | :--- |
| **`full`** *(Default)* | 80 | 10 | Complete engineering suite: planning, design, security, database, hygiene. | Everyday development across all tools |
| **`minimal`** | 18 | 4 | Lean core: `orchestrator`, `tester`, `code-sentinel`, `reviewer`. | Lightweight laptops, smaller context windows |
| **`security`** | 13 | 4 | AppSec & agent-config security suite: `orchestrator`, `security-auditor`, `tester`, `reviewer`. | Penetration testing & pre-deployment audits |
| **`design`** | 13 | 4 | Frontend & mobile: `orchestrator`, `frontend-designer`, `mobile-designer`, `code-sentinel`. | UI/UX design and design-system work |

To deploy a specific profile:
```powershell
node setup.mjs --profile minimal --link --clean --yes
```

<a id="supported-tools--runtimes"></a>
### Supported Tools & Runtimes

Heimdall automatically discovers and configures installed AI tools:

| Tool | Detection Target | Integration Method |
| :--- | :--- | :--- |
| **Claude Code CLI** | `claude` on PATH | Junctions to `~/.claude/skills`, `agents`, `commands`, `hooks` + settings injection |
| **Google Antigravity** | `agy` on PATH | Junctions to `~/.gemini/skills`, `agents`, and universal `.agents/` |
| **OpenAI Codex CLI** | `codex` on PATH | Junctions to `~/.codex/skills`, `agents`, and `AGENTS.md` |
| **Hermes Agent** | `hermes` on PATH / LocalAppData | Junctions to `%LOCALAPPDATA%\hermes\skills` + `external_dirs` in `config.yaml` |
| **OpenClaw** | `openclaw` on PATH | Junctions to `~/.openclaw/skills` + `AGENTS.md` / `SOUL.md` injection |
| **OpenDesign** | `open-design` on PATH / `.opendesign` | Automatic visual canvas mode: bypasses Turn 1 grilling gate, preserves `data-od-*` attributes & applies `taste-skill` + `antislop-ui` |
| **Claude Desktop** | `%APPDATA%\Claude` | Auto-configures Context7 MCP and playbooks in `claude_desktop_config.json` |

### MCP Server Architecture

Heimdall manages Model Context Protocol (MCP) servers through a **template-based resolver** that eliminates Windows `npx` process multiplication and keeps configuration consistent across all installed harnesses.

#### How It Works

1. **Global Package Install**: During setup (`node setup.mjs`), Heimdall automatically installs required MCP packages globally via `npm install -g`:
   - `@upstash/context7-mcp` — up-to-date library documentation queries
   - `chrome-devtools-mcp` — browser automation and performance profiling

2. **Template Resolution**: The portable template at `config/mcp.template.json` declares server definitions with `{{PLACEHOLDER}}` tokens and `resolve` hints. The resolver script (`scripts/resolve-mcp.mjs`) detects local paths at runtime and generates `config/mcp.resolved.json` with direct `node.exe` entrypoints.

3. **Non-Destructive Harness Sync**: The resolver syncs to **every installed harness** by checking for config file existence — merging Heimdall-managed servers while preserving any existing manual or external MCP entries (e.g., `skiff`):
   - Gemini → `~/.gemini/config/mcp_config.json` (JSON, including `headers` for HTTP MCPs)
   - Claude Code → `~/.claude/settings.json` (JSON)
   - Codex CLI → `~/.codex/config.toml` (TOML `[mcp_servers.*]`, both stdio and HTTP `url`/`http_headers`)
   - Hermes → `%LOCALAPPDATA%\hermes\config.yaml` (YAML `mcp_servers:`)
   - Any future harness added to the resolver is auto-detected on next sync

4. **Direct `node.exe` Invocation**: Resolved configs use `C:\Program Files\nodejs\node.exe <entrypoint.js>` instead of `npx`, spawning exactly **1 process per server per session** with zero `cmd.exe` wrappers and zero orphan multiplication on exit.

#### Daily MCP Commands

```powershell
# Re-resolve paths and sync to all installed harnesses (after toggling servers or updating packages)
/mcp-sync

# Kill orphaned MCP processes left behind by crashed sessions
/mcp-cleanup
```

#### Disabling Heavy Servers

Edit `config/mcp.template.json` and set `"disabled": true` on any server (e.g., `chrome-devtools`) to prevent it from spawning in new sessions. Run `/mcp-sync` after editing.

[↑ Back to top](#table-of-contents)

---

<a id="5-how-to-use"></a>
## 5. How to Use (CLI & Slash Commands)

### 1. Daily CLI Commands (`heimdall` / `node setup.mjs`)

Setup creates a global `heimdall` executable on your PATH (or run `npm link`). `heimdall` and `node setup.mjs` are identical.

```powershell
# 1-second auto-sync after installing a new AI tool (zero file duplication)
heimdall sync

# Audit installed tools, active API endpoints, and skill counts
heimdall audit

# Run deterministic healthcheck on links, MCP entrypoints, hooks, and optional AgentShield scan
heimdall doctor
heimdall doctor --security
heimdall doctor --json

# Audit skills for frontmatter, duplicates, catalog drift, and trigger overlap
heimdall stocktake
heimdall stocktake --changed --json

# Generate and open zero-server static HTML diagnostic console
heimdall dashboard
heimdall dashboard --no-open

# Configure Cross-OS autonomous execution allowlists (safe-dev | full-autonomous | --reset)
heimdall permissions --preset safe-dev
heimdall permissions --preset full-autonomous
heimdall permissions --reset

# Scaffold a new skill and synchronize catalog/docs automatically
heimdall create-skill my-skill --category "Collaboration & Process" --profile minimal

# Refresh dynamic model catalog from your active provider/proxy
heimdall sync-models

# Configure Herdr-App (clipboard fixes & native Heimdall layout, themes, Cockpit & Skills)
heimdall herdr

# Enable, disable, or theme the 2-line Heimdall HUD statusline
heimdall hud
heimdall hud --on --theme night-blue
heimdall hud --off

# Browse canonical skills catalog and upstream repositories
heimdall skills

# Inspect upstream updates and bounded review protocol for skills
heimdall update-skill ponytail
heimdall update-skill all

# Safely remove Heimdall skills and agent personas across all harnesses
heimdall uninstall
```

#### CLI Parameter Reference

| Flag | Default | Description | Example |
| :--- | :---: | :--- | :--- |
| `--profile <name>` | `full` | Skill profile tier: `full`, `minimal`, `security`, or `design`. | `heimdall --profile minimal` |
| `--agents <targets>` | `all` | Comma-separated list of harnesses: `claude`, `gemini`, `codex`, `hermes`, `openclaw`, `vscode`, `desktop`, `all`. | `heimdall --agents claude,vscode` |
| `herdr` / `--herdr` | `false` | Configure OS/GUI-aware Herdr-App clipboard bindings (Linux/Omarchy `Ctrl+Shift+C`/`V` + `Ctrl+C` SIGINT, Windows `Ctrl+V`, macOS `Cmd+V`), install the native `heimdall` layout (Golden Ratio Bifrost & Night-Blue light/dark themes, Cockpit + Auto-Resume, Skills Monitor & Library, and bundled file-tree/right-click mods), and register GhostCLI models in `+`. Guided Setup and the Hub's **Tools & Maintenance** menu also offer installing `MattJColes/herdr-web-browser` for a Chrome side panel. | `heimdall herdr` |
| `--theme <name>` | `night-blue` | HUD color theme: `night-blue`, `heimdall`, `claude-warm`, or `titanium`. | `heimdall hud --theme claude-warm` |
| `--no-hud` | `false` | Skip configuring the Heimdall HUD statusline during install or sync. | `heimdall --no-hud` |
| `--link` | `true` (rec.) | Deploy skills using live NTFS junctions (Windows) or POSIX symlinks (macOS/Linux). | `heimdall --link` |
| `--clean` | `false` | Wipe legacy skills from target directory before deploying. | `heimdall --clean` |
| `--dry-run` | `false` | Simulate execution and display actions without modifying the filesystem. | `heimdall --dry-run` |
| `-y`, `--yes` | `false` | Non-interactive mode (skips wizard prompts). | `heimdall --yes` |

---

### 2. Using the Orchestrator & Slash Commands

The **Orchestrator** is Heimdall's chief engineering coordinator. It interrogates requirements, creates structured plans, dispatches specialized subagents, and enforces verification gates.

#### How to Trigger the Orchestrator
* **In Claude Code CLI**:
  - `/orchestrator <task>` or `/orchestrate <task>`: Launch full orchestration for a task or feature.
  - `/plan <feature>`: Decompose a request into a canonical 7-section plan.
  - `/grill-me`: Interrogate assumptions and explore trade-offs before locking architecture.
  - `/council <proposal>`: Run a 3-persona parallel architecture debate (auto-runs as Task 0 on Tier 3 EGM plans).
* **In Google Antigravity**:
  - Switch to or mention the `@orchestrator` persona, or type `/plan` / `/grill-me`.
* **In OpenAI Codex CLI & Hermes**:
  - The universal doctrine in `AGENTS.md` automatically activates Orchestrator discipline for any planning or architectural prompt.

#### Orchestration Workflow

```mermaid
flowchart TD
    A["User Request"] --> B["1. Grilling Gate (/grill-me)"]
    B -->|Classify Scope & Probing Questions| C["User Alignment"]
    C --> D["2. Canonical Plan (/plan)"]
    D --> E["3. Subagent Dispatch"]
    E --> F["tester (TDD failing test first)"]
    E --> G["designer (UI & viewport boundaries)"]
    E --> H["code-sentinel (minimal surgical code)"]
    F & G & H --> I["4. Verification & Review"]
    I --> J["Playwright E2E Browser Testing"]
    I --> K["Adversarial Goldfish Code Review"]
    J & K --> L["Complete"]
```

1. **Grilling Gate (Turn 1)**: Classifies scope into the 3-Tier boundary ladder, checks existing code to prevent reinventing the wheel, asks 2–3 probing questions on failure modes, and presents 2 architectural alternatives.
2. **Canonical Plan (Turn 2)**: Formulates a 7-section canonical plan (`playbooks/05-canonical-plan-template.md`).
3. **Subagent Execution (Turn 3+)**: The Orchestrator delegates tasks to isolated subagents with specialized briefs.
4. **Verification & Review**: Mandates automated test execution, Playwright browser E2E verification, and adversarial Goldfish peer review before merge.

---

### 3. Backlog Management & Plan Lifecycle (Playbook 08)

To preserve codebase stability and prevent architectural drift, Heimdall enforces two distinct tracks:

#### A. The Four Engineering Flows
1. **Bugfixes (Fast-Path Loop)**: Receive report -> assess/plan surgical fix -> implement via TDD (failing test first) -> verify with tests & Playwright -> complete.
2. **New Features (Backlog Intake)**: New requirements are not coded immediately; they are captured in [`docs/backlog.md`](docs/backlog.md) with context and priority.
3. **Change Request (CR) Analysis Gate**: Backlog items undergo technical impact, blast radius, and dependency analysis. Upon human approval -> author plan -> implement -> verify -> archive.
4. **Rejection & Postponement**: Discarded or deferred requests return to the backlog with technical rationales or get deleted.

#### B. Plan Storage & Archiving Rules
* **Authoring**: All implementation plans are written to `docs/designs/YYYY-MM-DD <plan-name>.md`.
* **Archiving**: Once verified and confirmed working, the plan is moved to `docs/designs/old/YYYY-MM-DD <plan-name>.md`.

[↑ Back to top](#table-of-contents)

---

<a id="6-full-list-of-skills--agents"></a>
## 6. Full List of Skills & Agents

<a id="10-predefined-agent-personas"></a>
<a id="10-predefined-agent-personas"></a>
### 10 Predefined Agent Personas

Canonical `agents/*.md` templates declare `model: inherit` to remain portable, and `heimdall sync` (`projectAgentModelsToHarnesses`) projects dynamically routed models from `config/agents.json` into native per-harness configs (`~/.claude/agents/*.md` and Codex `[agents.<persona>]` in `~/.codex/config.toml`). Multi-agent dispatch (`buildDispatchCommand` & collaborator skills) supports `hc` (Herdr-Core), `herdr`, `opencode`, `hermes`, and direct `cli` runners.

| Persona | Capability Tier | Role & Responsibilities | Bound Skills |
| :--- | :--- | :--- | :--- |
| **`orchestrator`** | `deep_reasoning` | Planning gatekeeper (`/grill-me`), requirements interrogation, modular task decomposition, Playwright E2E verification enforcement, and subagent coordination. | `grill-me`, `brainstorming`, `writing-plans`, `to-spec`, `to-tickets`, `wayfinder`, `domain-modeling`, `handoff`, `pstack-discipline`, `subagent-driven-development`, `dispatching-parallel-agents`, `using-git-worktrees`, `writing-skills`, `executing-plans`, `herdr`, `upstream-skill-sync`, `pr`, `triage`, `prototype`, `to-questionnaire` |
| **`frontend-designer`** | `high_polish_vision` | Enforces design read, typography hierarchy, token mappings, and anti-slop UI aesthetics for web surfaces. | `taste-skill`, `brandkit`, `minimalist-skill`, `brutalist-skill`, `soft-skill`, `antislop-ui`, `antislop-human`, `stitch-skill`, `image-to-code-skill`, `imagegen-frontend-web`, `redesign-skill`, `modern-web-guidance`, `prototype` |
| **`mobile-designer`** | `responsive_flex_safety` | Mobile viewport safety (320px–430px), 48px touch targets, zero-clipping overflow flex containers, and responsive assets. | `antislop-layoutmobile`, `antislop-human`, `antislop-ui`, `imagegen-frontend-mobile`, `taste-skill` |
| **`tester`** | `fast_verification` | Enforces strict Test-Driven Development (TDD) and browser verification (Playwright). Rejects pseudo-verification (`curl`, `grep`, `tsc`). | `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `executing-plans` |
| **`security-auditor`** | `deep_assurance_audit` | Dynamic differential HTTP probing across auth levels, OWASP Top 10 defenses, AgentShield config audits, and Trail of Bits insecure defaults detection. | `strix-security`, `security-audit-sweep`, `owasp-security`, `cloudflare-security-audit`, `agentshield`, `agent-security-hardening`, `trailofbits-audit-context`, `trailofbits-insecure-defaults`, `trailofbits-triage-brocards` |
| **`database-architect`** | `schema_migration_safety` | Governs non-destructive migrations, normalization, query plan audits (`EXPLAIN ANALYZE`), and connection pooling (Postgres/Supabase, SQLite, MySQL). | `postgres-best-practices`, `systematic-debugging`, `karpathy-guidelines` |
| **`code-sentinel`** | `surgical_restraint` | Karpathy simplicity: writes minimal surgical code, strips boilerplate comments, purges defensive dead code, enforces deep modules, and applies anti-slop standards. | `communication-doctrine`, `karpathy-guidelines`, `clean-code`, `codebase-design`, `ponytail`, `antislop`, `antislop-code`, `antislop-copywriting`, `antislop-human`, `finishing-a-development-branch`, `setup-ts-deep-modules` |
| **`reviewer`** | `adversarial_diff_eval` | Performs adversarial diff analysis, audits module depth and leaky abstractions, catches silent regressions, executes thermo maintainability reviews, and coordinates cross-model validation reviews. | `communication-doctrine`, `thermo`, `codebase-design`, `requesting-code-review`, `receiving-code-review`, `claude-collaborator`, `gemini-collaborator`, `codex-collaborator`, `using-superpowers`, `diagnosing-superpowers`, `output-skill` |
| **`modernizer`** | `legacy_migration_safety` | Executes legacy codebase transformations, runtime upgrades, dependency uncoupling, and Strangler Fig migrations guarded by Golden Master characterization tests. | `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `improve-codebase-architecture`, `codebase-design`, `karpathy-guidelines`, `project-hygiene`, `output-skill`, `modern-web-guidance`, `upstream-skill-sync`, `setup-ts-deep-modules` |
| **`cloud-engineer`** | `infra_container_safety` | Governs containerization (Docker, Compose), Kubernetes manifests, Infrastructure as Code (Terraform), reverse proxies (Caddy, Nginx), CI/CD automation, and terminating verification. | `communication-doctrine`, `karpathy-guidelines`, `clean-code`, `systematic-debugging`, `project-hygiene`, `progressive-disclosure`, `wizard` |

---

<a id="skill-inventory-80-modules-across-35-toolkits"></a>
### Skill Inventory (80 Modules Across 35 Toolkits)

Heimdall organizes capabilities into **6 Core Multi-Skill Suites (51 modules)** and **29 Standalone Toolkits (29 modules)**:

#### Core Multi-Skill Suites (6 Suites / 51 Modules)

<details open>
<summary><b>1. Superpowers Engineering Suite (15 modules) — <a href="https://github.com/obra/superpowers">obra/superpowers</a></b></summary>

- `brainstorming`: Surfaces implicit assumptions and explores alternatives before design lock.
- `writing-plans`: Structures modular, bite-sized tasks with verifiable completion criteria.
- `executing-plans`: Enforces step-by-step verification and halts execution upon unexpected failures.
- `subagent-driven-development`: Decomposes large tasks into isolated subagents with specialized briefs.
- `dispatching-parallel-agents`: Coordinates concurrent subagent workers on independent branches.
- `test-driven-development`: Requires failing automated tests prior to implementation logic.
- `systematic-debugging`: Isolates root causes using scientific hypothesis testing and build triage heuristics.
- `verification-before-completion`: Mandates passing test suites and live verification before claiming completion.
- `finishing-a-development-branch`: Verifies branch hygiene, tests, and documentation before merge.
- `using-git-worktrees`: Manages parallel agent execution branches without dirtying working trees.
- `requesting-code-review`: Formats structured diff context for adversarial peer review.
- `receiving-code-review`: Parses peer critiques objectively and implements verified recommendations.
- `using-superpowers`: Multi-agent operational playbook for complex software development.
- `diagnosing-superpowers`: Health check and triage harness for agent tooling and skill resolution.
- `writing-skills`: Authors new modular skills adhering to standard frontmatter and trigger contracts.

</details>

<details>
<summary><b>2. Taste Design & Aesthetic Studio (10 modules) — <a href="https://github.com/Leonxlnx/taste-skill">Leonxlnx/taste-skill</a></b></summary>

- `taste-skill`: Enforces cohesive design reads, purpose-driven typography, and brand-first color logic.
- `brandkit`: Manages design tokens, invariant brand assets, and multi-palette themes.
- `brutalist-skill`: High-contrast, bold typographic layouts with deliberate structural tension.
- `minimalist-skill`: Ultra-clean editorial layouts emphasizing typography, space, and restraint.
- `soft-skill`: Tactile micro-interactions, subtle elevation, and organic surface transitions.
- `redesign-skill`: Systematic visual elevation of legacy interfaces without breaking existing logic.
- `image-to-code-skill`: High-fidelity translation from visual wireframes/mockups to component code.
- `stitch-skill`: Cross-component layout integration and responsive flow alignment.
- `imagegen-frontend-web`: Web-optimized visual asset generation and placeholder authoring.
- `imagegen-frontend-mobile`: Mobile-native aspect ratio and resolution image scaffolding.

</details>

<details>
<summary><b>3. Anti-Slop Quality Suite (6 modules) — <a href="https://github.com/miqdadbadjuber/anti-slop">miqdadbadjuber/anti-slop</a></b></summary>

- `antislop`: Core guardrail prohibiting generic AI filler, fake buzzwords, and decorative bloat.
- `antislop-code`: Prohibits redundant comments, defensive dead code, and speculative abstractions.
- `antislop-copywriting`: Bans AI buzzwords (*unlock, elevate, robust*), signposting, and fake authority tropes.
- `antislop-ui`: Rejects generic purple gradients, uniform pill radius, and unmotivated dark modes.
- `antislop-human`: Enforces WCAG AAA contrast, semantic HTML, and accessible interactive targets.
- `antislop-layoutmobile`: Guarantees responsive flex safety, zero clipping, and touch-target padding.

</details>

<details>
<summary><b>4. Tri-Directional Cross-Model Bridges (3 modules)</b></summary>

- `claude-collaborator`: Cross-model delegation bridge to Claude Opus / Sonnet for deep architectural review.
- `gemini-collaborator`: Cross-model delegation bridge to Google Antigravity / Gemini for high-velocity scans.
- `codex-collaborator`: Cross-model delegation bridge to OpenAI Codex CLI for adversarial peer reviews.

</details>

<details>
<summary><b>5. Trail of Bits High-Assurance AppSec Suite (3 modules) — <a href="https://github.com/trailofbits/skills">trailofbits/skills</a></b></summary>

- `trailofbits-audit-context`: High-assurance code assumption, guarantee, and architectural dependency mapping.
- `trailofbits-insecure-defaults`: Detection of insecure default configurations, fail-open patterns, and permissive access.
- `trailofbits-triage-brocards`: Systematic evaluation of incoming vulnerability reports against 7 principled brocards.

</details>

<details>
<summary><b>6. Matt Pocock Real Engineering Suite (14 modules) — <a href="https://github.com/mattpocock/skills">mattpocock/skills</a></b></summary>

- `codebase-design`: Shared vocabulary for deep modules, interfaces, seams, adapters, leverage, and locality.
- `domain-modeling`: Active domain modeling, `GLOSSARY.md` maintenance, and Architecture Decision Records (ADRs).
- `improve-codebase-architecture`: Scans codebases for shallow-module deepening opportunities and renders visual HTML reports.
- `to-spec`: Synthesizes conversation context into formal specifications with user stories, seams, and testing decisions.
- `to-tickets`: Breaks specs into atomic, dependency-ordered vertical tracer-bullet tickets.
- `wayfinder`: Charts multi-session problem frontiers as decision maps separating settled choices from unexplored fog.
- `grill-me`: Relentless Design Tree Frontier interview protocol with autonomous fact-finding before implementation.
- `handoff`: Compacts session context into timestamped, pointer-first temp handoff docs with Suggested Skills contracts.
- `pr`: Writes visual Pull Request bodies with diagram/diff summaries, before/after evidence, and merge-danger assessments.
- `triage`: Runs a state machine over GitHub issues and external PRs, verifying repros and authoring agent-ready briefs.
- `wizard`: Generates interactive stage-by-stage bash wizards for manual human-only setup steps (credentials, CI secrets, dashboards).
- `prototype`: Builds fast throwaway logic or UI spikes to validate state models or interfaces before production code.
- `to-questionnaire`: Converts open decisions requiring external answers into structured async Markdown questionnaires.
- `setup-ts-deep-modules`: Wires `dependency-cruiser` into TypeScript repos to enforce deep-module entry-point boundaries and block cycles.

</details>

#### Standalone Toolkits (29 Curated Toolkits / 29 Modules)

<details open>
<summary><b>Browse Standalone Toolkits</b></summary>

- **`thermo`**: Uncompromising architectural and maintainability review focusing on "Code Judo" structural simplification, spaghetti conditional elimination, and modularity health.
- **`pstack-discipline`**: High-rigor engineering discipline from the pstack / poteto framework: "Prove It Works", "Fix Root Causes", "Test Behavior, Not Implementation", and "Subtract Before You Add".
- **`communication-doctrine`**: Bottom Line Up Front (BLUF) and Simplified Technical English (STE) communication doctrine for AI agents, implementation plans, code reviews, and subagent handoffs.
- **`threat-modeling`**: Systematic STRIDE threat modeling, trust boundary mapping, and mitigation verification for architecture, API, and cloud infrastructure changes.
- **`mcp-engineering`**: Standards, JSON-RPC 2.0 protocol compliance, schema validation, and stdio/SSE transport discipline for authoring Model Context Protocol (MCP) servers and tools.
- **`herdr`**: Control Herdr, a workspace manager for coding agents. Inspect or control panes, tabs, workspaces, commands, or coordinate with peer agents in persistent sessions (`herdr` in terminal, `herdr-app` for desktop IDE).
- **`clean-code` (`ub-mode`)**: Robert C. "Uncle Bob" Martin's disciplined Clean Code engineering standard. Enforces TDD cycles, laziness protocol, premise interrogation, boundary discipline, and mathematical complexity gates (CRAP < 10, DRY similarity < 0.8, mutant-killing test design).
- **`ponytail`**: Pragmatic senior developer discipline. Enforces Dietrich Gebert's Decision Ladder: YAGNI checks, codebase reuse, built-in standard library, native platform features, and zero premature abstractions.
- **`karpathy-guidelines`**: Andrej Karpathy's simplicity heuristics: write minimal surgical code, reject speculative configurability, surface hidden assumptions, and never touch adjacent working code.
- **`caveman`**: Julius Brussee's token-reduction protocol slashing conversational ceremony while preserving raw code, shell commands, and structured diffs.
- **`strix-security`**: Autonomous dynamic HTTP differential probing across Anonymous, Unprivileged, and Privileged identity contexts.
- **`security-audit-sweep`**: 4-phase security audit sweeping route gates, IAM entitlement least-privilege, dependency vulnerabilities, and secret leakage.
- **`owasp-security`**: Hardens code against OWASP Top 10:2025, ASVS 5.0, LLM Top 10, and Agentic Application risks.
- **`cloudflare-security-audit`**: Edge security, WAF configuration, and CORS boundary enforcement.
- **`agentshield`**: Local-first scanning of AI agent configs, hooks, permissions, MCP servers, and `SKILL.md` supply chains for secrets, tool poisoning, taint flows, and persistence malware.
- **`agent-security-hardening`**: Trust-boundary hardening workflow (`source -> parser -> validator -> side effect`) for custom AI agent runtimes and MCP gateways.
- **`skill-stocktake`**: Deterministic skill inventory audit checking frontmatter validity, duplicate names, catalog drift, trigger collisions, and `AGENTS.md` duplication via `heimdall stocktake`.
- **`postgres-best-practices`**: Supabase-curated architectural guidelines for PostgreSQL schema design, indexing, connection pooling, and RLS policies.
- **`progressive-disclosure`**: Anthropic & Google-aligned 3-layer progressive disclosure standard cutting prompt overhead by >80% and preventing subagent sprawl.
- **`project-hygiene`**: Sweeps workspaces for dead code, unused exports, circular dependencies, and stale build caches.
- **`output-skill`**: Guarantees unabridged LLM output without ellipses (`...`), incomplete code blocks, or truncation.
- **`ruminate`**: Mines historical Claude and Gemini session transcripts for correction patterns, repeated preferences, skill trigger failures, doctrine violations, and cross-agent consistency drift. Writes findings as memory files or skill amendments. Inspired by [poteto/brainmaxxing](https://github.com/poteto/brainmaxxing).
- **`modern-web-guidance`**: Google Chrome's official modern web platform skill pack (`GoogleChrome/modern-web-guidance`). Steers agents toward Baseline-safe native HTML/CSS/JS APIs, Core Web Vitals (LCP/INP/CLS) best practices, and `legacy-scan` frontend modernization.
- **`mcp-cleanup`**: Kills orphaned MCP server processes left behind by crashed or closed agent sessions.
- **`mcp-sync`**: Resolves the Heimdall MCP template to local paths and syncs across installed agent harnesses.
- **`upstream-skill-sync`**: Audits upstream skill repositories in `config/skills.json` and classifies updates into Safe 1:1, Selective Merge, or Reject.
- **`onboard`**: Interviews the user once per workspace to capture stack, test runner, lint/build commands, deploy target, and strictness preferences in `.heimdall/workspace.md`.
- **`scaffold-docs`**: Generates the 14-document project baseline (`PRD`, `APP_FLOW`, `DESIGN_SYSTEM`, `TRD`, `DATABASE`, `API`, `SECURITY`, `CODE_STYLE`, `IMPLEMENTATION_PLAN`, `TESTING`, `DEPLOYMENT`, `DECISIONS`, `PROGRESS`, plus root `AGENTS.md` and `CLAUDE.md`) from `/onboard` answers.
- **`council`**: Pressure-test architectural decisions, PRs, or trade-offs by dispatching 3 specialized Heimdall personas in parallel and synthesizing consensus vs conflicts.

</details>

[↑ Back to top](#table-of-contents)

---

<a id="7-additional-companion-tools"></a>
## 7. Additional Companion Tools

For multi-device pair programming, mobile monitoring, and project memory, Heimdall integrates with:

* **[Herdr (`herdr.dev`)](https://herdr.dev/)**: Agent workspace manager and multiplexer written in Rust. Keeps background agent sessions persistent across connection drops and tracks status (`working`, `blocked`, `idle`). Recommended setups:
  - **`herdr` (CLI / Core)**: Lightweight terminal-native multiplexer and daemon (`herdr-core` / `hc`) recommended for terminal workflows and headless/remote environments.
  - **`herdr-app`**: Dedicated desktop application providing a Windows "native" IDE experience (also compatible with macOS and Linux via GPUI/Vulkan) for visual space/tab management, split panes, and live agent status monitoring.
* **[OpenDesign (`open-design.ai`)](https://open-design.ai/)**: Local-first, open-source AI visual design canvas workspace. Spawns Claude Code, Codex, and Gemini CLI as runtime adapters; Heimdall's visual canvas contract exempts canvas generation from Turn 1 grilling gates while enforcing `taste-skill`, WCAG AAA accessibility, and `data-od-*` DOM layer preservation.
* **[Moshi (`getmoshi.app`)](https://getmoshi.app/)**: Mobile client (iOS/Android) pairing with your terminal session. Delivers push notifications when an agent hits an interactive planning gate and enables remote approval.
* **[Graphify (`github.com/Graphify-Labs/graphify`)](https://github.com/Graphify-Labs/graphify)**: Local-first code knowledge graph builder. Uses Tree-sitter AST parsing across 40+ programming languages to build deterministic dependency maps with zero LLM API costs, exporting directly to Obsidian vaults.
* **[Obsidian (`obsidian.md`)](https://obsidian.md/)**: Local-first Markdown knowledge base. Paired with Graphify-generated vaults (`[[wikilinks]]`), it serves as persistent external memory for AI coding agents, loading immediate architectural context on startup without token-heavy scanning.
* **Heimdall HUD ([`tools/heimdall-hud.mjs`](tools/heimdall-hud.mjs))**: Built-in 2-line terminal statusline for **Claude Code** and **Google Antigravity (`agy`)** displaying model, color-coded context bar, git branch/dirty count, token usage, session cost, and duration across 4 themes (`night-blue` default, `heimdall`, `claude-warm`, `titanium`). For **Codex CLI** (which does not execute external `statusLine` scripts), `heimdall hud` configures Codex's native `[tui] status_line` items in `~/.codex/config.toml`.

[↑ Back to top](#table-of-contents)

---

<a id="license"></a>
## License

MIT © [Bernardo Paldes](https://github.com/bepaldes)

[↑ Back to top](#table-of-contents)
