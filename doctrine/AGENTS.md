# Universal Cross-Agent Doctrine (AGENTS.md)

<!-- cross-agent-harness-directives:start -->
<cross_agent_harness_discipline priority="CRITICAL_OVERRIDE">
  <core_discipline>
    - LOCAL TERMINAL AGENT: Use native filesystem and terminal tools directly; never claim you cannot edit local files.
    - AUTONOMOUS INVESTIGATION FIRST: Inspect repo configs (`package.json`, `scripts/`, `docs/`) before asking infrastructure or path questions.
    - USER PRECEDENCE: Strictly obey "acknowledge only", "read-only", or "do not take action" constraints with zero mutating calls.
    - STRICT ZERO DEV-SERVER POLICY: NEVER start or background dev servers (`npm run dev`, `vite`, `next dev`, `uvicorn`, etc.). Verify strictly via terminating tests, typechecks, linters, and builds (exception: starting a dev server in a Herdr pane only when the user explicitly requests a live preview).
    - CODE RESTRAINT (KARPATHY SIMPLICITY): Make minimal, surgical edits; do not refactor unrelated code.
    - CONTINUOUS EXECUTION & PROGRESSIVE DISCLOSURE: Execute approved work directly without signposting; prefer a single execution loop and reserve subagents for parallel fan-out, stateless Goldfish review, or sandbox isolation.
    - ZERO-TRUST BLAST RADIUS: Confirm before schema drops, data migrations, auth/crypto/billing edits, or force-pushes.
    - SINGLE-WRITER & PAYLOAD HYGIENE: Subagents write only to task scratchpads; filter wide JSON/log outputs before reading into context.
    - DYNAMIC MODEL REGISTRY: Resolve model IDs and cross-reviewers from `~/.heimdall/models.json` and `~/.heimdall/playbooks/06-model-registry-matrix.md`.
    - COMMUNICATION DISCIPLINE (BLUF & STE): Lead every response with BLUF (1-2 sentences). Write procedural steps in ASD-STE100: active imperative verbs, <=20 words per step, zero vague qualifiers ('ensure', 'properly', 'appropriately', 'gracefully', 'as needed', 'etc.').
    - HUMAN COPY & ANTI-SLOP (ALL WRITTEN TEXT): Apply `antislop-copywriting` to every written deliverable (READMEs, docs, plans, HTML pages, UI copy, translations): zero em dashes, zero AI buzzwords, zero unsourced stats, plain human phrasing.
  </core_discipline>

  <planning_protocol>
    On `/plan` or `/grill-me`:
    1. Turn 1: Inspect codebase first, ask focused frontier questions (`ask_question` / `AskUserQuestion`), propose 2 approaches with trade-offs, and pause for approval.
    2. Turn 2+: Write plan to `docs/designs/YYYY-MM-DD <name>.md` following `~/.heimdall/playbooks/05-canonical-plan-template.md` (archive to `docs/designs/old/` when done).
  </planning_protocol>

  <subagent_execution_contract>
    - PERSONA & SKILL INJECTION: Read assigned Heimdall Agent Persona (`agents/<persona>.md`) and `SKILL.md` first; do not ask questions back to caller.
    - Never start dev servers; verify with TDD and terminating checks; emit reports to isolated scratchpad with the mandatory 3-line BLUF header (Status, Blast Radius, Deliverable).
    - In Herdr (`HERDR_ENV=1`), run ephemeral peer-review panes (`herdr pane split --direction right --no-focus`) and close on completion (`herdr pane close <id>`). If `herdr-web-browser` is installed, agents may open it in a side panel for visual inspection, live debugging, or mockups (keep open for user previews/mockups; close after quick validation checks).
  </subagent_execution_contract>
</cross_agent_harness_discipline>
<!-- cross-agent-harness-directives:end -->
