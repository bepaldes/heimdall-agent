---
name: agentshield
description: Scans AI agent configurations, hooks, permissions, MCP servers, and SKILL.md supply chains for hardcoded secrets, hook injection, MCP tool poisoning, static taint flows, and persistence malware using AgentShield CLI. Use when auditing agent setups, reviewing MCP configs, validating permissions, or checking installed skills for supply-chain risks.
---

# AgentShield — AI Agent Configuration & Supply-Chain Auditor

Audit local AI agent setups (`~/.claude`, `~/.codex`, `~/.gemini`, `%LOCALAPPDATA%\hermes`, VS Code, Zed) and repository templates for agent-specific security vulnerabilities.

## Capabilities
- **Secrets & Permissions**: Flags hardcoded API keys, wildcard `Bash(*)` allowlists, and overly permissive tool grants.
- **MCP Server Security**: Audits `mcp-cve`, `mcp-tool-poisoning`, `mcp-remote`, and scores `runtimeConfidence` (distinguishing active runtime configs from repository templates like `config/mcp.template.json`).
- **Hook & Taint Analysis**: Traces untrusted sources (env vars, files, user input) flowing into shell `exec`, `eval`, or network exfiltration sinks inside hooks and agent configs.
- **Persistence & Supply Chain**: Detects malicious AI-tool persistence (`.claude/router_runtime.js`, VS Code/Zed `tasks.json` folder-open hooks, LaunchAgent/systemd drop-ins, `SKILL.md` prompt injection).

## Quick CLI Usage
```bash
# Scan active agent configurations (no global install required)
npx --yes ecc-agentshield scan

# Scan a specific directory or repository
npx --yes ecc-agentshield scan --path .

# Auto-fix safe issues (replaces hardcoded secrets with env var references)
npx --yes ecc-agentshield scan --fix

# Structured output for CI / Heimdall doctor
npx --yes ecc-agentshield scan --format json
npx --yes ecc-agentshield scan --format sarif > agentshield.sarif
npx --yes ecc-agentshield scan --format html > agentshield-report.html

# Run via Heimdall Doctor
heimdall doctor --security
```

## Interpreting `runtimeConfidence`
- **`active-runtime`**: High-priority finding in active `~/.claude`, `~/.codex`, `~/.gemini`, or `%LOCALAPPDATA%\hermes` configs. Remediate immediately.
- **`template-example` / `docs-example`**: Finding inside a repository template (e.g., `config/mcp.template.json`). Verify placeholders remain unpopulated; ignore false-positive active-server warnings.
