# `heimdall-agent`

<p align="left">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square" alt="License: MIT" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%3E%3D18.0.0-339933.svg?style=flat-square&logo=node.js&logoColor=white" alt="Node >= 18" /></a>
  <a href="#10-predefined-agent-personas"><img src="https://img.shields.io/badge/agents-10%20predefined-orange.svg?style=flat-square" alt="Agents: 10 Predefined" /></a>
  <a href="#skill-inventory-80-modules-across-35-toolkits"><img src="https://img.shields.io/badge/skills-35%20toolkits%20%2880%20modules%29-blueviolet.svg?style=flat-square" alt="Skills: 35 Toolkits (80 Modules)" /></a>
  <a href="#supported-tools--runtimes"><img src="https://img.shields.io/badge/runtimes-Antigravity%20%7C%20Claude%20%7C%20Codex%20%7C%20Hermes%20%7C%20OpenClaw-black.svg?style=flat-square" alt="Runtimes" /></a>
</p>

Language / Idioma: **English** | [Português (Brasil)](README.pt-BR.md)

Heimdall keeps your AI coding setup in one repo and synchronizes **10 specialized agent personas** and **80 modular skills** across Google Antigravity, Claude Code, OpenAI Codex CLI, Hermes Agent, OpenClaw, OpenDesign, and Claude Desktop using native junctions and symlinks.

---

<a id="table-of-contents"></a>
## Contents

