---
name: agent-security-hardening
description: Hardens trust boundaries in custom AI agent runtimes, tool gateways, MCP servers, and memory services where untrusted data becomes filesystem, network, memory, or tool side effects. Use when building or auditing autonomous agents, MCP servers, tool executors, or multi-tenant agent deployments.
---

# Agent Security Hardening

Harden every boundary where an AI agent converts untrusted inputs into filesystem, network, memory, or tool side effects. Produce concrete validators and tests — a checklist without enforcement code is incomplete.

## Core Invariants
- **Treat all non-code inputs as untrusted**: Model output, retrieved RAG content, tool responses, memory entries, and cross-agent messages are untrusted input.
- **Read-only by default**: Default external integrations and MCP servers to read-only; grant each write or mutation capability explicitly.
- **Validate at the action boundary**: Re-validate paths, URLs, commands, and resource IDs immediately before the side effect, even if an upstream prompt or schema checked them.
- **Fail closed**: Reject any side effect when principal identity, resource ownership, path containment, or destination allowlist cannot be proven.
- **Gate irreversible actions**: Before deletes, publishes, credential rotations, or external sends, authorize the authenticated principal for the exact operation and resource scope, then require explicit confirmation or a scoped pre-approval token.
- **Enforce hard bounds**: Bound payload sizes, recursion depth, tool rate limits, timeouts, and output bytes; reject unbounded configs in tests.

## Hardening Workflow

### 1. Map Every Trust Boundary
Record each path as `source -> parser -> validator -> side effect`:
- Identify the authorizing principal and scope.
- Name the exact validator executing immediately before the side effect.
- Record hard limits (byte size, timeout, rate limit, allowed path/domain root).

### 2. Contain Filesystem, Shell & Network Sinks
- **Filesystem**: Resolve symlinks (`realpath`), verify the canonical target stays strictly inside the workspace root, and reject `..`, null bytes, and symlink escapes.
- **Shell / Subprocess**: Pass argument arrays (`execFile`/`spawn` with `shell: false`); never interpolate model output into a shell command string.
- **Network / SSRF**: Resolve DNS, block loopback/link-local/RFC1918/metadata IPs (`169.254.169.254`), and enforce explicit host allowlists.

### 3. Isolate Tenants, Memory & Logs
- Partition memory, caches, and temp directories by `(tenant_id, project_id, session_id)`.
- Strip secrets and system prompts before persisting logs or returning tool errors to the model.

### 4. Prove Controls with Failing Tests
Write automated tests asserting that path traversal, prompt-injected tool arguments, SSRF targets, cross-tenant IDs, and unbounded payloads fail closed.
