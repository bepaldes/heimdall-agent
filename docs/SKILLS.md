# Heimdall Canonical Skills & Suites Directory

This directory serves the reference manual for Heimdall's **35 Primary Toolkits & Suites (80 modular capabilities)**.

> **Architecture & Execution**: Each skill module is an isolated directory containing a YAML-frontmattered `SKILL.md`. AI agent harnesses (Google Antigravity, Claude Code, OpenAI Codex CLI) parse frontmatter on startup and dynamically activate instructions via progressive disclosure.

## Upstream Provenance & Update Governance Directive

> *"Update the selected skill or plugin through its supported mechanism. Review changed instructions/references and repeat a bounded review after material updates. Record source revision, reviewed range, actual tests and remaining validation in the private report."*

To inspect provenance or verify updates via the CLI:
```powershell
heimdall update-skill <name>
# or inspect all skills
heimdall update-skill all
```

<a id="toc"></a>
## Primary Suites & Toolkits Index

### Core Multi-Skill Suites
- [📦 Superpowers Software Engineering Suite (15 modules)](#superpowers)
- [📦 Taste Design & Aesthetic Studio (10 modules)](#taste-studio)
- [📦 Anti-Slop Quality & Token Efficiency Suite (6 modules)](#antislop)
- [📦 Tri-Directional Cross-Model Bridges (3 modules)](#cross-model-bridges)
- [📦 Trail of Bits High-Assurance AppSec Suite (3 modules)](#trailofbits-appsec)
- [📦 Matt Pocock Real Engineering Suite (14 modules)](#mattpocock-suite)

### Standalone Power Toolkits
- [⚡ Ponytail Code Restraint](#ponytail)
- [⚡ Karpathy Simplicity Guidelines](#karpathy-guidelines)
- [⚡ Strix Differential Security Probing](#strix-security)
- [⚡ Security Audit Sweep Sentinel](#security-audit-sweep)
- [⚡ OWASP Top 10 Web Defense](#owasp-security)
- [⚡ Cloudflare Edge & WAF Security](#cloudflare-security-audit)
- [⚡ AgentShield AI Agent Security Scanner](#agentshield)
- [⚡ Agent Runtime Security Hardening](#agent-security-hardening)
- [⚡ Heimdall Skill Stocktake Auditor](#skill-stocktake)
- [⚡ Supabase Postgres Best Practices](#postgres-best-practices)
- [⚡ Progressive Disclosure & Skill Architecture](#progressive-disclosure)
- [⚡ Project & Workspace Hygiene Sentinel](#project-hygiene)
- [⚡ Structured Analysis & Output Formatting](#output-skill)
- [⚡ Caveman Chat Token Brevity Protocol](#caveman)
- [⚡ Clean Code & ub-mode Quality Sentinel](#clean-code)
- [⚡ Communication Doctrine (BLUF & STE)](#communication-doctrine)
- [⚡ STRIDE Threat Modeling & Attack Surface Sentinel](#threat-modeling)
- [⚡ MCP Server & Tool Engineering Standards](#mcp-engineering)
- [⚡ Herdr Coding Agent Multiplexer & Orchestrator](#herdr)
- [⚡ Thermo Architectural & Maintainability Audit](#thermo)
- [⚡ PStack Engineering Discipline](#pstack-discipline)
- [⚡ Google Chrome Modern Web Guidance](#modern-web-guidance)
- [⚡ MCP Orphan Process Cleanup](#mcp-cleanup)
- [⚡ MCP Template Resolver & Sync](#mcp-sync)
- [⚡ Upstream Skill Sync & Triage](#upstream-skill-sync)
- [⚡ Workspace Onboarding Interview](#onboard)
- [⚡ Project Docs Scaffold Generator](#scaffold-docs)

- [⚡ The Council Multi-Persona Debate](#council)

---

## Core Multi-Skill Suites

<a id="superpowers"></a>
### 📦 Superpowers Software Engineering Suite (15 modules)

- **Upstream Source**: [https://github.com/obra/superpowers](https://github.com/obra/superpowers)
- **Suite Type**: Multi-Skill Suite

#### Included Modules:

* **`brainstorming`**: "You MUST use this before any creative work - creating features, building components, adding functionality, or modifying behavior. Explores user intent, requirements and design before implementation." ([Contract File](../skills/brainstorming/SKILL.md))
* **`writing-plans`**: Use when you have a spec or requirements for a multi-step task, before touching code ([Contract File](../skills/writing-plans/SKILL.md))
* **`executing-plans`**: Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available ([Contract File](../skills/executing-plans/SKILL.md))
* **`subagent-driven-development`**: Use when executing implementation plans with independent tasks in the current session ([Contract File](../skills/subagent-driven-development/SKILL.md))
* **`dispatching-parallel-agents`**: Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies ([Contract File](../skills/dispatching-parallel-agents/SKILL.md))
* **`test-driven-development`**: Use when implementing any feature or bugfix, before writing implementation code ([Contract File](../skills/test-driven-development/SKILL.md))
* **`systematic-debugging`**: Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes ([Contract File](../skills/systematic-debugging/SKILL.md))
* **`verification-before-completion`**: Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always ([Contract File](../skills/verification-before-completion/SKILL.md))
* **`finishing-a-development-branch`**: Use when implementation is complete, all tests pass, and you need to decide how to integrate the work ([Contract File](../skills/finishing-a-development-branch/SKILL.md))
* **`using-git-worktrees`**: Use when starting feature work that needs isolation from current workspace or before executing implementation plans - verifies or creates an isolated workspace via native tools or git worktree fallback ([Contract File](../skills/using-git-worktrees/SKILL.md))
* **`requesting-code-review`**: Use when completing tasks, implementing major features, or before merging to verify work meets requirements ([Contract File](../skills/requesting-code-review/SKILL.md))
* **`receiving-code-review`**: Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation ([Contract File](../skills/receiving-code-review/SKILL.md))
* **`using-superpowers`**: Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions ([Contract File](../skills/using-superpowers/SKILL.md))
* **`diagnosing-superpowers`**: Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a skill that didn't fire, "it took too long", "why is it so expensive", "what is it doing" — or wants to build a bug report for the superpowers maintainers, for the current session or a past one identified by id or path, on any harness. ([Contract File](../skills/diagnosing-superpowers/SKILL.md))
* **`writing-skills`**: Use when creating new skills, editing existing skills, or verifying skills work before deployment ([Contract File](../skills/writing-skills/SKILL.md))

[↑ Back to top](#toc)

---

<a id="taste-studio"></a>
### 📦 Taste Design & Aesthetic Studio (10 modules)

- **Upstream Source**: [https://github.com/Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)
- **Suite Type**: Multi-Skill Suite

#### Included Modules:

* **`taste-skill`**: Frontend craft, anti-slop, and high-taste design skill for UI adjustments, interactive interfaces, new features, components, redesigns, landing pages, and web apps. The agent infers the right design direction, eliminates generic AI defaults, enforces design tokens and design systems, and ships polished, intentional interfaces. ([Contract File](../skills/taste-skill/SKILL.md))
* **`brandkit`**: Premium brand-kit image generation skill for creating high-end brand-guidelines boards, logo systems, identity decks, and visual-world presentations. Trained for minimalist, cinematic, editorial, dark-tech, luxury, cultural, security, gaming, developer-tool, and consumer-app brand systems. Optimized for intentional logo concepting, refined composition, sparse typography, strong symbolic meaning, premium mockups, art-directed imagery, and flexible grid layouts. ([Contract File](../skills/brandkit/SKILL.md))
* **`minimalist-skill`**: Clean editorial-style interfaces. Warm monochrome palette, typographic contrast, flat bento grids, muted pastels. No gradients, no heavy shadows. ([Contract File](../skills/minimalist-skill/SKILL.md))
* **`brutalist-skill`**: Raw mechanical interfaces fusing Swiss typographic print with military terminal aesthetics. Rigid grids, extreme type scale contrast, utilitarian color, analog degradation effects. For data-heavy dashboards, portfolios, or editorial sites that need to feel like declassified blueprints. ([Contract File](../skills/brutalist-skill/SKILL.md))
* **`soft-skill`**: Teaches the AI to design like a high-end agency. Defines the exact fonts, spacing, shadows, card structures, and animations that make a website feel expensive. Blocks all the common defaults that make AI designs look cheap or generic. ([Contract File](../skills/soft-skill/SKILL.md))
* **`redesign-skill`**: Upgrades existing websites and apps to premium quality. Audits current design, identifies generic AI patterns, and applies high-end design standards without breaking functionality. Works with any CSS framework or vanilla CSS. ([Contract File](../skills/redesign-skill/SKILL.md))
* **`image-to-code-skill`**: Elite website image-to-code skill for Codex. For visually important web tasks, it must first generate the design image(s) itself, deeply analyze them, then implement the website to match them as closely as possible. In Codex, it must prefer large, readable, section-specific images instead of tiny compressed boards, generate fresh standalone images for sections or detail views instead of cropping old ones, avoid lazy under-generation, avoid cards-inside-cards-inside-cards UI, and keep the hero clean, spacious, readable, and visible on a small laptop. ([Contract File](../skills/image-to-code-skill/SKILL.md))
* **`stitch-skill`**: Semantic Design System Skill for Google Stitch. Generates agent-friendly DESIGN.md files that enforce premium, anti-generic UI standards — strict typography, calibrated color, asymmetric layouts, perpetual micro-motion, and hardware-accelerated performance. ([Contract File](../skills/stitch-skill/SKILL.md))
* **`imagegen-frontend-web`**: Elite frontend image-direction skill for generating premium, conversion-aware website design references. CRITICAL OUTPUT RULE — generate ONE separate horizontal image FOR EVERY section. A landing page with 8 sections produces 8 images. Never compress multiple sections into one image. Enforces composition variety (not always left-text / right-image), background-image freedom, varied CTAs, varied hero scales (giant / mid / mini minimalist), narrative concept spine, second-read moments, and a single consistent palette across all images. Optimized for landing pages, marketing sites, and product comps that developers or coding models can accurately recreate. ([Contract File](../skills/imagegen-frontend-web/SKILL.md))
* **`imagegen-frontend-mobile`**: Elite mobile app image-generation skill for creating premium, app-native screen concepts and flows. Designed for iOS, Android, and cross-platform mobile products. Prioritizes clean hierarchy, comfortably readable text, strong multi-screen consistency, controlled color palettes, non-generic creative direction, textured surfaces, image-led composition, tasteful custom iconography, and clean phone mockup framing. By default, screens should be shown inside a subtle premium iPhone or similar phone mockup with a visible frame, while the main focus stays on the app content itself. This skill generates images only. It does not write code. ([Contract File](../skills/imagegen-frontend-mobile/SKILL.md))

[↑ Back to top](#toc)

---

<a id="antislop"></a>
### 📦 Anti-Slop Quality & Token Efficiency Suite (6 modules)

- **Upstream Source**: [https://github.com/obra/antislop](https://github.com/obra/antislop)
- **Suite Type**: Multi-Skill Suite

#### Included Modules:

* **`antislop`**: "Anti Slop: Rules for AI Coding Agents. The core filter. Load always to stop generic AI slop." ([Contract File](../skills/antislop/SKILL.md))
* **`antislop-code`**: "Code comment hygiene for AI coding agents: remove generic AI-slop comments, keep the valuable ones, never touch the code." ([Contract File](../skills/antislop-code/SKILL.md))
* **`antislop-copywriting`**: "Copy and text skill for antislop. Use when writing or editing prose: headlines, tone, CTAs, and anti-AI-writing patterns. Load with the core." ([Contract File](../skills/antislop-copywriting/SKILL.md))
* **`antislop-ui`**: "UI and visual skill for antislop. Use when building or editing any interface: color, layout, components, motion. Load with the core." ([Contract File](../skills/antislop-ui/SKILL.md))
* **`antislop-human`**: "Human and accessibility skill for antislop. Contrast, keyboard, focus, and states for real people. Includes the contrast checker." ([Contract File](../skills/antislop-human/SKILL.md))
* **`antislop-layoutmobile`**: "Mobile layout skill for antislop. Use for layouts that reflow across screen sizes, phone to desktop: grids, overflow, tap targets. Load with the core." ([Contract File](../skills/antislop-layoutmobile/SKILL.md))

[↑ Back to top](#toc)

---

<a id="cross-model-bridges"></a>
### 📦 Tri-Directional Cross-Model Bridges (3 modules)

- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Suite Type**: Multi-Skill Suite

#### Included Modules:

* **`claude-collaborator`**: Coordinate with Claude Code CLI (claude.exe) to cross-validate changes, request second-opinion reviews on git diffs, or validate test runs. ([Contract File](../skills/claude-collaborator/SKILL.md))
* **`gemini-collaborator`**: Coordinate with Google Antigravity / Gemini CLI (agy.exe) to cross-validate changes, request second opinions on architecture/diffs, or execute adversarial code reviews. ([Contract File](../skills/gemini-collaborator/SKILL.md))
* **`codex-collaborator`**: Coordinate with OpenAI Codex CLI (codex.exe) to cross-validate changes, request second-opinion reviews on git diffs, or validate test runs. ([Contract File](../skills/codex-collaborator/SKILL.md))

[↑ Back to top](#toc)

---

<a id="trailofbits-appsec"></a>
### 📦 Trail of Bits High-Assurance AppSec Suite (3 modules)

- **Upstream Source**: [https://github.com/trailofbits/skills](https://github.com/trailofbits/skills)
- **Suite Type**: Multi-Skill Suite

#### Included Modules:

* **`trailofbits-audit-context`**: Understand a codebase before looking for bugs in it - what each function assumes, what it guarantees, and what it depends on elsewhere. Use when starting an audit, threat model, or architecture review on unfamiliar code, and before any vulnerability-hunting pass. ([Contract File](../skills/trailofbits-audit-context/SKILL.md))
* **`trailofbits-insecure-defaults`**: Audits codebases for insecure defaults, fail-open patterns, fallback credentials, permissive access control, debug endpoints, and weak cryptography using Trail of Bits vulnerability patterns. Use when reviewing configuration, authentication, encryption, authorization bypasses, or security controls. ([Contract File](../skills/trailofbits-insecure-defaults/SKILL.md))
* **`trailofbits-triage-brocards`**: Systematically evaluates incoming vulnerability reports against 7 principled brocards to accept, dismiss, or request clarification before committing engineering resources. ([Contract File](../skills/trailofbits-triage-brocards/SKILL.md))

[↑ Back to top](#toc)

---

## Standalone Power Toolkits

<a id="mattpocock-suite"></a>
### 📦 Matt Pocock Real Engineering Suite (14 modules)

- **Upstream Source**: [https://github.com/mattpocock/skills](https://github.com/mattpocock/skills)
- **Suite Type**: Multi-Skill Suite

#### Included Modules:

* **`codebase-design`**: Design deep modules (small interfaces hiding large implementations), apply the deletion test, and enforce legitimate seams based on John Ousterhout's *Philosophy of Software Design*. ([Contract File](../skills/codebase-design/SKILL.md))
* **`domain-modeling`**: Extract ubiquitous language, domain models, and record Architecture Decision Records (ADRs) to eliminate terminology drift and document architectural choices. ([Contract File](../skills/domain-modeling/SKILL.md))
* **`improve-codebase-architecture`**: Audit codebase structure, detect circular dependencies, evaluate module coupling, and generate dependency matrix reports. ([Contract File](../skills/improve-codebase-architecture/SKILL.md))
* **`to-spec`**: Formalize requirements and interview outcomes into precise specifications with invariants, error matrices, and user journeys. ([Contract File](../skills/to-spec/SKILL.md))
* **`to-tickets`**: Decompose formal specifications into atomic, dependency-ordered task tickets formatted for subagent task queues. ([Contract File](../skills/to-tickets/SKILL.md))
* **`wayfinder`**: Map problem frontiers across large codebases, separating settled decisions from active frontier tickets and unexplored fog. ([Contract File](../skills/wayfinder/SKILL.md))
* **`grill-me`**: Relentless interview protocol using the Design Tree Frontier, autonomous fact-finding, and Yes-to-Approve recommendation format before implementation begins. ([Contract File](../skills/grill-me/SKILL.md))
* **`handoff`**: Compact session context into pointer-first handoff documents saved to $env:TEMP with mandatory Suggested Skills contracts to eliminate context drift and skill blindness. ([Contract File](../skills/handoff/SKILL.md))
* **`pr`**: Write visual, high-signal Pull Request bodies with diagram/diff summaries, before-and-after evidence, and one-way/two-way merge danger assessments. ([Contract File](../skills/pr/SKILL.md))
* **`triage`**: Move GitHub issues and external PRs through a triage state machine, verify reproductions, check redundancy, and author durable agent-ready briefs. ([Contract File](../skills/triage/SKILL.md))
* **`wizard`**: Generate interactive stage-by-stage bash wizards for manual human-only setup steps (API keys, dashboards, CI secrets, cutovers). ([Contract File](../skills/wizard/SKILL.md))
* **`prototype`**: Build fast throwaway logic or UI prototypes to validate a state model or interface before committing to production code. ([Contract File](../skills/prototype/SKILL.md))
* **`to-questionnaire`**: Turn an open decision you cannot answer alone into a structured async Markdown discovery questionnaire for stakeholders. ([Contract File](../skills/to-questionnaire/SKILL.md))
* **`setup-ts-deep-modules`**: Wire `dependency-cruiser` into TypeScript repos so packages enforce deep-module entry points, hide internals in subfolders, and block cycles. ([Contract File](../skills/setup-ts-deep-modules/SKILL.md))

[↑ Back to top](#toc)

---

<a id="ponytail"></a>
### ⚡ Ponytail Code Restraint

- **Module Name**: `ponytail`
- **Description**: Forces AI coding agents to think like a pragmatic, lazy senior developer. Enforces the Decision Ladder: YAGNI checks, codebase reuse, standard library first, native platform features, and zero premature abstractions while strictly preserving security and error handling.
- **Upstream Source**: [https://github.com/DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)
- **Contract File**: [`skills/ponytail/SKILL.md`](../skills/ponytail/SKILL.md)

[↑ Back to top](#toc)

---

<a id="karpathy-guidelines"></a>
### ⚡ Karpathy Simplicity Guidelines

- **Module Name**: `karpathy-guidelines`
- **Description**: Behavioral guidelines to reduce common LLM coding mistakes. Use when writing, reviewing, or refactoring code to avoid overcomplication, make surgical changes, surface assumptions, and define verifiable success criteria.
- **Upstream Source**: [https://github.com/karpathy/guidelines](https://github.com/karpathy/guidelines)
- **Contract File**: [`skills/karpathy-guidelines/SKILL.md`](../skills/karpathy-guidelines/SKILL.md)

[↑ Back to top](#toc)

---

<a id="strix-security"></a>
### ⚡ Strix Differential Security Probing

- **Module Name**: `strix-security`
- **Description**: Autonomous AI penetration testing and dynamic HTTP differential probing methodology (based on usestrix/strix). Never trust code comments alone; verify every mounted route, static asset prefix, reverse-proxy rule, and Host-header boundary with concrete Proof-of-Concept (PoC) HTTP probes across Anonymous, Unprivileged, Cross-Tenant/Venue, and Authorized principals.
- **Upstream Source**: [https://github.com/strix-security/strix](https://github.com/strix-security/strix)
- **Contract File**: [`skills/strix-security/SKILL.md`](../skills/strix-security/SKILL.md)

[↑ Back to top](#toc)

---

<a id="security-audit-sweep"></a>
### ⚡ Security Audit Sweep Sentinel

- **Module Name**: `security-audit-sweep`
- **Description**: Generic security audit sweep for web applications, APIs, and microservices: performs dynamic differential HTTP probing, validates IAM role entitlements, scans dependency vulnerabilities, and checks for secret leakage.
- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Contract File**: [`skills/security-audit-sweep/SKILL.md`](../skills/security-audit-sweep/SKILL.md)

[↑ Back to top](#toc)

---

<a id="owasp-security"></a>
### ⚡ OWASP Top 10 Web Defense

- **Module Name**: `owasp-security`
- **Description**: Reviews code for security vulnerabilities and guides secure implementation using OWASP Top 10:2025, ASVS 5.0, the OWASP Top 10 for LLM Applications (2026), and the OWASP Top 10 for Agentic Applications (2026). Use when reviewing code or a diff for security issues, implementing authentication, authorization, sessions, or cryptography, handling untrusted input, files, or URLs, hardening config, dependencies, or CI, or building LLM and AI agent features.
- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Contract File**: [`skills/owasp-security/SKILL.md`](../skills/owasp-security/SKILL.md)

[↑ Back to top](#toc)

---

<a id="cloudflare-security-audit"></a>
### ⚡ Cloudflare Edge & WAF Security

- **Module Name**: `cloudflare-security-audit`
- **Description**: Security guidance and vulnerability review for codebases, APIs, services, CLI tools, libraries, and daemons. Use for security questions, focused reviews, vulnerability research, security audits, or pen tests. Run the complete workflow only for explicit codebase audit or pen-test requests, full/comprehensive/end-to-end reviews, or requested report artifacts.
- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Contract File**: [`skills/cloudflare-security-audit/SKILL.md`](../skills/cloudflare-security-audit/SKILL.md)

[↑ Back to top](#toc)

---

<a id="agentshield"></a>
### ⚡ AgentShield AI Agent Security Scanner

- **Module Name**: `agentshield`
- **Description**: Scans AI agent configurations, hooks, permissions, MCP servers, and SKILL.md supply chains for hardcoded secrets, hook injection, MCP tool poisoning, static taint flows, and persistence malware using AgentShield CLI.
- **Upstream Source**: [https://github.com/affaan-m/agentshield](https://github.com/affaan-m/agentshield)
- **Contract File**: [`skills/agentshield/SKILL.md`](../skills/agentshield/SKILL.md)

[↑ Back to top](#toc)

---

<a id="agent-security-hardening"></a>
### ⚡ Agent Runtime Security Hardening

- **Module Name**: `agent-security-hardening`
- **Description**: Hardens trust boundaries in custom AI agent runtimes, tool gateways, MCP servers, and memory services where untrusted data becomes filesystem, network, memory, or tool side effects.
- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Contract File**: [`skills/agent-security-hardening/SKILL.md`](../skills/agent-security-hardening/SKILL.md)

[↑ Back to top](#toc)

---

<a id="skill-stocktake"></a>
### ⚡ Heimdall Skill Stocktake Auditor

- **Module Name**: `skill-stocktake`
- **Description**: Audits installed Heimdall skills for frontmatter compliance, duplicate names, trigger-phrase collisions, AGENTS.md duplication, and config/skills.json catalog drift using deterministic CLI checks.
- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Contract File**: [`skills/skill-stocktake/SKILL.md`](../skills/skill-stocktake/SKILL.md)

[↑ Back to top](#toc)

---

<a id="postgres-best-practices"></a>
### ⚡ Supabase Postgres Best Practices

- **Module Name**: `postgres-best-practices`
- **Description**: "Postgres best practices maintained by Supabase, for Postgres running anywhere. Load this skill BEFORE writing or changing anything that lives in a Postgres database: creating or altering tables and columns (including choosing column types), schema design, migrations and declarative schema files, RLS policies and the tests that verify them, indexes, triggers, database functions, queues and scheduled jobs (pg_cron, pgmq), vector/semantic search (pgvector), and restoring dumps (pg_restore) or importing data. Also load it when diagnosing slow queries, high CPU, timeouts, EXPLAIN plans, connection exhaustion, locking, bloat, or rows visible to the wrong user or tenant. This is not just a performance guide — schema, migration, security, and SQL authoring tasks need these rules too, even for a one-column change or a single query."
- **Upstream Source**: [https://github.com/supabase/postgres-best-practices](https://github.com/supabase/postgres-best-practices)
- **Contract File**: [`skills/postgres-best-practices/SKILL.md`](../skills/postgres-best-practices/SKILL.md)

[↑ Back to top](#toc)

---

<a id="progressive-disclosure"></a>
### ⚡ Progressive Disclosure & Skill Architecture

- **Module Name**: `progressive-disclosure`
- **Description**: Structuring modular agent skills and toolsets with progressive disclosure to eliminate prompt bloat and avoid multi-agent sprawl.
- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Contract File**: [`skills/progressive-disclosure/SKILL.md`](../skills/progressive-disclosure/SKILL.md)

[↑ Back to top](#toc)

---

<a id="project-hygiene"></a>
### ⚡ Project & Workspace Hygiene Sentinel

- **Module Name**: `project-hygiene`
- **Description**: Audit and enforce codebase hygiene across any project: eliminate dead code, purge unused dependencies and exports, enforce architectural module boundaries, clear stale build caches, and verify type safety.
- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Contract File**: [`skills/project-hygiene/SKILL.md`](../skills/project-hygiene/SKILL.md)

[↑ Back to top](#toc)

---

<a id="output-skill"></a>
### ⚡ Structured Analysis & Output Formatting

- **Module Name**: `output-skill`
- **Description**: Overrides default LLM truncation behavior. Enforces complete code generation, bans placeholder patterns, and handles token-limit splits cleanly. Apply to any task requiring exhaustive, unabridged output.
- **Upstream Source**: [https://github.com/bepaldes/heimdall-agent](https://github.com/bepaldes/heimdall-agent)
- **Contract File**: [`skills/output-skill/SKILL.md`](../skills/output-skill/SKILL.md)

[↑ Back to top](#toc)

---

<a id="caveman"></a>
### ⚡ Caveman Chat Token Brevity Protocol

- **Module Name**: `caveman`
- **Description**: Slashes chat token consumption by dropping conversational filler, pleasantries, and polite ceremony.
- **Upstream Source**: [https://github.com/JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)
- **Contract File**: [`skills/caveman/SKILL.md`](../skills/caveman/SKILL.md)

[↑ Back to top](#toc)

---

<a id="clean-code"></a>
### ⚡ Clean Code & ub-mode Quality Sentinel

- **Module Name**: `clean-code`
- **Aliases**: `/clean-code`, `/ub-mode`
- **Description**: Enforces Uncle Bob's Clean Code discipline, TDD cycles, laziness protocol, and mathematical quality gates (CRAP < 10, DRY similarity < 0.8, mutant-killing test design).
- **Upstream Source**: [https://github.com/unclebob/ub-mode](https://github.com/unclebob/ub-mode)
- **Contract File**: [`skills/clean-code/SKILL.md`](../skills/clean-code/SKILL.md)

[↑ Back to top](#toc)

---

<a id="communication-doctrine"></a>
### ⚡ Communication Doctrine (BLUF & Simplified Technical English)

- **Module Name**: `communication-doctrine`
- **Description**: Enforces zero-latency Bottom Line Up Front (BLUF) headers on subagent handoffs, code reviews, and plans, alongside Simplified Technical English (STE) imperative syntax that eliminates ambiguous qualifiers.
- **Contract File**: [`skills/communication-doctrine/SKILL.md`](../skills/communication-doctrine/SKILL.md)

[↑ Back to top](#toc)

---

<a id="threat-modeling"></a>
### ⚡ STRIDE Threat Modeling & Attack Surface Sentinel

- **Module Name**: `threat-modeling`
- **Description**: Systematic STRIDE threat modeling, trust boundary mapping, and mitigation verification for architecture, API, and cloud infrastructure changes.
- **Contract File**: [`skills/threat-modeling/SKILL.md`](../skills/threat-modeling/SKILL.md)

[↑ Back to top](#toc)

---

<a id="mcp-engineering"></a>
### ⚡ MCP Server & Tool Engineering Standards

- **Module Name**: `mcp-engineering`
- **Description**: Standards, JSON-RPC 2.0 protocol compliance, schema validation, and stdio/SSE transport discipline for authoring Model Context Protocol (MCP) servers and tools.
- **Contract File**: [`skills/mcp-engineering/SKILL.md`](../skills/mcp-engineering/SKILL.md)

[↑ Back to top](#toc)

---

<a id="herdr"></a>
### ⚡ Herdr Coding Agent Multiplexer & Orchestrator

- **Module Name**: `herdr`
- **Description**: Control Herdr, a terminal workspace manager for coding agents. Inspect or control panes, tabs, workspaces, commands, or coordinate with peer agents (claude, codex, gemini/agy, etc.) in persistent terminal sessions.
- **Contract File**: [`skills/herdr/SKILL.md`](../skills/herdr/SKILL.md)

[↑ Back to top](#toc)

---

<a id="thermo"></a>
### ⚡ Thermo Architectural & Maintainability Audit

- **Module Name**: `thermo`
- **Description**: Unusually strict architectural and maintainability review focusing on "Code Judo" structural simplification, spaghetti conditional elimination, and modularity health.
- **Contract File**: [`skills/thermo/SKILL.md`](../skills/thermo/SKILL.md)

[↑ Back to top](#toc)

---

<a id="pstack-discipline"></a>
### ⚡ PStack Engineering Discipline

- **Module Name**: `pstack-discipline`
- **Description**: High-rigor engineering discipline from the pstack / poteto framework: "Prove It Works", "Fix Root Causes", "Test Behavior, Not Implementation", and "Subtract Before You Add".
- **Contract File**: [`skills/pstack-discipline/SKILL.md`](../skills/pstack-discipline/SKILL.md)

[↑ Back to top](#toc)

---

<a id="ruminate"></a>
### ⚡ Ruminate Session Transcript Mining

- **Module Name**: `ruminate`
- **Description**: Mine historical Claude and Gemini session transcripts for correction patterns, repeated preferences, skill trigger failures, agent selection accuracy, doctrine violations, and cross-agent consistency drift. Writes findings as memory files or skill amendments. Use when bootstrapping a brain from existing conversation history or running periodic deep audits.
- **Upstream Inspiration**: [https://github.com/poteto/brainmaxxing](https://github.com/poteto/brainmaxxing)
- **Contract File**: [`skills/ruminate/SKILL.md`](../skills/ruminate/SKILL.md)

[↑ Back to top](#toc)

---

<a id="modern-web-guidance"></a>
### ⚡ Google Chrome Modern Web Guidance

- **Module Name**: `modern-web-guidance`
- **Description**: Search and retrieve Google Chrome Modern Web Guidance (Baseline-safe native HTML/CSS/JS APIs, Core Web Vitals, accessibility, and `legacy-scan` frontend modernization).
- **Upstream Source**: [https://github.com/GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance)
- **Contract File**: [`skills/modern-web-guidance/SKILL.md`](../skills/modern-web-guidance/SKILL.md)

[↑ Back to top](#toc)

---

<a id="mcp-cleanup"></a>
### ⚡ MCP Orphan Process Cleanup

- **Module Name**: `mcp-cleanup`
- **Description**: Kill orphaned MCP server processes left behind by crashed or closed agent sessions.
- **Contract File**: [`skills/mcp-cleanup/SKILL.md`](../skills/mcp-cleanup/SKILL.md)

[↑ Back to top](#toc)

---

<a id="mcp-sync"></a>
### ⚡ MCP Template Resolver & Sync

- **Module Name**: `mcp-sync`
- **Description**: Resolve Heimdall MCP template to local paths and sync to agent harness configs.
- **Contract File**: [`skills/mcp-sync/SKILL.md`](../skills/mcp-sync/SKILL.md)

[↑ Back to top](#toc)

---

<a id="upstream-skill-sync"></a>
### ⚡ Upstream Skill Sync & Triage

- **Module Name**: `upstream-skill-sync`
- **Description**: Audit upstream skill repositories in `config/skills.json` and classify updates via the 3-tier triage rubric (Safe 1:1, Defer/Selective Merge, Reject).
- **Contract File**: [`skills/upstream-skill-sync/SKILL.md`](../skills/upstream-skill-sync/SKILL.md)

[↑ Back to top](#toc)

---

<a id="scaffold-docs"></a>
### ⚡ Project Docs Scaffold Generator

- **Module Name**: `scaffold-docs`
- **Description**: Generate the 14-document project baseline (PRD, APP_FLOW, DESIGN_SYSTEM, TRD, DATABASE, API, SECURITY, CODE_STYLE, AGENTS, IMPLEMENTATION_PLAN, TESTING, DEPLOYMENT, DECISIONS, PROGRESS) plus root AGENTS.md and CLAUDE.md from onboarding answers. Use when starting a new project, after /onboard completes, or when /scaffold-docs is invoked.
- **Contract File**: [`skills/scaffold-docs/SKILL.md`](../skills/scaffold-docs/SKILL.md)

[↑ Back to top](#toc)

---

<a id="council"></a>
### ⚡ The Council Multi-Persona Debate

- **Module Name**: `council`
- **Category**: Collaboration & Process
- **Description**: Pressure-test architectural decisions, PRs, or trade-offs by dispatching 3 specialized Heimdall personas in parallel and synthesizing consensus vs conflicts.
- **Upstream Source**: Heimdall native
- **Contract File**: [`skills/council/SKILL.md`](../skills/council/SKILL.md)

[↑ Back to top](#toc)

---

<a id="onboard"></a>
### ⚡ Workspace Onboarding Interview

- **Module Name**: `onboard`
- **Description**: Interview the user once per workspace to capture product context (use case, users, MVP scope) and technical defaults (stack, test/lint/build commands, deploy target) in .heimdall/workspace.md. Use when onboarding a new repository, starting a new project, or when /onboard is invoked.
- **Upstream Source**: Heimdall native
- **Contract File**: [`skills/onboard/SKILL.md`](../skills/onboard/SKILL.md)
