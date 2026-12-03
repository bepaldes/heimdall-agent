---
name: onboard
description: Interview the user once per workspace to capture product context (use case, users, MVP scope) and technical defaults (stack, test/lint/build commands, deploy target) in .heimdall/workspace.md. Use when onboarding a new repository, starting a new project, or when /onboard is invoked.
---

# Workspace Onboarding (`/onboard`)

Two-phase interview capturing product context and technical defaults so `/plan`, `/grill-me`, `/scaffold-docs`, and subagents start with verified context instead of guessing.

## Phase A: Product Discovery (Mandatory)

Ask these 6 questions before any technical setup. Record answers in conversation context for `/scaffold-docs`. If the user says "skip" or "just tech setup", ask once more stressing that skipped answers produce AI-generated guesses in docs, then defer and log `Product Discovery: deferred` in workspace.md.

1. **Problem & Client**: What problem does this solve, and for whom? Name the primary user and their current workaround.
2. **User Roles**: List every role (e.g., admin, end-client, staff). One sentence each: what they do in the product.
3. **MVP Features (MoSCoW)**: What must ship in v1? What should ship if time allows? What is explicitly out?
4. **Out of Scope**: What must the AI never build, even if it seems logical? List at least 3 items.
5. **Success Metrics**: 2-4 measurable targets with numbers and timeframes (e.g., "50 active users in 3 months").
6. **Risks & Assumptions**: What could kill this? What are you assuming that might be wrong?

## Phase B: Technical Workspace

### Step 1: Fact-Find Before Asking
Inspect existing repository files before asking the user anything:
- Check `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `Makefile`, `Dockerfile`, and `docker-compose.yml`.
- Check `.heimdall/workspace.md` if it already exists; if present, offer to update only changed fields.
- Never ask for information already explicitly declared in repository manifests.

### Step 2: 5-Point Workspace Interview
Ask only for missing or ambiguous items across these 5 fields:
1. **Primary Stack & Runtime**: Language, framework, and package manager.
2. **Test Command**: Non-interactive terminating test command (e.g., `npm test`, `pytest`, `cargo test`).
3. **Lint & Build Commands**: Static typecheck, linter, and production build commands.
4. **Deployment Target & Constraints**: Hosting environment, database, and zero-downtime or migration constraints.
5. **Heimdall Strictness (`ponytail`)**: Preferred diff/reply mode (`lite`, `full`, or `ultra`) and whether Playwright E2E is required.

### Step 3: Persist `.heimdall/workspace.md`
Write the confirmed answers to `.heimdall/workspace.md` in the workspace root using this exact schema:

```markdown
# Heimdall Workspace Profile

## Product Context
- **Problem**: <one-sentence problem statement>
- **Primary User**: <who and their workaround>
- **User Roles**: <comma-separated list>
- **MVP Scope**: <must-have features, comma-separated>
- **Out of Scope**: <explicit exclusions, comma-separated>
- **Success Metrics**: <2-4 measurable targets>
- **Key Risks**: <top 2-3 risks>
- **Product Discovery**: <completed | deferred>

## Technical Defaults
- **Stack**: <language / framework / package manager>
- **Test Command**: `<exact terminating command>`
- **Lint & Typecheck**: `<exact command>`
- **Build Command**: `<exact command>`
- **Deploy Target**: <hosting / database / key constraints>
- **Ponytail Mode**: <lite | full | ultra>
- **Playwright E2E**: <required | optional | not-applicable>
```

### Step 4: Offer Doc Scaffolding
After persisting workspace.md, ask: "Run `/scaffold-docs` to generate the 14-document baseline from your answers?" If yes, invoke the skill. If no, note that docs can be generated later with `/scaffold-docs`.

## Guardrails
- Never start a dev server during onboarding.
- Never invent commands that were not observed in manifests or confirmed by the user.
- Keep `.heimdall/workspace.md` under 40 lines so it loads with minimal token overhead.
- Phase A answers stay in conversation context; only summary fields go into workspace.md.
