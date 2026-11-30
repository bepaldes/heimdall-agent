'use strict';

const fs = require('node:fs');
const path = require('node:path');

const GOLDEN_ANGLE = 137.5;
const GOLDEN_INV = 0.382; // 1 - 0.618

const THEME_PRESETS = {
  bifrost: {
    id: 'bifrost',
    name: 'Bifrost Teal & Amber',
    h: 177,
    s: 100,
    b: 70
  },
  nightblue: {
    id: 'nightblue',
    name: 'Night-Blue & Lime',
    h: 216,
    s: 85,
    b: 80
  }
};

/**
 * Converts HSB/HSV (h in [0,360), s in [0,100], b in [0,100]) to uppercase #RRGGBB.
 */
function hsbToHex(h, s, b) {
  const hue = ((Number(h) % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, Number(s))) / 100;
  const bri = Math.max(0, Math.min(100, Number(b))) / 100;
  const k = (n) => (n + hue / 60) % 6;
  const f = (n) => bri * (1 - sat * Math.max(0, Math.min(k(n), 4 - k(n), 1)));
  const toHex = (x) => Math.round(x * 255).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(f(5))}${toHex(f(3))}${toHex(f(1))}`;
}

/**
 * Computes the 4-color Golden Ratio palette from a single base HSB color:
 * - main: (H, S, B)
 * - accent: (H - 137.5°, S, 95%)
 * - tint: (H, S * 0.382, 81%)
 * - shade: (H, S, B * 0.382)
 */
function generateGoldenRatioPalette(h, s = 85, b = 75) {
  return {
    h: ((Number(h) % 360) + 360) % 360,
    s: Number(s),
    b: Number(b),
    main: hsbToHex(h, s, b),
    accent: hsbToHex(h - GOLDEN_ANGLE, s, 95),
    tint: hsbToHex(h, s * GOLDEN_INV, 81),
    shade: hsbToHex(h, s, b * GOLDEN_INV)
  };
}

/**
 * Builds a complete Herdr-App theme JSON object for 'dark' or 'light' appearance.
 */
function buildHerdrThemeJson(preset, mode = 'dark') {
  const h = Number(preset.h ?? 177);
  const s = Number(preset.s ?? 85);
  const b = Number(preset.b ?? 75);
  const palette = generateGoldenRatioPalette(h, s, b);
  const isLight = mode === 'light';

  const background = isLight ? hsbToHex(h, 3, 98) : hsbToHex(h, 30, 7);
  const chrome = isLight ? hsbToHex(h, 6, 94) : hsbToHex(h, 34, 10);
  const foreground = isLight ? hsbToHex(h, 40, 12) : hsbToHex(h, 10, 93);
  const selection = isLight ? hsbToHex(h, 22, 86) : palette.shade;
  const cursor = isLight ? palette.shade : palette.accent;
  const accentUi = isLight ? hsbToHex(h - GOLDEN_ANGLE, 85, 40) : palette.accent;
  const mainUi = isLight ? hsbToHex(h, 85, 42) : palette.main;
  const border = isLight ? hsbToHex(h, 16, 82) : palette.shade;

  const ansi = isLight
    ? [
        hsbToHex(h, 25, 16), '#A31D30', '#1B6B36', hsbToHex(h - GOLDEN_ANGLE, 90, 40),
        hsbToHex(h, 85, 42), '#6B2C91', mainUi, hsbToHex(h, 18, 28),
        hsbToHex(h, 18, 36), '#B8253A', '#227A40', hsbToHex(h - GOLDEN_ANGLE, 92, 44),
        hsbToHex(h, 88, 46), '#7A35A3', hsbToHex(h, 85, 38), hsbToHex(h, 40, 12)
      ]
    : [
        hsbToHex(h, 25, 22), '#F06A78', '#52D18A', palette.accent,
        palette.main, '#C78BFF', palette.tint, foreground,
        hsbToHex(h, 20, 44), '#FF8592', '#6EE7A3', hsbToHex(h - GOLDEN_ANGLE, 95, 98),
        hsbToHex(h, 80, 88), '#D9A6FF', '#99E6E2', '#FFFFFF'
      ];

  return {
    background,
    foreground,
    selection,
    cursor,
    ansi,
    colors: {
      canvas: background,
      chrome,
      accent: accentUi,
      primary: mainUi,
      tint: palette.tint,
      shade: palette.shade,
      border
    }
  };
}

function writeDefaultHeimdallThemes(themesDir) {
  if (!fs.existsSync(themesDir)) fs.mkdirSync(themesDir, { recursive: true });
  const files = {
    'heimdall-bifrost-dark.json': buildHerdrThemeJson(THEME_PRESETS.bifrost, 'dark'),
    'heimdall-bifrost-light.json': buildHerdrThemeJson(THEME_PRESETS.bifrost, 'light'),
    'heimdall-nightblue-dark.json': buildHerdrThemeJson(THEME_PRESETS.nightblue, 'dark'),
    'heimdall-nightblue-light.json': buildHerdrThemeJson(THEME_PRESETS.nightblue, 'light')
  };
  for (const [name, data] of Object.entries(files)) {
    fs.writeFileSync(path.join(themesDir, name), JSON.stringify(data, null, 2) + '\n', 'utf8');
  }
  return Object.keys(files);
}

module.exports = {
  GOLDEN_ANGLE,
  GOLDEN_INV,
  THEME_PRESETS,
  hsbToHex,
  generateGoldenRatioPalette,
  buildHerdrThemeJson,
  writeDefaultHeimdallThemes
};
