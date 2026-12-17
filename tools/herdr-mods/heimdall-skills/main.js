// Heimdall Live Monitor & Library Side Panel for Herdr-App.
// Auto-loads live counts, per-harness sync status, upstream skill sources,
// and a scrollable Library browser with taste-skill visual hierarchy.

import { View, div } from "gpui-kit";
import { v_flex, h_flex, ScrollHandle } from "gpui-base";
import { run, theme, exec, checking, spaces, knownAgents, shared, setShared } from "herdr";

const RESOLVE_REPO_SCRIPT = [
  "const fs=require('fs'),path=require('path'),os=require('os');",
  "const rootHint=path.join(os.homedir(),'.config','herdr-app','heimdall-root.txt');",
  "let repoDir='';",
  "try{const p=fs.readFileSync(rootHint,'utf8').trim();if(p&&fs.existsSync(path.join(p,'setup.mjs')))repoDir=p;}catch{}",
  "if(!repoDir){try{repoDir=path.dirname(fs.realpathSync(path.join(os.homedir(),'.heimdall','agents')));}catch{repoDir=process.cwd();}}",
  "console.log(repoDir);"
].join("");

export default class HeimdallSkillsPanel extends View {
  init(_props, cx) {
    this.tab = "overview";
    this.libTab = "sources";
    this.repoDir = "";
    this.loading = false;
    this.checkingUpstream = false;
    this.runningSync = false;
    this.data = null;
    this.statusMsg = "";
    this.availableAgents = [];
    this.selectedAgentKey = shared("heimdall_update_agent") || "";
    this.scroll = ScrollHandle.new();

    if (!checking()) {
      this.refresh(cx, false);
      this.loadAgents(cx);
    }
  }

  loadAgents(cx) {
    if (checking()) return;
    cx.spawn(async (cx) => {
      try {
        const space = spaces().find((s) => s.active);
        const agents = await knownAgents({ on: space?.machine ?? null }).catch(() => []);
        this.availableAgents = agents.filter(
          (a) =>
            a.installed &&
            a.agent &&
            !/browser/i.test(a.key || "") &&
            !/browser/i.test(a.name || "") &&
            !(a.run?.[0] || "").toLowerCase().includes("browser")
        );
        if (this.availableAgents.length > 0 && !this.availableAgents.some((a) => a.key === this.selectedAgentKey)) {
          this.selectedAgentKey = this.availableAgents[0].key;
        }
      } finally {
        cx.notify();
      }
    });
  }

  renderAgentSelector(t) {
    if (!this.availableAgents || this.availableAgents.length === 0) return null;
    return h_flex()
      .gap(4)
      .items_center()
      .flex_wrap()
      .child(div().text_size(10).text_color(t.muted).child("Agent:"))
      .children(
        this.availableAgents.map((a) => {
          const active = a.key === this.selectedAgentKey;
          return div()
            .id(`runner-agent-${a.key}`)
            .px(6)
            .py(2)
            .rounded(4)
            .text_size(10)
            .cursor_pointer()
            .bg(active ? t.accent : t.raised)
            .text_color(active ? t.solid_foreground : t.muted)
            .hover((s) => (active ? s.opacity(0.9) : s.bg(t.hover).text_color(t.foreground)))
            .on_click((_e, cx) => {
              this.selectedAgentKey = a.key;
              setShared("heimdall_update_agent", a.key);
              cx.notify();
            })
            .child(a.name || a.key);
        })
      );
  }

  async ensureRepoDir() {
    if (this.repoDir) return this.repoDir;
    const res = await exec("node", ["-e", RESOLVE_REPO_SCRIPT], { timeout: 5000 }).catch(() => null);
    if (res && res.code === 0 && res.stdout?.trim()) {
      this.repoDir = res.stdout.trim();
    }
    return this.repoDir;
  }

