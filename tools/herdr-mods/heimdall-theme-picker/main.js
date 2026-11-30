// Golden Ratio Theme Picker for Heimdall Herdr Suite.
// Shows only Dark presets in dark appearance, or only Light presets in light appearance.

import { View, div } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { run, theme, shared, setShared } from "herdr";

const DARK_PRESETS = [
  { id: "heimdall-bifrost-dark", label: "Bifrost Teal" },
  { id: "heimdall-nightblue-dark", label: "Night-Blue" }
];

const LIGHT_PRESETS = [
  { id: "heimdall-bifrost-light", label: "Bifrost Teal" },
  { id: "heimdall-nightblue-light", label: "Night-Blue" }
];

function isLightHex(hex) {
  const clean = String(hex || "").replace(/^#/, "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 140;
}

export default class HeimdallThemePicker extends View {
  init(_props, _cx) {
    this.activeTheme = shared("heimdall.theme.active") || "heimdall-bifrost-dark";
  }

  selectTheme(cx, id) {
    this.activeTheme = id;
    setShared("heimdall.theme.active", id);
    run("app.theme", { name: id });
    cx.notify();
  }

  render(cx) {
    const t = theme();
    const isLight = isLightHex(t.background || t.canvas);
    const presets = isLight ? LIGHT_PRESETS : DARK_PRESETS;

    return v_flex()
      .size_full()
      .px(8)
      .py(5)
      .gap(4)
      .border_t(1)
      .border_color(t.border)
      .child(
        div()
          .px(4)
          .text_size(11)
          .text_color(t.muted)
          .child(`Theme (${isLight ? "Light" : "Dark"})`)
      )
      .child(
        h_flex()
          .px(4)
          .gap(6)
          .children(
            presets.map((p) => {
              const active = this.activeTheme === p.id || this.activeTheme.replace(/-(dark|light)$/, "") === p.id.replace(/-(dark|light)$/, "");
              return div()
                .id(`theme-btn-${p.id}`)
                .px(8)
                .py(3)
                .rounded(5)
                .text_size(11.5)
                .cursor_pointer()
                .bg(active ? t.accent : t.raised)
                .text_color(active ? t.solid_foreground : t.foreground)
                .hover((s) => s.opacity(0.88))
                .on_click((_e, cx) => this.selectTheme(cx, p.id))
                .child(p.label);
            })
          )
      );
  }
}