- [1. What Heimdall is](#1-what-is-heimdall)
- [2. What changes in daily work](#2-what-it-does)
- [3. How it works (files, model, hooks)](#3-how-it-works)
- [4. Installation](#4-how-to-install)
- [5. Usage (CLI and slash commands)](#5-how-to-use)
- [6. Agents and skills list](#6-full-list-of-skills--agents)
- [7. Companion tools](#7-additional-companion-tools)
- [License](#license)

---

<a id="1-what-is-heimdall"></a>
## 1. What Heimdall is

If you use more than one AI coding client, your instructions, skills, and MCP configs drift apart fast. Heimdall holds one copy of everything in this repository and links it into each installed tool on Windows, macOS, and Linux.

What gets linked:
* **Modular Skills**: 80 task-activated capabilities (database design, security checks, design tokens, debugging, PR writing, issue triage) that load only when relevant instead of sitting in every prompt.
* **Specialized Agent Personas**: 10 predefined roles (`orchestrator`, `tester`, `frontend-designer`, `mobile-designer`, `reviewer`, `security-auditor`, `database-architect`, `code-sentinel`, `modernizer`, `cloud-engineer`) with scoped tool allowlists.
* **Shared rules (`AGENTS.md`)**: One baseline across all harnesses for planning before coding, TDD, small diffs, and runtime safety hooks.

[Back to top](#table-of-contents)

---

<a id="2-what-it-does"></a>
## 2. What changes in daily work

- On complex tasks, the agent stops before writing code. It reads the codebase first, asks targeted questions about edge cases, and gives you two approaches to pick from.
- Diffs stay small and readable. Skills cut boilerplate comments, unused wrappers, and generic UI defaults.
- Implementation starts with a failing test, and UI changes require real Playwright checks instead of `curl 200` or "looks good".
- Code review runs in a fresh session that sees only the git diff and the spec, not the earlier chat.
- Lifecycle hooks block `rm -rf /`, `curl | sh`, `git --no-verify`, force-pushes to `main`, hanging dev servers, and `.env` staging before they execute.

### Core habits included

- Direct writing (`communication-doctrine`): lead with the verdict in 1 to 2 sentences, and write steps as short imperatives under 20 words.
- Code restraint (`pstack-discipline`, `karpathy-guidelines`, `thermo`, `ponytail`): prove changes work, fix root causes, delete before adding, and avoid speculative abstractions.
- Context hygiene (`ruminate`, `handoff`, Context Sentinel): mine old session logs for repo-specific habits and warn before context fills up.
- Cross-model routing (`heimdall sync-models`): assign personas across model families (`claude`, `gemini`, `codex`, `glm`, `hunyuan`, `mimo`) without locking into one provider.
- Herdr layout and terminal HUD (`heimdall herdr`, `heimdall hud`): installs the `heimdall` Herdr layout (light/dark themes, sessions cockpit, live skills monitor, git-aware file tree, OS clipboard fixes), optional `herdr-web-browser` Chrome side panel, and a 2-line terminal status bar.

### Vanilla setup vs. Heimdall

| Area | Default AI client | With Heimdall |
| :--- | :--- | :--- |
| **First prompt** | Writes 300 lines of unverified code right away. | Reads the repo, asks about edge cases, and proposes 2 options first. |
| **Responses** | Long preambles, buried answers, vague steps. | Conclusion in lines 1 to 2; short, testable steps. |
| **Code review** | Approves its own code with polite filler. | Fresh reviewer inspects the raw diff and spec with no chat history. |
| **Code size** | Extra wrappers, defensive dead code, speculative flags. | Minimal edits, root-cause fixes, delete before adding. |
| **Verification** | Claims "done" without running the full suite. | Failing test first, full test suite, Playwright DOM checks for UI. |
| **Safety** | Can hang on dev servers, run `rm -rf`, or force-push `main`. | Runtime hooks and optional Git `pre-push` hook block unsafe commands. |
| **Config drift** | Separate prompts and MCP configs per client. | One repo linked via native junctions/symlinks; audited by `doctor` and `stocktake`. |

[Back to top](#table-of-contents)

---

<a id="3-how-it-works"></a>
## 3. How it works (files, model, hooks)

### 1. Where files go

Running setup creates NTFS junctions on Windows or symlinks on macOS and Linux from this repo into each tool's config directory:

| Source in repo | Target location | What it does |
| :--- | :--- | :--- |
| `skills/` | `~/.<tool>/skills/` | 80 domain toolkits loaded on demand. |
| `agents/` | `~/.<tool>/agents/` | 10 specialized agent persona definitions. |
| `hooks/` | `~/.claude/hooks/`<br>`~/.gemini/config/hooks.json`<br>`~/.codex/hooks.json` | Lifecycle hooks for Claude Code, Antigravity, and Codex CLI. |
| `hooks/git/` | `.git/hooks/` (optional) | Native Git `pre-push` hook for any repo. |
| `doctrine/AGENTS.md` | `~/.claude/CLAUDE.md`<br>`~/.gemini/GEMINI.md`<br>`~/.codex/AGENTS.md`<br>`~/.hermes/AGENTS.md` | Shared rules loaded by each harness. |
| `playbooks/` | `~/.<tool>/playbooks/` | Runbooks for grilling, TDD, reviews, plans, and backlog flow. |
| `commands/` | `~/.claude/commands/` | Slash commands (`/orchestrator`, `/orchestrate`, `/plan`, `/grill-me`, `/council`). |
| `tools/` | `PATH` directory | Cross-model bridge scripts (`claude-bridge`, `gemini-bridge`, `codex-bridge`) and the `heimdall` CLI. |
| `docs/designs/` | Workspace root | Active plans (`YYYY-MM-DD <name>.md`); completed plans move to `old/`. |
| `docs/backlog.md` | Workspace root | Product backlog and change-request log. |

### 2. Coordinator vs. blind reviewer (Google EGM)

Heimdall splits work using the pattern from [`google/elephant-goldfish-model`](https://github.com/google/elephant-goldfish-model):

* The main session and [`orchestrator`](#10-predefined-agent-personas) keep the full project history and design context (the Elephant).
* Review (`reviewer`) and bug diagnosis (`tester`) subagents start with a blank history (the Goldfish). They read only the git diff, touched files, and acceptance criteria so they do not inherit author bias.
* Scope scales by size:
  - Tier 1 (bugfix or spike under 50 lines): failing test first, minimal fix, no ceremony.
  - Tier 2 (bounded feature): short design alignment in chat, then review.
  - Tier 3 (architectural): written plan in `docs/designs/`, multi-stage review, up to 5 convergence rounds.
* Inside Herdr (`HERDR_ENV=1`), Heimdall can run reviews on a different model family in a temporary side pane (`herdr pane split` -> `herdr agent prompt` -> `herdr pane close`). Outside Herdr, it uses native isolated subagents.

### 3. Runtime lifecycle hooks

[`hooks/heimdall-hook.cjs`](hooks/heimdall-hook.cjs) has zero external dependencies and runs across Claude Code (`~/.claude/settings.json`), Google Antigravity (`~/.gemini/config/hooks.json`), and OpenAI Codex CLI (`~/.codex/hooks.json`):

* **`UserPromptSubmit`**: reinforces short, direct responses (BLUF + imperative steps) on each prompt.
* **`PreToolUse` (Bash/PowerShell)**:
  - Blocks destructive commands like `rm -rf /` or `rmdir /s /q C:\`.
  - Blocks pipe-to-shell (`curl | sh`, `wget | bash`) and hook bypass flags (`git --no-verify`, `git commit -n`), ignoring quoted commit messages.
  - Blocks hanging dev servers (`npm run dev`, `vite`, `next dev`, `uvicorn`, `python manage.py runserver`) so verification uses terminating tests and builds.
  - Blocks `git push --force` on `main`, `master`, `release`, and `production`, while allowing it with a warning on feature branches.
  - Blocks `git add` on `.env`, `id_rsa`, and `*.pem` files.
  - Tracks turn count and rough token usage against the active model limit, warning at 75% or 40 turns.
* **`PreToolUse` (Write/Edit and Read)**:
  - Warns when a single generated code file exceeds 800 lines (HTML, SVG, and OpenDesign files are exempt).
  - Optional GateGuard (`HEIMDALL_GATEGUARD=1`): when turned on, blocks editing an existing file until it has been read in the current session.
* **`PreCompact`**: resets session counters and reminds the agent to save active tasks and rulings to disk before compaction.
* **Git `pre-push` hook** ([`hooks/git/pre-push`](hooks/git/pre-push)): optional repo hook that blocks non-fast-forward pushes to `main` or `master` across every terminal and AI tool.

[Back to top](#table-of-contents)

---

<a id="4-how-to-install"></a>
## 4. Installation

### Option 1: Let your AI install it (1 prompt)

Paste this into Claude Code, Antigravity, Codex CLI, Cursor, or Hermes:

```text
Read https://raw.githubusercontent.com/bepaldes/heimdall-agent/main/INSTALL.md and install Heimdall for me.
```

The agent asks for confirmation, audits installed tools (`node setup.mjs --audit`), lets you pick a profile, runs `setup.mjs`, and checks the result with `node setup.mjs doctor`.

### Option 2: Install from the terminal

```powershell
# 1. Clone the repo
git clone https://github.com/bepaldes/heimdall-agent.git
cd heimdall-agent

# 2. Link everything into detected harnesses
node setup.mjs --clean --link --yes
```

Run `node setup.mjs` (or `heimdall`) with no flags to use the interactive menu.

### Profiles

| Profile | Skills | Predefined Agents | Included | Good for |
| :--- | :---: | :---: | :--- | :--- |
| **`full`** *(Default)* | 80 | 10 | Everything: planning, architecture, design, security, database, hygiene. | Daily work across all tools |
| **`minimal`** | 18 | 4 | Core 4 personas (`orchestrator`, `tester`, `code-sentinel`, `reviewer`) and core skills. | Lighter setups or smaller context limits |
| **`security`** | 13 | 4 | AppSec and agent-config security (`orchestrator`, `security-auditor`, `tester`, `reviewer`). | Security audits and hardening |
| **`design`** | 13 | 4 | Web and mobile UI (`orchestrator`, `frontend-designer`, `mobile-designer`, `code-sentinel`). | Frontend and design-system work |

Example:
```powershell
node setup.mjs --profile minimal --link --clean --yes
```

<a id="supported-tools--runtimes"></a>
### Supported tools and runtimes

| Tool | Detection | Integration |
| :--- | :--- | :--- |
| **Claude Code CLI** | `claude` on PATH | Links `~/.claude/skills`, `agents`, `commands`, `hooks` and registers hooks in `settings.json` |
| **Google Antigravity** | `agy` on PATH | Links `~/.gemini/skills`, `agents`, `.agents/` and registers hooks in `~/.gemini/config/hooks.json` |
| **OpenAI Codex CLI** | `codex` on PATH | Links `~/.codex/skills`, `agents`, `AGENTS.md` and registers hooks in `~/.codex/hooks.json` |
| **Hermes Agent** | `hermes` on PATH / LocalAppData | Links `%LOCALAPPDATA%\hermes\skills` and `external_dirs` in `config.yaml` |
| **OpenClaw** | `openclaw` on PATH | Links `~/.openclaw/skills` and `AGENTS.md` / `SOUL.md` |
| **OpenDesign** | `open-design` on PATH / `.opendesign` | Skips Turn 1 grilling for canvas work, keeps `data-od-*` attributes, applies UI skills |
| **Claude Desktop** | `%APPDATA%\Claude` | Configures Context7 MCP and playbooks in `claude_desktop_config.json` |

### MCP server setup

Running MCP servers through `npx` on Windows spawns wrapper processes (`cmd.exe` + `node.exe`) that often leak after a session closes. Heimdall avoids that by installing global packages and writing direct `node.exe` paths into each harness config.

1. Setup installs `@upstash/context7-mcp` (library docs) and `chrome-devtools-mcp` (browser profiling) globally via `npm install -g`.
2. `scripts/resolve-mcp.mjs` reads `config/mcp.template.json`, resolves local paths, and writes `config/mcp.resolved.json`.
3. Sync merges Heimdall-managed servers into each installed harness without touching your manual MCP entries (such as `skiff`):
   - Gemini: `~/.gemini/config/mcp_config.json`
   - Claude Code: `~/.claude/settings.json`
   - Codex CLI: `~/.codex/config.toml`
   - Hermes: `%LOCALAPPDATA%\hermes\config.yaml`

Daily MCP commands:

```powershell
# Re-resolve paths and sync to all installed harnesses
/mcp-sync

# Kill orphaned MCP processes from crashed sessions
/mcp-cleanup
```

To disable a heavy server (such as `chrome-devtools`), set `"disabled": true` in `config/mcp.template.json` and run `/mcp-sync`.

[Back to top](#table-of-contents)

---

<a id="5-how-to-use"></a>
## 5. Usage (CLI and slash commands)

### 1. CLI commands (`heimdall` or `node setup.mjs`)

Setup installs `heimdall` on your PATH. Both `heimdall` and `node setup.mjs` accept the same commands:

```powershell
# Sync skills, agents, hooks, MCP, and HUD across installed tools
heimdall sync

# List detected tools, endpoints, and skill counts
heimdall audit

# Check links, MCP entrypoints, hooks, and optional AgentShield config scan
heimdall doctor
heimdall doctor --security
heimdall doctor --json

# Audit skills for frontmatter, duplicates, catalog drift, and trigger overlap
heimdall stocktake
heimdall stocktake --changed --json

# Generate and open a static HTML diagnostic report (no server)
heimdall dashboard
heimdall dashboard --no-open

# Apply or reset autonomous command allowlists
heimdall permissions --preset safe-dev
heimdall permissions --preset full-autonomous
heimdall permissions --reset

# Scaffold a new skill and sync catalog/docs
heimdall create-skill my-skill --category "Collaboration & Process" --profile minimal

# Refresh models from your active provider or proxy
heimdall sync-models

# Configure Herdr-App (clipboard fixes, layout, themes, cockpit, skills monitor)
heimdall herdr

# Toggle or theme the 2-line terminal HUD
heimdall hud
heimdall hud --on --theme night-blue
heimdall hud --off

# List all skills and their upstream repos
heimdall skills

# Inspect upstream update protocol for a skill
heimdall update-skill ponytail
heimdall update-skill all

# Remove Heimdall links from all harnesses
heimdall uninstall
```

#### Common flags

| Flag | Default | What it does | Example |
| :--- | :---: | :--- | :--- |
| `--profile <name>` | `full` | Pick `full`, `minimal`, `security`, or `design`. | `heimdall --profile minimal` |
| `--agents <targets>` | `all` | Limit to specific tools (`claude`, `gemini`, `codex`, `hermes`, `openclaw`, `vscode`, `desktop`, `all`). | `heimdall --agents claude,vscode` |
| `herdr` / `--herdr` | `false` | Configure OS clipboard shortcuts and install the `heimdall` Herdr-App layout and themes. | `heimdall herdr` |
| `--theme <name>` | `night-blue` | HUD theme: `night-blue`, `heimdall`, `claude-warm`, or `titanium`. | `heimdall hud --theme claude-warm` |
| `--no-hud` | `false` | Skip HUD setup during install or sync. | `heimdall --no-hud` |
| `--link` | `true` | Link via NTFS junctions (Windows) or symlinks (macOS/Linux). | `heimdall --link` |
| `--clean` | `false` | Remove stale skills in the target folder before linking. | `heimdall --clean` |
| `--dry-run` | `false` | Print planned actions without writing files. | `heimdall --dry-run` |
| `-y`, `--yes` | `false` | Skip interactive prompts. | `heimdall --yes` |

---

### 2. Slash commands and orchestration

* **Claude Code CLI**: `/orchestrator <task>` (or `/orchestrate`), `/plan <feature>`, `/grill-me`, `/council <proposal>`.
* **Google Antigravity**: mention `@orchestrator` or use `/plan` and `/grill-me`.
* **Codex CLI and Hermes**: `AGENTS.md` applies the same planning and review rules automatically.

```mermaid
flowchart TD
    A["User Request"] --> B["1. Grilling (/grill-me)"]
    B -->|Scope & questions| C["User Alignment"]
    C --> D["2. Plan (/plan)"]
    D --> E["3. Subagent Dispatch"]
    E --> F["tester (TDD)"]
    E --> G["designer (UI)"]
    E --> H["code-sentinel (minimal diff)"]
    F & G & H --> I["4. Verification & Review"]
    I --> J["Playwright E2E"]
    I --> K["Blind Goldfish Review"]
    J & K --> L["Done"]
```

### 3. Backlog and plan lifecycle (Playbook 08)

- **Bugfixes**: reproduce with a failing test, apply the smallest fix, run the full suite and Playwright (if UI), done.
- **New features**: capture in [`docs/backlog.md`](docs/backlog.md) first, review impact and dependencies, then plan and build.
- **Plan files**: write active plans to `docs/designs/YYYY-MM-DD <plan-name>.md`, and move verified plans to `docs/designs/old/`.

[Back to top](#table-of-contents)

---

<a id="6-full-list-of-skills--agents"></a>
## 6. Agents and skills list

<a id="10-predefined-agent-personas"></a>
### 10 Predefined Agent Personas

Templates in `agents/*.md` use `model: inherit` for portability. `heimdall sync` projects routed models from `config/agents.json` into `~/.claude/agents/*.md` and `~/.codex/config.toml`.

| Persona | Tier | Role | Bound skills |
| :--- | :--- | :--- | :--- |
| **`orchestrator`** | `deep_reasoning` | Planning, requirements grilling, task breakdown, PRs, triage, and subagent coordination. | `grill-me`, `brainstorming`, `writing-plans`, `to-spec`, `to-tickets`, `wayfinder`, `domain-modeling`, `handoff`, `pstack-discipline`, `subagent-driven-development`, `dispatching-parallel-agents`, `using-git-worktrees`, `writing-skills`, `executing-plans`, `herdr`, `upstream-skill-sync`, `pr`, `triage`, `prototype`, `to-questionnaire` |
| **`frontend-designer`** | `high_polish_vision` | Web UI, typography, design tokens, and quick UI prototypes. | `taste-skill`, `brandkit`, `minimalist-skill`, `brutalist-skill`, `soft-skill`, `antislop-ui`, `antislop-human`, `stitch-skill`, `image-to-code-skill`, `imagegen-frontend-web`, `redesign-skill`, `modern-web-guidance`, `prototype` |
| **`mobile-designer`** | `responsive_flex_safety` | Mobile viewports (320px to 430px), 48px touch targets, and overflow-safe flex layouts. | `antislop-layoutmobile`, `antislop-human`, `antislop-ui`, `imagegen-frontend-mobile`, `taste-skill` |
| **`tester`** | `fast_verification` | Strict TDD and Playwright browser checks. Rejects shallow verification. | `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `executing-plans` |
| **`security-auditor`** | `deep_assurance_audit` | Differential HTTP auth probing, OWASP checks, AgentShield config scans, and insecure-default audits. | `strix-security`, `security-audit-sweep`, `owasp-security`, `cloudflare-security-audit`, `agentshield`, `agent-security-hardening`, `trailofbits-audit-context`, `trailofbits-insecure-defaults`, `trailofbits-triage-brocards` |
| **`database-architect`** | `schema_migration_safety` | Non-destructive migrations, indexing, `EXPLAIN ANALYZE`, and connection pooling. | `postgres-best-practices`, `systematic-debugging`, `karpathy-guidelines` |
| **`code-sentinel`** | `surgical_restraint` | Minimal edits, dead-code removal, deep-module boundaries, and anti-slop cleanup. | `communication-doctrine`, `karpathy-guidelines`, `clean-code`, `codebase-design`, `ponytail`, `antislop`, `antislop-code`, `antislop-copywriting`, `antislop-human`, `finishing-a-development-branch`, `setup-ts-deep-modules` |
| **`reviewer`** | `adversarial_diff_eval` | Blind diff review, silent-failure checks, Fowler smell checks, and cross-model reviews. | `communication-doctrine`, `thermo`, `codebase-design`, `requesting-code-review`, `receiving-code-review`, `claude-collaborator`, `gemini-collaborator`, `codex-collaborator`, `using-superpowers`, `diagnosing-superpowers`, `output-skill` |
| **`modernizer`** | `legacy_migration_safety` | Legacy refactoring, runtime upgrades, and Strangler Fig migrations with characterization tests. | `test-driven-development`, `verification-before-completion`, `systematic-debugging`, `improve-codebase-architecture`, `codebase-design`, `karpathy-guidelines`, `project-hygiene`, `output-skill`, `modern-web-guidance`, `upstream-skill-sync`, `setup-ts-deep-modules` |
| **`cloud-engineer`** | `infra_container_safety` | Docker, Compose, Kubernetes, Terraform, Caddy/Nginx, CI/CD, and interactive setup wizards. | `communication-doctrine`, `karpathy-guidelines`, `clean-code`, `systematic-debugging`, `project-hygiene`, `progressive-disclosure`, `wizard` |

---

<a id="skill-inventory-80-modules-across-35-toolkits"></a>
### Skill Inventory (80 Modules Across 35 Toolkits)

Heimdall organizes capabilities into **6 Core Multi-Skill Suites (51 modules)** and **29 Standalone Toolkits (29 modules)**:

#### Core Multi-Skill Suites (6 Suites / 51 Modules)

<details open>
<summary><b>1. Superpowers Engineering Suite (15 modules) (<a href="https://github.com/obra/superpowers">obra/superpowers</a>)</b></summary>

- `brainstorming`: Surfaces hidden assumptions and compares options before locking a design.
- `writing-plans`: Breaks work into small tasks with checkable completion criteria.
- `executing-plans`: Runs a plan step by step and stops when output does not match expectations.
- `subagent-driven-development`: Splits large tasks across isolated subagents with focused briefs.
- `dispatching-parallel-agents`: Runs independent subagents in parallel on separate branches.
- `test-driven-development`: Enforces failing tests before code, public-seam testing, and avoiding coupled or tautological tests.
- `systematic-debugging`: Builds a fast red-capable repro loop, ranks 3 to 5 falsifiable hypotheses, tags temporary logs, and cleans up after fixing.
- `verification-before-completion`: Requires passing tests and live checks before calling work done.
- `finishing-a-development-branch`: Checks branch state, tests, and docs before merging.
- `using-git-worktrees`: Isolates parallel branch work without dirtying the main working tree.
- `requesting-code-review`: Packages diffs (including untracked files) and splits Standards vs. Spec review axes.
- `receiving-code-review`: Evaluates review comments objectively and verifies each fix.
- `using-superpowers`: Coordinates multi-agent workflows across complex tasks.
- `diagnosing-superpowers`: Troubleshoots broken skill resolution and harness setup.
- `writing-skills`: Authors and tests skills using positive framing, leading words, and no-op pruning.

</details>

<details>
<summary><b>2. Taste Design Studio (10 modules) (<a href="https://github.com/Leonxlnx/taste-skill">Leonxlnx/taste-skill</a>)</b></summary>

- `taste-skill`: Keeps typography, spacing, and brand colors consistent across a UI.
- `brandkit`: Manages design tokens, brand assets, and theme palettes.
- `brutalist-skill`: High-contrast, grid-forward layouts with sharp borders.
- `minimalist-skill`: Clean editorial layouts focused on type and whitespace.
- `soft-skill`: Soft shadows, rounded surfaces, and subtle hover/press transitions.
- `redesign-skill`: Reworks dated interfaces without breaking existing app logic.
- `image-to-code-skill`: Translates wireframes and mockups into component code.
- `stitch-skill`: Aligns layout spacing and responsive behavior across components.
- `imagegen-frontend-web`: Generates web-sized visual assets and placeholders.
- `imagegen-frontend-mobile`: Scaffolds mobile aspect ratios and responsive image assets.

</details>

<details>
<summary><b>3. Anti-Slop Suite (6 modules) (<a href="https://github.com/miqdadbadjuber/anti-slop">miqdadbadjuber/anti-slop</a>)</b></summary>

- `antislop`: Core filter against generic AI layouts, unmotivated visual trends, and fabricated claims.
- `antislop-code`: Strips redundant comments, dead code, and speculative abstractions.
- `antislop-copywriting`: Removes em dashes, AI buzzwords, filler phrases, and unsourced claims from prose and docs.
- `antislop-ui`: Rejects default purple gradients, uniform pill radii, and unmotivated dark modes.
- `antislop-human`: Enforces WCAG contrast, keyboard navigation, visible focus states, and semantic HTML.
- `antislop-layoutmobile`: Prevents horizontal overflow, clipped text, and undersized tap targets on mobile.

</details>

<details>
<summary><b>4. Cross-Model Bridges (3 modules)</b></summary>

- `claude-collaborator`: Delegates deep architectural reviews to Claude Opus or Sonnet.
- `gemini-collaborator`: Delegates large-context repo sweeps to Google Antigravity / Gemini.
- `codex-collaborator`: Delegates adversarial diff reviews to OpenAI Codex CLI.

</details>

<details>
<summary><b>5. Trail of Bits AppSec Suite (3 modules) (<a href="https://github.com/trailofbits/skills">trailofbits/skills</a>)</b></summary>

- `trailofbits-audit-context`: Maps security assumptions, invariants, and trust dependencies.
- `trailofbits-insecure-defaults`: Flags fail-open configurations and overly permissive defaults.
- `trailofbits-triage-brocards`: Evaluates incoming vulnerability reports against 7 structured criteria.

</details>

<details>
<summary><b>6. Matt Pocock Engineering Suite (14 modules) (<a href="https://github.com/mattpocock/skills">mattpocock/skills</a>)</b></summary>

- `codebase-design`: Shared vocabulary for deep modules, interfaces, seams, adapters, leverage, and locality.
- `domain-modeling`: Active domain modeling, `GLOSSARY.md` upkeep, and Architecture Decision Records (ADRs).
- `improve-codebase-architecture`: Finds shallow modules to deepen and writes visual HTML reports.
- `to-spec`: Turns conversation context into a formal spec with user stories, seams, and testing decisions.
- `to-tickets`: Splits a spec into dependency-ordered vertical tracer-bullet tickets.
- `wayfinder`: Charts multi-session work as decision maps separating settled choices from open fog.
- `grill-me`: Round-by-round Design Tree Frontier interview with autonomous fact-finding before coding.
- `handoff`: Writes timestamped, pointer-first temp handoff docs with Suggested Skills for the next agent.
- `pr`: Writes visual PR bodies with diagrams or diff sketches, before/after evidence, and merge-danger notes.
- `triage`: Runs a state machine on GitHub issues and external PRs, verifying repros and writing agent briefs.
- `wizard`: Generates interactive bash scripts for manual setup steps (API keys, dashboards, CI secrets, cutovers).
- `prototype`: Builds quick throwaway logic or UI spikes to test an idea before writing production code.
- `to-questionnaire`: Turns open questions for a client or teammate into an async Markdown questionnaire.
- `setup-ts-deep-modules`: Wires `dependency-cruiser` into TypeScript repos to enforce entry-point boundaries and block cycles.

</details>

#### Standalone Toolkits (29 Curated Toolkits / 29 Modules)

<details open>
<summary><b>Browse Standalone Toolkits</b></summary>

- **`thermo`**: Maintainability review focused on removing unnecessary layers, flattening nested conditionals, and checking module health.
- **`pstack-discipline`**: Four engineering rules: prove it works, fix root causes, test behavior instead of internals, and subtract before adding.
- **`communication-doctrine`**: BLUF headers and Simplified Technical English (short imperative steps, zero vague qualifiers).
- **`threat-modeling`**: STRIDE threat modeling, trust-boundary mapping, and mitigation checks for APIs and infra.
- **`mcp-engineering`**: JSON-RPC 2.0 compliance, schema validation, and stdio/SSE transport rules for building MCP servers.
- **`herdr`**: Controls Herdr panes, tabs, workspaces, and persistent peer agents (`herdr` CLI and `herdr-app`).
- **`clean-code` (`ub-mode`)**: Uncle Bob Clean Code discipline with TDD cycles and complexity limits.
- **`ponytail`**: Pragmatic decision ladder: check YAGNI, existing codebase helpers, standard library, and native platform features before adding dependencies.
- **`karpathy-guidelines`**: Write minimal code, avoid speculative options, state assumptions, and leave unrelated code alone.
- **`caveman`**: Cuts conversational filler while keeping code, commands, and diffs intact.
- **`strix-security`**: Runs differential HTTP requests across anonymous, regular-user, and admin identities to catch auth leaks.
- **`security-audit-sweep`**: 4-phase audit covering route guards, IAM least-privilege, dependencies, and secret leaks.
- **`owasp-security`**: Checks code against OWASP Top 10:2025, ASVS 5.0, LLM Top 10, and agentic risks.
- **`cloudflare-security-audit`**: Audits Cloudflare edge rules, WAF policies, and CORS boundaries.
- **`agentshield`**: Local scanner for agent configs, hooks, permissions, MCP servers, and `SKILL.md` files (secrets, tool poisoning, taint flows, persistence).
- **`agent-security-hardening`**: Hardens trust boundaries (`source -> parser -> validator -> side effect`) in custom agent runtimes and MCP gateways.
- **`skill-stocktake`**: Deterministic audit of frontmatter, duplicate names, catalog drift, trigger collisions, and `AGENTS.md` duplication via `heimdall stocktake`.
- **`postgres-best-practices`**: Supabase PostgreSQL guidelines for schemas, indexing, connection pooling, and RLS policies.
- **`progressive-disclosure`**: Loads skill instructions on demand instead of dumping everything into the system prompt, and keeps subagent spawns minimal.
- **`project-hygiene`**: Finds dead code, unused exports, circular dependencies, and stale build caches.
- **`output-skill`**: Keeps code and file outputs complete without `...` placeholders or truncation.
- **`ruminate`**: Mines Claude and Gemini session transcripts plus hook telemetry for recurring corrections, project-scoped instincts, and unwired guardrails.
- **`modern-web-guidance`**: Google Chrome's skill pack for Baseline web APIs, Core Web Vitals, and frontend modernization.
- **`mcp-cleanup`**: Kills orphaned MCP server processes left behind by crashed sessions.
- **`mcp-sync`**: Resolves `config/mcp.template.json` to local paths and syncs across installed harnesses.
- **`upstream-skill-sync`**: Audits upstream skill repos in `config/skills.json` and classifies updates (Safe 1:1, Selective Merge, or Reject).
- **`onboard`**: Interviews you once per repo to record stack, test/build commands, and deploy targets in `.heimdall/workspace.md`.
- **`scaffold-docs`**: Generates a 14-document project baseline plus root `AGENTS.md` and `CLAUDE.md` from `/onboard`.
- **`council`**: Runs 3 specialized Heimdall personas in parallel on a proposal or PR and summarizes agreements vs. conflicts.

</details>

[Back to top](#table-of-contents)

---

<a id="7-additional-companion-tools"></a>
## 7. Companion tools

* **[Herdr (`herdr.dev`)](https://herdr.dev/)**: Rust workspace manager and multiplexer that keeps agent sessions alive across disconnects and tracks status (`working`, `blocked`, `idle`). Available as `herdr` CLI (`herdr-core` / `hc`) and `herdr-app` desktop IDE.
* **[OpenDesign (`open-design.ai`)](https://open-design.ai/)**: Local visual design canvas using Claude Code, Codex, or Gemini as adapters.
* **[Moshi (`getmoshi.app`)](https://getmoshi.app/)**: Mobile client (iOS/Android) that sends push notifications when an agent pauses at a planning gate.
* **[Graphify (`github.com/Graphify-Labs/graphify`)](https://github.com/Graphify-Labs/graphify)**: Local Tree-sitter code knowledge graph builder (40+ languages, zero LLM API calls) that exports to Obsidian.
* **[Obsidian (`obsidian.md`)](https://obsidian.md/)**: Local Markdown vault that holds Graphify dependency maps and persistent project notes.
* **Heimdall HUD ([`tools/heimdall-hud.mjs`](tools/heimdall-hud.mjs))**: 2-line terminal status bar for Claude Code and Google Antigravity (`agy`) showing model, context bar, git status, tokens, cost, and duration across 4 themes (`night-blue`, `heimdall`, `claude-warm`, `titanium`). On Codex CLI, `heimdall hud` configures native `[tui] status_line` items in `~/.codex/config.toml`.

[Back to top](#table-of-contents)

---

<a id="license"></a>
## License

MIT © [Bernardo Paldes](https://github.com/bepaldes)

[Back to top](#table-of-contents)