  refresh(cx, checkUpstream = false) {
    if (checking() || this.loading) return;
    this.loading = true;
    if (checkUpstream) {
      this.checkingUpstream = true;
      this.statusMsg = "Checking upstream skill repos...";
    }
    cx.notify();

    cx.spawn(async (cx) => {
      try {
        const repoDir = await this.ensureRepoDir();
        if (!repoDir) return;
        const args = [`${repoDir}/tools/heimdall-panel-status.mjs`];
        if (checkUpstream) args.push("--check-upstream");
        const res = await exec("node", args, { timeout: 25000 }).catch(() => null);
        if (res && res.code === 0 && res.stdout) {
          this.data = JSON.parse(res.stdout.trim());
          if (checkUpstream) {
            const updates = (this.data.sources || []).filter((s) => s.status === "update_available").length;
            const behind = this.data.repo?.behind ?? 0;
            this.statusMsg = updates > 0 || behind > 0
              ? `${updates} source update(s), ${behind} repo commit(s) available.`
              : `All ${(this.data.sources || []).length} sources are up to date.`;
          }
        }
      } catch (e) {
        this.statusMsg = `Status error: ${e.message || e}`;
      } finally {
        this.loading = false;
        this.checkingUpstream = false;
        cx.notify();
      }
    });
  }

  runSync(cx) {
    if (checking() || this.runningSync) return;
    this.runningSync = true;
    this.statusMsg = "Syncing harnesses...";
    cx.notify();

    cx.spawn(async (cx) => {
      try {
        const repoDir = await this.ensureRepoDir();
        if (!repoDir) return;
        const res = await exec("node", [`${repoDir}/setup.mjs`, "sync", "--fast"], { timeout: 30000 }).catch(() => null);
        this.statusMsg = res && res.code === 0 ? "All harnesses synced." : "Sync finished with warnings.";
      } finally {
        this.runningSync = false;
        cx.notify();
        this.refresh(cx, false);
      }
    });
  }

  launchUpstreamUpdate(cx, label, skillsList, sourceNames) {
    if (checking()) return;
    this.statusMsg = `Opening ${label} update agent...`;
    cx.notify();

    cx.spawn(async (cx) => {
      try {
        const repoDir = await this.ensureRepoDir();
        if (!repoDir) return;
        const space = spaces().find((s) => s.active);
        let installed = this.availableAgents;
        if (!installed || installed.length === 0) {
          const agents = await knownAgents({ on: space?.machine ?? null }).catch(() => []);
          installed = agents.filter(
            (a) =>
              a.installed &&
              a.agent &&
              !/browser/i.test(a.key || "") &&
              !/browser/i.test(a.name || "") &&
              !(a.run?.[0] || "").toLowerCase().includes("browser")
          );
          this.availableAgents = installed;
        }
        const preferred = installed.find((a) => a.key === this.selectedAgentKey) || installed[0];
        const baseRun = preferred?.run || ["claude"];

        const skillNames = (skillsList || []).join(", ");
        const ackList = (sourceNames || []).join(" ");
        const scopeText = label === "all"
          ? `all outdated upstream sources (${ackList})`
          : `upstream source ${label} (skills: ${skillNames})`;

        const task = [
          `Run the /upstream-skill-sync skill for ${scopeText}.`,
          `Inspect upstream git diff against config/skills.json, run agentshield security scan,`,
          `apply Tier 1 (mirror) 1:1 updates and Tier 2 (adapted) selective merges while preserving Heimdall rules,`,
          `then run node --test test/*.test.mjs, node setup.mjs stocktake, and`,
          `acknowledge updated sources with: node tools/heimdall-panel-status.mjs --ack <source>.`
        ].join(" ");

        const isAgy = (baseRun[0] || "").endsWith("agy") || preferred?.key === "agy" || preferred?.key === "antigravity";
        const tabOpts = {
          name: label === "all" ? "Update All Skills" : `Update ${label}`,
          space: space?.id,
          folder: repoDir,
          argv: isAgy ? [...baseRun, "-i", task] : baseRun,
          focus: true
        };
        if (!isAgy) tabOpts.task = task;

        run("tab.new", tabOpts);
        this.statusMsg = `Started upstream-skill-sync (${preferred?.name || baseRun[0]}) for ${label}.`;
      } catch (e) {
        this.statusMsg = `Update launch error: ${e.message || e}`;
      } finally {
        cx.notify();
      }
    });
  }

  ackSource(cx, source) {
    if (checking() || !source) return;
    this.statusMsg = `Marking ${source} as seen...`;
    cx.notify();

    cx.spawn(async (cx) => {
      try {
        const repoDir = await this.ensureRepoDir();
        if (!repoDir) return;
        await exec("node", [`${repoDir}/tools/heimdall-panel-status.mjs`, "--ack", source], { timeout: 10000 }).catch(() => null);
        if (this.data && Array.isArray(this.data.sources)) {
          this.data.sources = this.data.sources.map((s) =>
            s.source === source ? { ...s, status: "up_to_date" } : s
          );
          const remaining = this.data.sources.filter((s) => s.status === "update_available").length;
          this.statusMsg = remaining > 0 ? `${remaining} source update(s) remaining.` : "All sources up to date.";
        }
      } finally {
        cx.notify();
      }
    });
  }

