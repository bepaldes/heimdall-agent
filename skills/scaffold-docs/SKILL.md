---
name: scaffold-docs
description: Generate the 14-document project baseline (PRD, APP_FLOW, DESIGN_SYSTEM, TRD, DATABASE, API, SECURITY, CODE_STYLE, AGENTS, IMPLEMENTATION_PLAN, TESTING, DEPLOYMENT, DECISIONS, PROGRESS) plus root AGENTS.md and CLAUDE.md from onboarding answers. Use when starting a new project, after /onboard completes, or when /scaffold-docs is invoked.
---

# Scaffold Docs (`/scaffold-docs`)

Generate a complete documentation baseline from `/onboard` Phase A (product) and Phase B (technical) answers. Every doc maps to a specific source; nothing is guessed.

## Prerequisites

Read `.heimdall/workspace.md` first. If missing or incomplete, run `/onboard` before proceeding. Extract product context fields and technical defaults as template inputs.

## Generation Order

Write docs in dependency order so cross-references resolve:

1. `docs/PRD.md` ← Phase A: problem, roles, MVP, out-of-scope, metrics, risks
2. `docs/APP_FLOW.md` ← Phase A: user roles + MVP features → screen journeys
3. `docs/DESIGN_SYSTEM.md` ← Placeholder tokens; fill after first UI session
4. `docs/TRD.md` ← Phase B: stack, architecture, structure, constraints
5. `docs/DATABASE.md` ← Derived from TRD + PRD entities
6. `docs/API.md` ← Derived from TRD + APP_FLOW endpoints
7. `docs/SECURITY.md` ← Heimdall `owasp-security` defaults + TRD secrets
8. `docs/CODE_STYLE.md` ← Heimdall `antislop-code` defaults + Phase B stack
9. `docs/IMPLEMENTATION_PLAN.md` ← PRD MVP phases + Heimdall playbook 05
10. `docs/TESTING.md` ← Phase B test command + E2E preference
11. `docs/DEPLOYMENT.md` ← Phase B deploy target + constraints
12. `docs/DECISIONS.md` ← Empty ADR template with index
13. `docs/PROGRESS.md` ← Initialized with Phase 1 status
14. `AGENTS.md` ← Root entry point with read matrix and Heimdall personas
15. `CLAUDE.md` ← Single line: `@AGENTS.md`

## Template Rules

- Read each template from `skills/scaffold-docs/templates/<DOCNAME>.md`.
- Replace `{{PLACEHOLDER}}` tokens with onboarding answers.
- Each template includes section prompts and one Turnio example for reference.
- Never generate content without a source mapping; leave section as `<!-- TODO: <prompt> -->`.
- Cap each generated doc at 150 lines; move excess to linked sub-files.

## Heimdall Defaults Injection

Every generated project includes these by default:

### AGENTS.md Read Matrix
| Task | Read These Docs |
|---|---|
| Start any session | PROGRESS.md, IMPLEMENTATION_PLAN.md |
| Build/change a screen | APP_FLOW.md, DESIGN_SYSTEM.md |
| Touch tables/queries | DATABASE.md, SECURITY.md |
| Create/change endpoint | API.md, SECURITY.md |
| Pick library/service | TRD.md, DECISIONS.md |
| Ship to production | DEPLOYMENT.md, TESTING.md |

### Persona References
Link these Heimdall personas in AGENTS.md under "How you work":
- `orchestrator` — Planning gates, architecture decisions
- `reviewer` — Adversarial code review, Goldfish protocol
- `tester` — TDD enforcement, Playwright E2E verification
- `code-sentinel` — Minimal edits, anti-slop, dead code purge
- `security-auditor` — OWASP checks, differential probing

### Skill Mappings
Embed these in relevant docs as "Related Heimdall Skills":
- SECURITY.md → `owasp-security`, `threat-modeling`, `strix-security`
- CODE_STYLE.md → `antislop`, `antislop-code`, `karpathy-guidelines`
- IMPLEMENTATION_PLAN.md → `writing-plans`, `executing-plans`
- TESTING.md → `test-driven-development`, `verification-before-completion`
- DEPLOYMENT.md → `finishing-a-development-branch`
- DESIGN_SYSTEM.md → `impeccable`, `ui-ux-pro-max`, `antislop-human`

### Playbook Hooks
Reference these playbooks where relevant:
- `01-interactive-grilling-gate.md` → Before PRD finalization
- `05-canonical-plan-template.md` → IMPLEMENTATION_PLAN.md structure
- `02-fast-code-deep-verification.md` → TESTING.md verification harness
- `03-adversarial-code-review.md` → Review workflow in AGENTS.md

## Maintenance Rules (Embed in AGENTS.md)

Write these six rules verbatim into every generated AGENTS.md:

1. **Each fact in one place.** One doc owns it; others link.
2. **Same commit.** Code changes that contradict a doc fix it in the same commit.
3. **Short.** One or two screens per doc. Excess is noise.
4. **Name them in prompts.** "Follow DATABASE.md" beats hoping the agent finds it.
5. **Numbers over adjectives.** "Under 2.5 seconds" is checkable; "fast" is not.
6. **Monthly review.** Ask the agent to compare each doc against code and report drift.

## Guardrails

- Never start a dev server during scaffolding.
- Never invent features, endpoints, or tables not derived from onboarding answers.
- Never overwrite existing docs; warn and ask before replacing.
- If Phase A was deferred, generate only technical docs (TRD, CODE_STYLE, TESTING, DEPLOYMENT) and mark product docs as `<!-- DEFERRED: Run /onboard Phase A first -->`.
- Log generation timestamp in PROGRESS.md header.

## Post-Generation

After writing all files:
1. List every created file with its source mapping.
2. Remind user to review PRD.md and AGENTS.md first.
3. Suggest running `/grill-me` to stress-test the PRD before implementation.
4. Note which docs need manual completion (DESIGN_SYSTEM.md tokens, DATABASE.md schema, API.md endpoints).