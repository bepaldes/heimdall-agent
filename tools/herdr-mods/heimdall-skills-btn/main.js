// Top-bar toggle button next to Files that opens/closes the Heimdall Skills side panel.

import { View, div } from "gpui-kit";
import { h_flex } from "gpui-base";
import { layout, run, theme } from "herdr";

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

export default class HeimdallSkillsBtn extends View {
  init(_props, _cx) {}

  toggle() {
    const root = layout();
    const panel = find(root, "panel");
    const body = find(root, "panel-body");
    const on = panel && !panel.hidden && body?.active === "heimdall-skills";
    if (on) {
      run("layout.hide", { id: "panel" });
    } else {
      run("layout.select", { stack: "panel-body", child: "heimdall-skills" });
      run("layout.show", { id: "panel" });
    }
  }

  render(_cx) {
    const t = theme();
    const root = layout();
    const panel = find(root, "panel");
    const body = find(root, "panel-body");
    const on = panel && !panel.hidden && body?.active === "heimdall-skills";

    return h_flex()
      .size_full()
      .items_center()
      .justify_center()
      .pr(4)
      .bg(t.chrome)
      .child(
        div()
          .id("heimdall-skills-panel-btn")
          .px(8)
          .py(4)
          .rounded(6)
          .text_size(12)
          .cursor_pointer()
          .bg(on ? t.selected ?? t.raised : t.chrome)
          .text_color(on ? t.foreground : t.muted)
          .hover((s) => s.bg(t.hover).text_color(t.foreground))
          .on_click(() => this.toggle())
          .child("Skills")
      );
  }
}