  renderStatTile(t, value, label, accent = false) {
    return v_flex()
      .flex_1()
      .py(8)
      .px(4)
      .rounded(8)
      .items_center()
      .gap(2)
      .bg(t.background)
      .border_1()
      .border_color(t.border)
      .child(div().text_size(14).text_color(accent ? t.accent : t.foreground).child(String(value)))
      .child(div().text_size(10).text_color(t.muted).child(label));
  }

  renderOverview(cx, t) {
    const d = this.data;
    const counts = d?.counts ?? { skills: 68, agents: 10, mcp: 4, hooks: 7 };
    const targets = d?.targets ?? [];
    const needSync = d?.targetsNeedingSync ?? 0;
    const doc = d?.doctor ?? { pass: 0, warn: 0, fail: 0 };
    const sources = d?.sources ?? [];
    const attentionSources = sources.filter((s) => s.status === "update_available");
    const attentionTargets = targets.filter((trg) => !trg.inSync);
    const hasAttention = needSync > 0 || doc.fail > 0 || doc.warn > 0 || attentionSources.length > 0;

    return v_flex()
      .gap(10)
      .child(
        h_flex()
          .p(10)
          .rounded(8)
          .justify_between()
          .items_center()
          .bg(t.background)
          .border_1()
          .border_color(needSync > 0 ? t.accent : t.border)
          .child(
            v_flex()
              .gap(2)
              .child(
                div()
                  .text_size(12.5)
                  .text_color(needSync > 0 ? t.accent : t.foreground)
                  .child(needSync > 0 ? `${needSync} target(s) need sync` : "All targets in sync")
              )
              .child(
                div()
                  .text_size(10.5)
                  .text_color(t.muted)
                  .child(`Doctor: ${doc.pass} pass · ${doc.warn} warn · ${doc.fail} fail`)
              )
          )
          .child(
            div()
              .id("overview-sync-btn")
              .px(10)
              .py(4)
              .rounded(6)
              .text_size(11.5)
              .cursor_pointer()
              .bg(needSync > 0 ? t.accent : t.raised)
              .text_color(needSync > 0 ? t.solid_foreground : t.foreground)
              .hover((s) => s.opacity(0.88))
              .on_click((_e, cx) => this.runSync(cx))
              .child(this.runningSync ? "Syncing..." : "Sync")
          )
      )
      .child(
        h_flex()
          .gap(6)
          .child(this.renderStatTile(t, counts.skills, "Skills", true))
          .child(this.renderStatTile(t, counts.agents, "Agents"))
          .child(this.renderStatTile(t, counts.mcp, "MCP"))
          .child(this.renderStatTile(t, counts.hooks, "Hooks"))
      )
      .child(
        v_flex()
          .p(10)
          .gap(6)
          .rounded(8)
          .bg(t.background)
          .border_1()
          .border_color(t.border)
          .child(div().text_size(11).text_color(t.muted).child("Targets"))
          .children(
            targets.map((trg) =>
              h_flex()
                .justify_between()
                .items_center()
                .child(
                  h_flex()
                    .gap(6)
                    .items_center()
                    .child(div().size(6).rounded(3).bg(trg.inSync ? t.accent : t.dim))
                    .child(div().text_size(11.5).text_color(t.foreground).child(trg.id))
                )
                .child(
                  div()
                    .text_size(11)
                    .text_color(trg.inSync ? t.accent : t.dim)
                    .child(trg.inSync ? `${trg.installedSkillCount} synced` : `${trg.missingSkills} missing`)
                )
            )
          )
      )
      .child(
        v_flex()
          .p(10)
          .gap(6)
          .rounded(8)
          .bg(t.background)
          .border_1()
          .border_color(attentionSources.length > 0 ? t.accent : t.border)
          .child(
            h_flex()
              .justify_between()
              .items_center()
              .child(
                div()
                  .text_size(11)
                  .text_color(hasAttention ? t.accent : t.muted)
                  .child(
                    attentionSources.length > 0
                      ? `Updates Available (${attentionSources.length})`
                      : `Skill Sources (${sources.length})`
                  )
              )
              .child(
                h_flex()
                  .gap(4)
                  .items_center()
                  .when(attentionSources.length > 0, (el) =>
                    el.child(
                      div()
                        .id("update-all-upstream-btn")
                        .px(7)
                        .py(3)
                        .rounded(5)
                        .text_size(10.5)
                        .cursor_pointer()
                        .bg(t.accent)
                        .text_color(t.solid_foreground)
                        .hover((s) => s.opacity(0.88))
                        .on_click((_e, cx) => {
                          const allSkills = attentionSources.flatMap((s) => s.skills || []);
                          const allNames = attentionSources.map((s) => s.source);
                          this.launchUpstreamUpdate(cx, "all", allSkills, allNames);
                        })
                        .child("Update All")
                    )
                  )
                  .child(
                    div()
                      .id("check-upstream-btn")
                      .px(7)
                      .py(3)
                      .rounded(5)
                      .text_size(10.5)
                      .cursor_pointer()
                      .bg(t.raised)
                      .text_color(t.accent)
                      .hover((s) => s.bg(t.hover))
                      .on_click((_e, cx) => this.refresh(cx, true))
                      .child(this.checkingUpstream ? "Checking..." : (attentionSources.length > 0 ? "Re-check" : "Check Upstream"))
                  )
              )
          )
          .when(attentionSources.length === 0 && attentionTargets.length === 0, (el) =>
            el.child(
              div()
                .text_size(11)
                .text_color(t.muted)
                .child(this.checkingUpstream ? "Checking all sources..." : "No attention needed — all sources up to date.")
            )
          )
          .when(attentionSources.length > 0 && this.availableAgents.length > 0, (el) =>
            el.child(this.renderAgentSelector(t))
          )
          .when(attentionSources.length > 0, (el) =>
            el.children(
              attentionSources.map((src) =>
                h_flex()
                  .id(`upstream-src-${src.source}`)
                  .justify_between()
                  .items_center()
                  .px(4)
                  .py(3)
                  .rounded(5)
                  .hover((s) => s.bg(t.hover))
                  .child(
                    v_flex()
                      .gap(1)
                      .child(div().text_size(11).text_color(t.foreground).child(src.source))
                      .child(
                        div()
                          .text_size(9.5)
                          .text_color(t.muted)
                          .child(`${src.tierLabel || "Tier 1"} · ${src.count} skill(s)`)
                      )
                  )
                  .child(
                    h_flex()
                      .gap(4)
                      .items_center()
                      .child(
                        div()
                          .id(`update-src-${src.source}`)
                          .px(6)
                          .py(2)
                          .rounded(4)
                          .text_size(10)
                          .cursor_pointer()
                          .bg(t.accent)
                          .text_color(t.solid_foreground)
                          .hover((s) => s.opacity(0.88))
                          .on_click((_e, cx) => {
                            this.launchUpstreamUpdate(cx, src.source, src.skills || [], [src.source]);
                          })
                          .child("Update")
                      )
                      .child(
                        div()
                          .id(`ack-src-${src.source}`)
                          .px(5)
                          .py(2)
                          .rounded(4)
                          .text_size(10)
                          .cursor_pointer()
                          .bg(t.raised)
                          .text_color(t.muted)
                          .hover((s) => s.bg(t.hover).text_color(t.foreground))
                          .on_click((_e, cx) => {
                            this.ackSource(cx, src.source);
                          })
                          .child("Ack")
                      )
                  )
              )
            )
          )
      );
  }

