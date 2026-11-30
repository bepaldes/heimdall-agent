import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  hsbToHex,
  generateGoldenRatioPalette,
  buildHerdrThemeJson,
  THEME_PRESETS
} from '../lib/herdr-themes.cjs';

describe('Golden Ratio Herdr Theme Engine', () => {
  test('hsbToHex converts canonical teal (177, 100, 70) and amber (39.5, 100, 95)', () => {
    assert.equal(hsbToHex(177, 100, 70), '#00B3AA');
    assert.equal(hsbToHex(39.5, 100, 95), '#F29F00');
  });

  test('generateGoldenRatioPalette applies -137.5° accent, S*0.382/B=81% tint, and B*0.382 shade', () => {
    const bifrost = generateGoldenRatioPalette(177, 100, 70);
    assert.equal(bifrost.main, '#00B3AA');
    assert.equal(bifrost.accent, '#F29F00');
    assert.equal(bifrost.tint, '#80CFCB');
    assert.equal(bifrost.shade, '#004441');

    const nightBlue = generateGoldenRatioPalette(216, 85, 80);
    assert.equal(nightBlue.main, '#1F64CC');
    assert.equal(nightBlue.accent, '#B3F224');
    assert.equal(nightBlue.tint, '#8BA6CF');
    assert.equal(nightBlue.shade, '#0C264E');
  });

  test('buildHerdrThemeJson produces valid Herdr theme schema for dark and light modes', () => {
    for (const presetKey of ['bifrost', 'nightblue']) {
      for (const mode of ['dark', 'light']) {
        const theme = buildHerdrThemeJson(THEME_PRESETS[presetKey], mode);
        assert.match(theme.background, /^#[0-9A-F]{6}$/);
        assert.match(theme.foreground, /^#[0-9A-F]{6}$/);
        assert.match(theme.selection, /^#[0-9A-F]{6}$/);
        assert.match(theme.cursor, /^#[0-9A-F]{6}$/);
        assert.equal(theme.ansi.length, 16);
        for (const c of theme.ansi) {
          assert.match(c, /^#[0-9A-F]{6}$/);
        }
        assert.ok(theme.colors && theme.colors.chrome && theme.colors.canvas && theme.colors.accent);
      }
    }
  });
});
