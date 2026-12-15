'use strict';

const readline = require('node:readline');
const { colors } = require('./harness-detection.cjs');

const ESCAPE_CODE_TIMEOUT_MS = 50;
const ANSI_REGEX = /\x1b\[[0-9;]*[A-Za-z]/g;

/**
 * Returns the visible character width of a string, stripping ANSI escape codes.
 */
function visibleLength(str) {
  return String(str).replace(ANSI_REGEX, '').length;
}

/**
 * Truncates an ANSI-styled string to fit within maxWidth visible columns so it never soft-wraps.
 */
function truncateAnsi(str, maxWidth) {
  const text = String(str);
  if (!Number.isFinite(maxWidth) || maxWidth <= 0) return text;
  if (visibleLength(text) <= maxWidth) return text;
  const limit = Math.max(1, maxWidth - 1);
  let visible = 0;
  let out = '';
  let i = 0;
  let hasAnsi = false;
  while (i < text.length && visible < limit) {
    if (text[i] === '\x1b' && text[i + 1] === '[') {
      const match = text.slice(i).match(/^\x1b\[[0-9;]*[A-Za-z]/);
      if (match) {
        out += match[0];
        i += match[0].length;
        hasAnsi = true;
        continue;
      }
    }
    const cp = text.codePointAt(i);
    const ch = String.fromCodePoint(cp);
    out += ch;
    i += ch.length;
    visible += 1;
  }
  return out + '…' + (hasAnsi ? colors.reset : '');
}

/**
 * Computes the exact number of physical terminal rows occupied by rendered lines at a given width.
 */
function countPhysicalRows(lines, columns) {
  const cols = Number(columns) > 0 ? Number(columns) : 80;
  let total = 0;
  for (const line of lines) {
    const len = visibleLength(line);
    total += len === 0 ? 1 : Math.ceil(len / cols);
  }
  return total;
}

/**
 * Wraps cursor movement within [0, length - 1].
 */
function moveCursor(index, delta, length) {
  if (length <= 0) return 0;
  return (index + delta + length) % length;
}

/**
 * Toggles a value in a Set and returns the updated Set.
 */
function toggleSelection(selectedSet, value) {
  if (selectedSet.has(value)) {
    selectedSet.delete(value);
  } else {
    selectedSet.add(value);
  }
  return selectedSet;
}

/**
 * Interactive single-select menu using arrow keys + Enter (Esc to go back).
 * Falls back to the first item when stdin is not a TTY.
 * @param {string} title
 * @param {Array<{label: string, value: any, hint?: string}>} items
 * @param {{allowBack?: boolean, backLabel?: string, input?: NodeJS.ReadableStream, output?: NodeJS.WritableStream}} [opts]
 */
async function selectOne(title, items, { allowBack = true, backLabel = 'Back', input = process.stdin, output = process.stdout } = {}) {
  if (!items || items.length === 0) return null;
  if (!input.isTTY || !output.isTTY) {
    return items[0].value;
  }

  return new Promise((resolve) => {
    let cursor = 0;
    let renderedRows = 0;

    const render = () => {
      if (renderedRows > 0) {
        output.write(`\r\x1b[${renderedRows}A\x1b[0J`);
      }
      const cols = Number(output.columns) > 0 ? Number(output.columns) : 80;
      const maxWidth = Math.max(20, cols - 1);
      const rawLines = [`${colors.bold}${colors.cyan}${title}${colors.reset}`];
      items.forEach((item, idx) => {
        const prefix = idx === cursor ? `${colors.cyan}❯${colors.reset}` : ' ';
        const label = idx === cursor ? `${colors.bold}${item.label}${colors.reset}` : item.label;
        const hint = item.hint ? ` ${colors.dim}${item.hint}${colors.reset}` : '';
        rawLines.push(`  ${prefix} ${label}${hint}`);
      });
      const backHint = allowBack ? `  |  Esc: ${backLabel}` : '';
      rawLines.push(`${colors.dim}  ↑/↓: Move  |  Enter: Select${backHint}${colors.reset}`);
      const lines = rawLines.map(line => truncateAnsi(line, maxWidth));
      output.write(lines.join('\n') + '\n');
      renderedRows = countPhysicalRows(lines, cols);
    };

    readline.emitKeypressEvents(input, { escapeCodeTimeout: ESCAPE_CODE_TIMEOUT_MS });
    const prevRaw = input.isRaw;
    if (typeof input.setRawMode === 'function') input.setRawMode(true);
    input.resume();
    output.write('\x1b[?25l');

    const cleanup = () => {
      input.removeListener('keypress', onKeypress);
      output.write('\x1b[?25h');
      if (input.isTTY && typeof input.setRawMode === 'function') input.setRawMode(Boolean(prevRaw));
      input.pause();
    };

    const onKeypress = (str, key) => {
      if (key && key.ctrl && key.name === 'c') {
        cleanup();
        process.exit(0);
      }
      if (!key) return;
      if (key.name === 'up' || key.name === 'k') {
        cursor = moveCursor(cursor, -1, items.length);
        render();
      } else if (key.name === 'down' || key.name === 'j') {
        cursor = moveCursor(cursor, 1, items.length);
        render();
      } else if (allowBack && (key.name === 'escape' || key.name === 'backspace')) {
        cleanup();
        output.write('\n');
        resolve(null);
      } else if (key.name === 'return' || key.name === 'enter') {
        cleanup();
        output.write('\n');
        resolve(items[cursor].value);
      }
    };

    input.on('keypress', onKeypress);
    render();
  });
}

/**
 * Interactive multi-select checkbox menu using arrow keys + Spacebar + Enter (Esc to go back).
 * Returns null if cancelled via Esc, or an array of selected values on Enter.
 * Falls back to preselected values when stdin is not a TTY.
 * @param {string} title
 * @param {Array<{label: string, value: string, hint?: string, checked?: boolean}>} items
 * @param {{allowBack?: boolean, backLabel?: string, input?: NodeJS.ReadableStream, output?: NodeJS.WritableStream}} [opts]
 */
async function selectMany(title, items, { allowBack = true, backLabel = 'Back', input = process.stdin, output = process.stdout } = {}) {
  if (!items || items.length === 0) return [];
  const selected = new Set(items.filter(i => i.checked).map(i => i.value));

  if (!input.isTTY || !output.isTTY) {
    return Array.from(selected);
  }

  return new Promise((resolve) => {
    let cursor = 0;
    let renderedRows = 0;

    const render = () => {
      if (renderedRows > 0) {
        output.write(`\r\x1b[${renderedRows}A\x1b[0J`);
      }
      const cols = Number(output.columns) > 0 ? Number(output.columns) : 80;
      const maxWidth = Math.max(20, cols - 1);
      const rawLines = [
        `${colors.bold}${colors.cyan}${title}${colors.reset} ${colors.yellow}(${selected.size} selected)${colors.reset}`
      ];
      items.forEach((item, idx) => {
        const active = idx === cursor;
        const pointer = active ? `${colors.cyan}❯${colors.reset}` : ' ';
        const box = selected.has(item.value) ? `${colors.green}[✔]${colors.reset}` : `${colors.dim}[ ]${colors.reset}`;
        const label = active ? `${colors.bold}${item.label}${colors.reset}` : item.label;
        const hint = item.hint ? ` ${colors.dim}${item.hint}${colors.reset}` : '';
        rawLines.push(`  ${pointer} ${box} ${label}${hint}`);
      });
      const backHint = allowBack ? `  |  Esc: ${backLabel}` : '';
      rawLines.push(`${colors.dim}  Space: Toggle  |  a: All  |  Enter: Save & Continue${backHint}${colors.reset}`);
      const lines = rawLines.map(line => truncateAnsi(line, maxWidth));
      output.write(lines.join('\n') + '\n');
      renderedRows = countPhysicalRows(lines, cols);
    };

    readline.emitKeypressEvents(input, { escapeCodeTimeout: ESCAPE_CODE_TIMEOUT_MS });
    const prevRaw = input.isRaw;
    if (typeof input.setRawMode === 'function') input.setRawMode(true);
    input.resume();
    output.write('\x1b[?25l');

    const cleanup = () => {
      input.removeListener('keypress', onKeypress);
      output.write('\x1b[?25h');
      if (input.isTTY && typeof input.setRawMode === 'function') input.setRawMode(Boolean(prevRaw));
      input.pause();
    };

    const onKeypress = (str, key) => {
      if (key && key.ctrl && key.name === 'c') {
        cleanup();
        process.exit(0);
      }
      if (!key) return;
      if (key.name === 'up' || key.name === 'k') {
        cursor = moveCursor(cursor, -1, items.length);
        render();
      } else if (key.name === 'down' || key.name === 'j') {
        cursor = moveCursor(cursor, 1, items.length);
        render();
      } else if (key.name === 'space') {
        toggleSelection(selected, items[cursor].value);
        render();
      } else if (str === 'a' || str === 'A') {
        if (selected.size === items.length) {
          selected.clear();
        } else {
          items.forEach(i => selected.add(i.value));
        }
        render();
      } else if (allowBack && (key.name === 'escape' || key.name === 'backspace')) {
        cleanup();
        output.write('\n');
        resolve(null);
      } else if (key.name === 'return' || key.name === 'enter') {
        cleanup();
        output.write('\n');
        resolve(Array.from(selected));
      }
    };

    input.on('keypress', onKeypress);
    render();
  });
}

module.exports = {
  moveCursor,
  toggleSelection,
  visibleLength,
  truncateAnsi,
  countPhysicalRows,
  selectOne,
  selectMany
};