  renderLibrary(cx, t) {
    const d = this.data;
    const counts = d?.counts ?? { skills: 68, agents: 10, mcp: 4, hooks: 7 };
    const sources = d?.sources ?? [];
    const items = d?.items ?? { skills: [], agents: [], mcp: [], hooks: [] };

    const subTabs = [
      { id: "sources", label: `Sources ${sources.length}` },
      { id: "skills", label: `Skills ${counts.skills}` },
      { id: "agents", label: `Agents ${counts.agents}` },
      { id: "mcp", label: `MCP ${counts.mcp}` },
      { id: "hooks", label: `Hooks ${counts.hooks}` }
    ];

    let rows = [];
    if (this.libTab === "sources") {
      rows = sources.map((s) =>
        h_flex()
          .id(`lib-src-${s.source}`)
          .justify_between()
          .items_center()
          .px(6)
          .py(4)
          .rounded(5)
          .hover((st) => st.bg(t.hover))
          .child(
            v_flex()
              .gap(1)
              .child(div().text_size(11.5).text_color(t.foreground).child(s.source))
              .child(div().text_size(9.5).text_color(t.muted).child(`${s.tierLabel || "Native"} · ${s.count} skills`))
          )
          .child(
            s.status === "update_available"
              ? div()
                  .id(`lib-update-${s.source}`)
                  .px(6)
                  .py(2)
                  .rounded(4)
                  .text_size(10)
                  .cursor_pointer()
                  .bg(t.accent)
                  .text_color(t.solid_foreground)
                  .hover((st) => st.opacity(0.88))
                  .on_click((_e, cx) => {
                    this.launchUpstreamUpdate(cx, s.source, s.skills || [], [s.source]);
                  })
                  .child("Update")
              : div().text_size(10.5).text_color(t.muted).child(s.status === "up_to_date" ? "Up to date" : `${s.count} skills`)
          )
      );
    } else {
      const list = items[this.libTab] || [];
      rows = list.map((name) =>
        h_flex()
          .justify_between()
          .items_center()
          .px(6)
          .py(4)
          .rounded(5)
          .hover((st) => st.bg(t.hover))
          .child(div().text_size(11.5).text_color(t.foreground).child(name))
          .child(div().size(6).rounded(3).bg(t.accent))
      );
    }

    return v_flex()
      .flex_1()
      .min_h(0)
      .gap(8)
      .child(
        h_flex()
          .gap(4)
          .flex_wrap()
          .children(
            subTabs.map((st) => {
              const active = this.libTab === st.id;
              return div()
                .id(`lib-tab-${st.id}`)
                .px(7)
                .py(3)
                .rounded(5)
                .text_size(10.5)
                .cursor_pointer()
                .bg(active ? t.raised : t.chrome)
                .text_color(active ? t.accent : t.muted)
                .hover((s) => s.bg(t.hover))
                .on_click((_e, cx) => {
                  this.libTab = st.id;
                  cx.notify();
                })
                .child(st.label);
            })
          )
      )
      .child(
        v_flex()
          .id("heimdall-lib-scroll")
          .flex_1()
          .min_h(0)
          .p(6)
          .gap(2)
          .rounded(8)
          .bg(t.background)
          .border_1()
          .border_color(t.border)
          .overflow_y_scroll()
          .track_scroll(this.scroll)
          .children(rows)
      );
  }

