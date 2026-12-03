// Unified Heimdall Agent Cockpit + Auto-Resume mod.
// Tracks live and parked AI agents (Claude Code, Codex, Antigravity),
// focuses panes on click, and auto-resumes parked shells after reboot.

import { View, div, image, svg } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { terminals, agents, panes, hc, run, theme, shared, setShared, notify, checking } from "herdr";

const CLEAN_PREFIX = /^(?:\[ [!.] \] |[✋⏳]\uFE0F?(?=\s)|(?!(?:\p{Emoji}\uFE0F|[#*]\u20E3))[^\p{L}\p{N}\p{Ps}\p{Pi}\p{Emoji_Presentation}])+/u;

function cleanSessionTitle(a, harness) {
  if (a.pane_name) return a.pane_name;
  const tabName = String(a.tab_name ?? "").trim();
  if (tabName && !/^\d+$/.test(tabName) && tabName.toLowerCase() !== harness.toLowerCase() && !["antigravity", "claude code", "codex"].includes(tabName.toLowerCase())) {
    return tabName;
  }
  const raw = String(a.title ?? "").trim();
  if (!raw) return null;
  const stripped = raw.replace(/^[^\p{L}\p{N}~/\\]+/u, "");
  if (/^[~/]|^[A-Za-z]:\\/.test(stripped)) return null;
  const cleaned = raw.replace(CLEAN_PREFIX, "").trim();
  if (!cleaned) return null;
  const low = cleaned.toLowerCase();
  if (low === harness.toLowerCase() || low === "antigravity" || low === "claude code" || low === "codex") return null;
  return cleaned;
}

const KEY_ENABLED = "heimdall.autoResume.enabled";
const KEY_MAP = "heimdall.autoResume.map";
const SHELL_NAMES = new Set([
  "powershell.exe", "pwsh.exe", "pwsh", "cmd.exe",
  "bash", "bash.exe", "zsh", "fish", "sh", "nu", "nu.exe"
]);

function isPlainShellArgv(argv) {
  if (!Array.isArray(argv) || argv.length === 0) return true;
  const joined = argv.join(" ").toLowerCase();
  if (joined.includes("& 'claude'") || joined.includes("& 'codex'") || joined.includes("& 'agy'")) {
    return false;
  }
  const exe = String(argv[0] ?? "").toLowerCase().split(/[\\/]/).pop();
  return SHELL_NAMES.has(exe);
}

function extractModelFlag(argv) {
  if (!Array.isArray(argv)) return null;
  for (let i = 0; i < argv.length - 1; i++) {
    if (argv[i] === "--model" && typeof argv[i + 1] === "string" && argv[i + 1].trim()) {
      return argv[i + 1].trim();
    }
  }
  const m = argv.join(" ").match(/--model\s+['"]?([^\s'"]+)['"]?/);
  return m ? m[1] : null;
}

function detectAgent(t) {
  const fgName = String(t?.foreground?.name ?? "").toLowerCase();
  const fgArgv = Array.isArray(t?.foreground?.argv) ? t.foreground.argv : [];
  const argv = Array.isArray(t?.argv) ? t.argv : [];
  const app = String(t?.status?.app ?? "").toLowerCase();
  const joinedArgv = argv.join(" ").toLowerCase();

  if (fgName.includes("claude") || app === "claude-code" || joinedArgv.includes("'claude'")) {
    const model = extractModelFlag(fgArgv) || extractModelFlag(argv);
    return { agent: "claude", resumeCmd: model ? `claude --model ${model} --continue` : "claude --continue" };
  }
  if (fgName.includes("codex") || app === "codex" || joinedArgv.includes("'codex'")) {
    return { agent: "codex", resumeCmd: "codex resume --last" };
  }
  if (fgName.includes("agy") || app === "antigravity" || joinedArgv.includes("'agy'")) {
    return { agent: "agy", resumeCmd: "agy" };
  }
  return null;
}

function isParkedShell(t) {
  if (!t || t.state !== "live" || t.status?.app) return false;
  const fgName = String(t?.foreground?.name ?? "").toLowerCase();
  if (fgName && !SHELL_NAMES.has(fgName)) return false;
  return isPlainShellArgv(t.argv);
}

export default class HeimdallCockpit extends View {
  init(_props, cx) {
    this.resuming = false;
    this.parkedCount = 0;
    this.lastStatus = "";
    this.resumedRuns = new Map();

    if (shared(KEY_ENABLED) === undefined) setShared(KEY_ENABLED, true);
    if (!shared(KEY_MAP) || typeof shared(KEY_MAP) !== "object") setShared(KEY_MAP, {});

    this.syncState(cx, true);
    if (typeof cx?.observe === "function") {
      cx.observe(terminals, (cx) => this.syncState(cx, true));
    }
  }

  findParkedTargets(list, map) {
    const out = [];
    for (const t of list) {
      if (!t?.address || !t?.id || !isParkedShell(t)) continue;
      const saved = map[t.address];
      if (!saved?.resumeCmd) continue;
      const runKey = `${t.address}:${t.id}`;
      if (this.resumedRuns.has(runKey)) continue;
      out.push({ terminal: t, saved, runKey });
    }
    return out;
  }

  syncState(cx, allowAuto) {
    const list = terminals();
    if (!Array.isArray(list)) return;

    const prevMap = shared(KEY_MAP);
    const nextMap = prevMap && typeof prevMap === "object" ? { ...prevMap } : {};
    let changed = false;

    for (const t of list) {
      if (!t?.address) continue;
      const detected = detectAgent(t);
      if (detected) {
        const cur = nextMap[t.address];
        if (!cur || cur.resumeCmd !== detected.resumeCmd || cur.agent !== detected.agent) {
          nextMap[t.address] = { agent: detected.agent, resumeCmd: detected.resumeCmd, updatedAt: Date.now() };
          changed = true;
        }
      }
    }
    if (changed) setShared(KEY_MAP, nextMap);

    const targets = this.findParkedTargets(list, nextMap);
    this.parkedCount = targets.length;
    if (allowAuto && targets.length > 0 && shared(KEY_ENABLED) !== false && !this.resuming) {
      this.resumeParked(cx, true);
      return;
    }
    cx.notify();
  }

  resumeParked(cx, isAuto = false) {
    if (checking() || this.resuming) return;
    const list = terminals();
    const map = shared(KEY_MAP);
    if (!Array.isArray(list) || !map || typeof map !== "object") return;

    const targets = this.findParkedTargets(list, map);
    if (targets.length === 0) {
      if (!isAuto) {
        this.lastStatus = "No parked agents";
        cx.notify();
      }
      return;
    }

    this.resuming = true;
    this.lastStatus = `Resuming ${targets.length}...`;
    cx.notify();

    cx.spawn(async (cx) => {
      let ok = 0;
      for (const item of targets) {
        const res = await hc(["send", item.terminal.address, item.saved.resumeCmd]).catch(() => null);
        if (res && res.code === 0) {
          this.resumedRuns.set(item.runKey, Date.now());
          ok += 1;
        }
      }
      this.resuming = false;
      this.parkedCount = this.findParkedTargets(terminals(), shared(KEY_MAP) ?? {}).length;
      this.lastStatus = ok > 0 ? `Resumed ${ok}` : "Resume failed";
      if (ok > 0) notify({ title: "Heimdall Cockpit", body: `Resumed ${ok} parked agent(s).` });
      cx.notify();
    });
  }

  toggleEnabled(cx) {
    const next = shared(KEY_ENABLED) === false;
    setShared(KEY_ENABLED, next);
    this.lastStatus = next ? "Auto-resume ON" : "Auto-resume OFF";
    cx.notify();
  }

  render(cx) {
    const t = theme();
    const enabled = shared(KEY_ENABLED) !== false;
    const activeAgents = agents() ?? [];
    const allTerms = terminals() ?? [];
    const allPanes = panes() ?? [];
    const termByAddr = new Map(allTerms.map((term) => [term.address, term]));
    const paneByTerm = new Map(allPanes.map((p) => [p.terminal, p]));

    const statusMeta = {
      blocked: { label: "ATTN", rank: 0, bg: t.accent, fg: t.solid_foreground },
      working: { label: "RUN", rank: 1, bg: t.primary ?? t.accent, fg: t.solid_foreground },
      done: { label: "DONE", rank: 2, bg: t.raised, fg: t.accent },
      idle: { label: "IDLE", rank: 3, bg: t.background, fg: t.dim }
    };

    const sortedAgents = [...activeAgents].sort((a, b) => {
      const ra = statusMeta[a.status]?.rank ?? 4;
      const rb = statusMeta[b.status]?.rank ?? 4;
      return ra - rb;
    });

    const rows = sortedAgents.map((a) => {
      const paneId = a.pane || paneByTerm.get(a.terminal)?.id;
      const term = termByAddr.get(a.address);
      const project = a.space_name || "workspace";
      const rawName = a.program?.name || a.app || "Session";
      const harness = rawName.includes("\\") || rawName.includes("/")
        ? rawName.split(/[\\/]/).pop().replace(/\.exe$/i, "")
        : rawName;
      const titleText = cleanSessionTitle(a, harness);
      const primaryLine = titleText ? `${project} · ${titleText}` : project;
      const model = term ? (extractModelFlag(term.foreground?.argv) || extractModelFlag(term.argv)) : null;
      const meta = statusMeta[a.status] || statusMeta.idle;
      const subline = model ? `${harness} · ${model}` : harness;
      const icon = a.program?.icon;

      return h_flex()
        .id(`cockpit-agent-${a.pane ?? a.address ?? project}`)
        .px(8)
        .py(5)
        .rounded(6)
        .gap(8)
        .items_center()
        .cursor_pointer()
        .when(a.focused, (el) => el.bg(t.raised))
        .hover((s) => s.bg(t.hover))
        .on_click(() => {
          if (paneId) run("pane.focus", { pane: paneId });
        })
        .when(Boolean(icon), (el) =>
          el.child(
            a.program?.tint
              ? svg(icon).size(14).flex_none().text_color(t.muted)
              : image(icon).size(14).flex_none()
          )
        )
        .child(
          v_flex()
            .flex_1()
            .min_w(0)
            .gap(1)
            .child(
              h_flex()
                .justify_between()
                .items_center()
                .gap(6)
                .child(div().flex_1().min_w(0).truncate().text_size(12).text_color(t.foreground).child(primaryLine))
                .child(
                  div()
                    .px(5)
                    .py(1)
                    .rounded(4)
                    .flex_none()
                    .text_size(10)
                    .bg(meta.bg)
                    .text_color(meta.fg)
                    .child(meta.label)
                )
            )
            .child(div().min_w(0).truncate().text_size(11).text_color(t.muted).child(subline))
        );
    });

    return v_flex()
      .size_full()
      .px(8)
      .py(6)
      .gap(6)
      .border_t(1)
      .border_color(t.border)
      .child(
        h_flex()
          .justify_between()
          .items_center()
          .px(4)
          .child(div().text_size(11).text_color(t.muted).child(`Sessions (${activeAgents.length})`))
          .child(
            div()
              .id("cockpit-auto-toggle")
              .px(6)
              .py(2)
              .rounded(4)
              .text_size(10.5)
              .cursor_pointer()
              .bg(enabled ? t.raised : t.background)
              .text_color(enabled ? t.accent : t.dim)
              .hover((s) => s.bg(t.hover))
              .on_click((_e, cx) => this.toggleEnabled(cx))
              .child(`Auto-Resume: ${enabled ? "ON" : "OFF"}`)
          )
      )
      .child(
        v_flex()
          .flex_1()
          .min_h(0)
          .gap(2)
          .overflow_y_scrollbar()
          .when(rows.length === 0, (el) =>
            el.child(div().px(4).py(4).text_size(11.5).text_color(t.dim).child("No active sessions"))
          )
          .children(rows)
      )
      .when(this.parkedCount > 0 || this.resuming, (el) =>
        el.child(
          h_flex()
            .px(4)
            .gap(6)
            .items_center()
            .child(
              div()
                .id("cockpit-resume-btn")
                .px(8)
                .py(3)
                .rounded(6)
                .text_size(11)
                .cursor_pointer()
                .bg(t.accent)
                .text_color(t.solid_foreground)
                .hover((s) => s.opacity(0.88))
                .on_click((_e, cx) => this.resumeParked(cx, false))
                .child(this.resuming ? "Resuming..." : `Resume Parked (${this.parkedCount})`)
            )
            .when(Boolean(this.lastStatus), (s) =>
              s.child(div().text_size(10.5).text_color(t.muted).child(this.lastStatus))
            )
        )
      );
  }
}
