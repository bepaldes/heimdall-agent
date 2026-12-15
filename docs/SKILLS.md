# Heimdall Canonical Skills & Suites Directory

This directory serves the reference manual for Heimdall's **7 Primary Toolkits & Suites (68 modular capabilities)**, organized by workflow stage and usage domain.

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
## Usage Domains Index

### Core Multi-Skill Suites
- [📦 Onboarding, Discovery & Planning (11 modules)](#onboarding-and-planning)
- [📦 Architecture, Code Craft & Restraint (10 modules)](#architecture-and-craft)
- [📦 Execution, Testing & Delivery (9 modules)](#execution-and-delivery)
- [📦 Frontend, UI/UX & Accessibility (5 modules)](#frontend-and-design)
- [📦 Review, Quality & Communication (11 modules)](#review-and-quality)
- [📦 Security & AppSec Auditing (10 modules)](#security-and-appsec)
- [📦 Multi-Agent, MCP & Skill Ops (12 modules)](#agent-and-mcp-ops)

---

## Core Multi-Skill Suites

<a id="onboarding-and-planning"></a>
### 📦 Onboarding, Discovery & Planning (11 modules)

#### Included Modules:

* **`onboard`**: Interview the user once per workspace to capture stack, test runner, lint/build commands, deploy target, and strictness preferences in .heimdall/workspace.md. ([Contract File](../skills/onboard/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`scaffold-docs`**: Generate the 14-document project baseline (PRD, APP_FLOW, DESIGN_SYSTEM, TRD, DATABASE, API, SECURITY, CODE_STYLE, AGENTS, IMPLEMENTATION_PLAN, TESTING, DEPLOYMENT, DECISIONS, PROGRESS) plus root AGENTS.md and CLAUDE.md from onboarding answers. Use when starting a new project, after /onboard completes, or when /scaffold-docs is invoked. ([Contract File](../skills/scaffold-docs/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`wayfinder`**: Map complex feature frontiers across large codebases, tracking settled decisions, active frontier tickets, and unexplored fog. ([Contract File](../skills/wayfinder/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`brainstorming`**: "You MUST use this before any creative work - creating features, building components, adding functionality, or modifying behavior. Explores user intent, requirements and design before implementation." ([Contract File](../skills/brainstorming/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`grill-me`**: Relentlessly interview the user using the Design Tree Frontier, autonomous fact-finding, and Yes-to-Approve format before implementation. ([Contract File](../skills/grill-me/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`to-questionnaire`**: Turn an open decision you cannot answer alone into a structured async Markdown discovery questionnaire for stakeholders. ([Contract File](../skills/to-questionnaire/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`to-spec`**: Turn conversation and requirements into a formal specification with invariants, user journeys, and error handling matrices. ([Contract File](../skills/to-spec/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`to-tickets`**: Break a specification into atomic, dependency-ordered tracer-bullet task tickets formatted for subagent task queues. ([Contract File](../skills/to-tickets/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`writing-plans`**: Use when you have a spec or requirements for a multi-step task, before touching code ([Contract File](../skills/writing-plans/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`prototype`**: Build fast throwaway logic or UI prototypes to validate a state model or interface before committing to production code. ([Contract File](../skills/prototype/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`wizard`**: Generate an interactive bash wizard that walks a human stage-by-stage through manual credential, dashboard, CI secret, and cutover procedures. ([Contract File](../skills/wizard/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))

[↑ Back to top](#toc)

---

<a id="architecture-and-craft"></a>
### 📦 Architecture, Code Craft & Restraint (10 modules)

#### Included Modules:

* **`domain-modeling`**: Build and sharpen a project domain model. Use when discussing codebase terminology, writing or editing GLOSSARY.md, or recording ADRs. ([Contract File](../skills/domain-modeling/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`codebase-design`**: Shared vocabulary for designing deep modules. Use when designing interfaces, finding deepening opportunities, deciding where a seam goes, and making code more testable. ([Contract File](../skills/codebase-design/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`improve-codebase-architecture`**: Scan a codebase for deepening opportunities, detect coupling and cycles, present visual HTML reports, and systematically refactor modules. ([Contract File](../skills/improve-codebase-architecture/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`setup-ts-deep-modules`**: Wire dependency-cruiser into TypeScript repos so packages enforce deep-module entry points, hide internals in subfolders, and block circular dependencies. ([Contract File](../skills/setup-ts-deep-modules/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`postgres-best-practices`**: "Postgres best practices maintained by Supabase, for Postgres running anywhere. Load this skill BEFORE writing or changing anything that lives in a Postgres database: creating or altering tables and columns (including choosing column types), schema design, migrations and declarative schema files, RLS policies and the tests that verify them, indexes, triggers, database functions, queues and scheduled jobs (pg_cron, pgmq), vector/semantic search (pgvector), and restoring dumps (pg_restore) or importing data. Also load it when diagnosing slow queries, high CPU, timeouts, EXPLAIN plans, connection exhaustion, locking, bloat, or rows visible to the wrong user or tenant. This is not just a performance guide — schema, migration, security, and SQL authoring tasks need these rules too, even for a one-column change or a single query." ([Contract File](../skills/postgres-best-practices/SKILL.md) · [Upstream](https://github.com/neondatabase/postgres-skills))
* **`clean-code`**: Enforce Uncle Bob's Clean Code discipline, TDD cycles, laziness protocol, and mathematical quality gates (CRAP < 10, DRY similarity < 0.8, mutant-killing test design). ([Contract File](../skills/clean-code/SKILL.md) · [Upstream](https://github.com/unclebob/ub-mode))
* **`karpathy-guidelines`**: Behavioral guidelines to reduce common LLM coding mistakes. Use when writing, reviewing, or refactoring code to avoid overcomplication, make surgical changes, surface assumptions, and define verifiable success criteria. ([Contract File](../skills/karpathy-guidelines/SKILL.md) · [Upstream](https://github.com/multica-ai/andrej-karpathy-skills))
* **`ponytail`**: Forces AI coding agents to think like a pragmatic, lazy senior developer. Enforces the Decision Ladder: YAGNI checks, codebase reuse, standard library first, native platform features, and zero premature abstractions while strictly preserving security and error handling. ([Contract File](../skills/ponytail/SKILL.md) · [Upstream](https://github.com/DietrichGebert/ponytail))
* **`pstack-discipline`**: High-rigor engineering discipline from the pstack / poteto framework: Prove It Works, Fix Root Causes, Test Behavior Not Implementation, and Subtract Before You Add. ([Contract File](../skills/pstack-discipline/SKILL.md) · [Upstream](https://github.com/cursor/plugins))
* **`project-hygiene`**: Audit and enforce codebase hygiene across any project: eliminate dead code, purge unused dependencies and exports, enforce architectural module boundaries, clear stale build caches, and verify type safety. ([Contract File](../skills/project-hygiene/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))

[↑ Back to top](#toc)

---

<a id="execution-and-delivery"></a>
### 📦 Execution, Testing & Delivery (9 modules)

#### Included Modules:

* **`executing-plans`**: Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available ([Contract File](../skills/executing-plans/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`subagent-driven-development`**: Use when executing implementation plans with independent tasks in the current session ([Contract File](../skills/subagent-driven-development/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`dispatching-parallel-agents`**: Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies ([Contract File](../skills/dispatching-parallel-agents/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`using-git-worktrees`**: Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tools or git worktree fallback ([Contract File](../skills/using-git-worktrees/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`test-driven-development`**: Use when implementing any feature or bugfix, before writing implementation code ([Contract File](../skills/test-driven-development/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`systematic-debugging`**: Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes ([Contract File](../skills/systematic-debugging/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`verification-before-completion`**: Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always ([Contract File](../skills/verification-before-completion/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`finishing-a-development-branch`**: Use when implementation is complete, all tests pass, and you need to decide how to integrate the work ([Contract File](../skills/finishing-a-development-branch/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`pr`**: Write visual, high-signal Pull Request bodies with diagram/diff summaries, before-and-after evidence, and one-way/two-way merge danger assessments. ([Contract File](../skills/pr/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))

[↑ Back to top](#toc)

---

<a id="frontend-and-design"></a>
### 📦 Frontend, UI/UX & Accessibility (5 modules)

#### Included Modules:

* **`impeccable`**: Primary frontend design craft, visual steering (/typeset, /layout, /colorize, /distill, /bolder, /quieter), DESIGN.md documentation, and pre-ship QA (/critique, /audit, /polish, /harden). ([Contract File](../skills/impeccable/SKILL.md) · [Upstream](https://github.com/pbakaus/impeccable))
* **`ui-ux-pro-max`**: Searchable local UI/UX design-system database (palettes, font pairings, chart types, UX guidelines, and 23 technology stacks) for greenfield DESIGN.md seeding via scripts/search.py. ([Contract File](../skills/ui-ux-pro-max/SKILL.md) · [Upstream](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill))
* **`modern-web-guidance`**: Search and retrieve Google Chrome Modern Web Guidance (Baseline-safe native HTML/CSS/JS APIs, Core Web Vitals, accessibility, and legacy-scan modernization). ([Contract File](../skills/modern-web-guidance/SKILL.md) · [Upstream](https://github.com/GoogleChrome/modern-web-guidance))
* **`antislop-human`**: "Human and accessibility skill for antislop. Contrast, keyboard, focus, and states for real people. Includes the contrast checker." ([Contract File](../skills/antislop-human/SKILL.md) · [Upstream](https://github.com/miqdadbadjuber/anti-slop))
* **`antislop-layoutmobile`**: "Mobile layout skill for antislop. Use for layouts that reflow across screen sizes, phone to desktop: grids, overflow, tap targets. Load with the core." ([Contract File](../skills/antislop-layoutmobile/SKILL.md) · [Upstream](https://github.com/miqdadbadjuber/anti-slop))

[↑ Back to top](#toc)

---

<a id="review-and-quality"></a>
### 📦 Review, Quality & Communication (11 modules)

#### Included Modules:

* **`requesting-code-review`**: Use when completing tasks, implementing major features, or before merging to verify work meets requirements ([Contract File](../skills/requesting-code-review/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`receiving-code-review`**: Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation ([Contract File](../skills/receiving-code-review/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`council`**: Pressure-test architectural decisions, PRs, or trade-offs by dispatching 3 specialized Heimdall personas in parallel and synthesizing consensus vs conflicts. ([Contract File](../skills/council/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`thermo`**: Unusually strict architectural and maintainability review focusing on Code Judo structural simplification, spaghetti conditional elimination, and modularity health. ([Contract File](../skills/thermo/SKILL.md) · [Upstream](https://github.com/cursor/plugins))
* **`triage`**: Move GitHub issues and external PRs through a triage state machine, verify reproductions, check redundancy, and author durable agent-ready briefs. ([Contract File](../skills/triage/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`antislop`**: "Anti Slop: Rules for AI Coding Agents. The core filter. Load always to stop generic AI slop." ([Contract File](../skills/antislop/SKILL.md) · [Upstream](https://github.com/miqdadbadjuber/anti-slop))
* **`antislop-code`**: "Code comment hygiene for AI coding agents: remove generic AI-slop comments, keep the valuable ones, never touch the code." ([Contract File](../skills/antislop-code/SKILL.md) · [Upstream](https://github.com/miqdadbadjuber/anti-slop))
* **`antislop-copywriting`**: "Copy and text skill for antislop. Use when writing or editing prose: headlines, tone, CTAs, and anti-AI-writing patterns. Load with the core." ([Contract File](../skills/antislop-copywriting/SKILL.md) · [Upstream](https://github.com/miqdadbadjuber/anti-slop))
* **`communication-doctrine`**: Enforce Bottom Line Up Front (BLUF) headers and Simplified Technical English (STE) imperative syntax, eliminating AI verbosity and ambiguous qualifiers. ([Contract File](../skills/communication-doctrine/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`caveman`**: Slashes chat token consumption by dropping conversational filler, pleasantries, and polite ceremony. ([Contract File](../skills/caveman/SKILL.md) · [Upstream](https://github.com/JuliusBrussee/caveman))
* **`output-skill`**: Overrides default LLM truncation behavior. Enforces complete code generation, bans placeholder patterns, and handles token-limit splits cleanly. Apply to any task requiring exhaustive, unabridged output. ([Contract File](../skills/output-skill/SKILL.md) · [Upstream](https://github.com/Leonxlnx/taste-skill))

[↑ Back to top](#toc)

---

<a id="security-and-appsec"></a>
### 📦 Security & AppSec Auditing (10 modules)

#### Included Modules:

* **`owasp-security`**: Reviews code for security vulnerabilities and guides secure implementation using OWASP Top 10:2025, ASVS 5.0, the OWASP Top 10 for LLM Applications (2026), and the OWASP Top 10 for Agentic Applications (2026). Use when reviewing code or a diff for security issues, implementing authentication, authorization, sessions, or cryptography, handling untrusted input, files, or URLs, hardening config, dependencies, or CI, or building LLM and AI agent features. ([Contract File](../skills/owasp-security/SKILL.md) · [Upstream](https://github.com/agamm/claude-code-owasp))
* **`threat-modeling`**: Systematic STRIDE threat modeling, trust boundary mapping, and mitigation verification for architecture, API, and cloud infrastructure changes. ([Contract File](../skills/threat-modeling/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`security-audit-sweep`**: Generic security audit sweep for web applications, APIs, and microservices: performs dynamic differential HTTP probing, validates IAM role entitlements, scans dependency vulnerabilities, and checks for secret leakage. ([Contract File](../skills/security-audit-sweep/SKILL.md) · [Upstream](https://github.com/blencorp/security-sweep))
* **`strix-security`**: Autonomous AI penetration testing and dynamic HTTP differential probing methodology (based on usestrix/strix). Never trust code comments alone; verify every mounted route, static asset prefix, reverse-proxy rule, and Host-header boundary with concrete Proof-of-Concept (PoC) HTTP probes across Anonymous, Unprivileged, Cross-Tenant/Venue, and Authorized principals. ([Contract File](../skills/strix-security/SKILL.md) · [Upstream](https://github.com/usestrix/strix))
* **`cloudflare-security-audit`**: Security guidance and vulnerability review for codebases, APIs, services, CLI tools, libraries, and daemons. Use for security questions, focused reviews, vulnerability research, security audits, or pen tests. Run the complete workflow only for explicit codebase audit or pen-test requests, full/comprehensive/end-to-end reviews, or requested report artifacts. ([Contract File](../skills/cloudflare-security-audit/SKILL.md) · [Upstream](https://github.com/cloudflare/security-audit-skill))
* **`trailofbits-audit-context`**: Understand a codebase before looking for bugs in it - what each function assumes, what it guarantees, and what it depends on elsewhere. Use when starting an audit, threat model, or architecture review on unfamiliar code, and before any vulnerability-hunting pass. ([Contract File](../skills/trailofbits-audit-context/SKILL.md) · [Upstream](https://github.com/trailofbits/skills))
* **`trailofbits-insecure-defaults`**: Audits codebases for insecure defaults, fail-open patterns, fallback credentials, permissive access control, debug endpoints, and weak cryptography using Trail of Bits vulnerability patterns. Use when reviewing configuration, authentication, encryption, authorization bypasses, or security controls. ([Contract File](../skills/trailofbits-insecure-defaults/SKILL.md) · [Upstream](https://github.com/trailofbits/skills))
* **`trailofbits-triage-brocards`**: Systematically evaluates incoming vulnerability reports against 7 principled brocards to accept, dismiss, or request clarification before committing engineering resources. ([Contract File](../skills/trailofbits-triage-brocards/SKILL.md) · [Upstream](https://github.com/trailofbits/skills))
* **`agentshield`**: Scans AI agent configurations, hooks, permissions, MCP servers, and SKILL.md supply chains for hardcoded secrets, hook injection, MCP tool poisoning, static taint flows, and persistence malware using AgentShield CLI. ([Contract File](../skills/agentshield/SKILL.md) · [Upstream](https://github.com/affaan-m/agentshield))
* **`agent-security-hardening`**: Hardens trust boundaries in custom AI agent runtimes, tool gateways, MCP servers, and memory services where untrusted data becomes filesystem, network, memory, or tool side effects. ([Contract File](../skills/agent-security-hardening/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))

[↑ Back to top](#toc)

---

<a id="agent-and-mcp-ops"></a>
### 📦 Multi-Agent, MCP & Skill Ops (12 modules)

#### Included Modules:

* **`herdr`**: Control Herdr, a terminal workspace manager for coding agents. Inspect or control panes, tabs, workspaces, commands, or coordinate with peer agents (claude, codex, gemini/agy, etc.) in persistent terminal sessions. ([Contract File](../skills/herdr/SKILL.md) · [Upstream](https://herdr.dev))
* **`handoff`**: Compact session context into pointer-first handoff documents in temp directory with mandatory Suggested Skills contracts to prevent drift. ([Contract File](../skills/handoff/SKILL.md) · [Upstream](https://github.com/mattpocock/skills))
* **`ruminate`**: Mine historical Claude and Gemini session transcripts for correction patterns, repeated preferences, skill trigger failures, and doctrine violations. ([Contract File](../skills/ruminate/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`progressive-disclosure`**: Structuring modular agent skills and toolsets with progressive disclosure to eliminate prompt bloat and avoid multi-agent sprawl. ([Contract File](../skills/progressive-disclosure/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`using-superpowers`**: Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions ([Contract File](../skills/using-superpowers/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`diagnosing-superpowers`**: Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a skill that didn't fire, "it took too long", "why is it so expensive", "what is it doing" — or wants to build a bug report for the superpowers maintainers, for the current session or a past one identified by id or path, on any harness. ([Contract File](../skills/diagnosing-superpowers/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`writing-skills`**: Use when creating new skills, editing existing skills, or verifying skills work before deployment ([Contract File](../skills/writing-skills/SKILL.md) · [Upstream](https://github.com/obra/superpowers))
* **`skill-stocktake`**: Audits installed Heimdall skills for frontmatter compliance, duplicate names, trigger-phrase collisions, AGENTS.md duplication, and config/skills.json catalog drift using deterministic CLI checks. ([Contract File](../skills/skill-stocktake/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`upstream-skill-sync`**: Audit upstream skill repositories and classify updates via the 3-tier triage rubric (Safe 1:1, Defer/Selective Merge, Reject). ([Contract File](../skills/upstream-skill-sync/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`mcp-engineering`**: Standards, JSON-RPC 2.0 protocol compliance, schema validation, and stdio/SSE transport discipline for authoring Model Context Protocol (MCP) servers and tools. ([Contract File](../skills/mcp-engineering/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`mcp-sync`**: Resolve Heimdall MCP template to local paths and sync to agent harness configs. ([Contract File](../skills/mcp-sync/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))
* **`mcp-cleanup`**: Kill orphaned MCP server processes left behind by crashed or closed agent sessions. ([Contract File](../skills/mcp-cleanup/SKILL.md) · [Upstream](https://github.com/bepaldes/heimdall-agent))

[↑ Back to top](#toc)

---