  render(cx) {
    const t = theme();
    const version = this.data?.version ? `v${this.data.version}` : "v2.0.1";

    return v_flex()
      .size_full()
      .p(12)
      .gap(10)
      .bg(t.chrome)
      .border_l(1)
      .border_color(t.border)
      .child(
        h_flex()
          .justify_between()
          .items_center()
          .child(
            h_flex()
              .gap(6)
              .items_center()
              .child(div().text_size(13).text_color(t.foreground).child("Heimdall"))
              .child(div().text_size(11).text_color(t.muted).child(version))
          )
          .child(
            div()
              .id("skills-close-btn")
              .px(6)
              .py(2)
              .rounded(4)
              .text_size(11)
              .cursor_pointer()
              .text_color(t.muted)
              .hover((s) => s.bg(t.hover).text_color(t.foreground))
              .on_click(() => run("layout.hide", { id: "panel" }))
              .child("Close")
          )
      )
      .child(
        h_flex()
          .gap(8)
          .border_b(1)
          .border_color(t.border)
          .pb(6)
          .children(
            [
              { id: "overview", label: "Overview" },
              { id: "library", label: "Library" }
            ].map((tb) => {
              const active = this.tab === tb.id;
              return div()
                .id(`panel-tab-${tb.id}`)
                .px(8)
                .py(3)
                .rounded(5)
                .text_size(12)
                .cursor_pointer()
                .bg(active ? t.raised : t.chrome)
                .text_color(active ? t.foreground : t.muted)
                .hover((s) => s.bg(t.hover))
                .on_click((_e, cx) => {
                  this.tab = tb.id;
                  cx.notify();
                })
                .child(tb.label);
            })
          )
      )
      .child(this.tab === "overview" ? this.renderOverview(cx, t) : this.renderLibrary(cx, t))
      .when(Boolean(this.statusMsg), (el) =>
        el.child(div().text_size(10.5).text_color(t.muted).child(this.statusMsg))
      );
  }
}
