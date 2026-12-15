import test from 'node:test';
import assert from 'node:assert/strict';
import { PassThrough } from 'node:stream';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  moveCursor,
  toggleSelection,
  visibleLength,
  truncateAnsi,
  countPhysicalRows,
  selectOne,
  selectMany
} = require('../lib/tui.cjs');

function createMockTtyStreams(columns = 80) {
  const input = new PassThrough();
  input.isTTY = true;
  input.isRaw = false;
  input.setRawMode = (mode) => { input.isRaw = mode; };
  const output = new PassThrough();
  output.isTTY = true;
  output.columns = columns;
  return { input, output };
}

/**
 * Minimal virtual terminal emulator (supports auto-wrap at `cols`, \r, \n, \x1b[nA, \x1b[0J)
 * to assert zero menu duplication in narrow terminal panes.
 */
function simulateTerminal(rawOutput, cols) {
  const rows = [''];
  let r = 0;
  let c = 0;
  let i = 0;
  const ensureRow = (idx) => { while (rows.length <= idx) rows.push(''); };

  while (i < rawOutput.length) {
    if (rawOutput[i] === '\x1b' && rawOutput[i + 1] === '[') {
      const m = rawOutput.slice(i).match(/^\x1b\[(\??[0-9;]*)([A-Za-z])/);
      if (m) {
        const param = m[1];
        const cmd = m[2];
        if (cmd === 'A') {
          const n = parseInt(param || '1', 10);
          r = Math.max(0, r - n);
        } else if (cmd === 'J' && (param === '0' || param === '')) {
          ensureRow(r);
          rows[r] = rows[r].slice(0, c);
          rows.length = r + 1;
        }
        i += m[0].length;
        continue;
      }
    }
    const ch = rawOutput[i++];
    if (ch === '\r') {
      c = 0;
    } else if (ch === '\n') {
      r += 1;
      c = 0;
      ensureRow(r);
    } else {
      ensureRow(r);
      if (c >= cols) {
        r += 1;
        c = 0;
        ensureRow(r);
      }
      const line = rows[r].padEnd(c, ' ');
      rows[r] = line.slice(0, c) + ch + line.slice(c + 1);
      c += 1;
    }
  }
  return rows;
}

test('lib/tui.cjs', async (t) => {
  await t.test('moveCursor wraps around forward and backward', () => {
    assert.equal(moveCursor(0, -1, 3), 2);
    assert.equal(moveCursor(2, 1, 3), 0);
    assert.equal(moveCursor(1, 1, 3), 2);
    assert.equal(moveCursor(0, 1, 0), 0);
  });

  await t.test('toggleSelection adds and removes items cleanly', () => {
    const s = new Set(['claude']);
    toggleSelection(s, 'codex');
    assert.deepEqual(Array.from(s), ['claude', 'codex']);
    toggleSelection(s, 'claude');
    assert.deepEqual(Array.from(s), ['codex']);
  });

  await t.test('selectOne and selectMany fall back gracefully in non-TTY environments', async () => {
    const one = await selectOne('Pick one', [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }]);
    assert.equal(one, 'a');

    const many = await selectMany('Pick many', [
      { label: 'A', value: 'a', checked: true },
      { label: 'B', value: 'b', checked: false }
    ]);
    assert.deepEqual(many, ['a']);
  });

  await t.test('selectOne resolves null promptly on Esc and selects item on arrow+Enter', async () => {
    const { input, output } = createMockTtyStreams();
    const escPromise = selectOne('Hub', [{ label: 'One', value: '1' }, { label: 'Two', value: '2' }], {
      allowBack: true,
      backLabel: 'Exit',
      input,
      output
    });
    const t0 = Date.now();
    input.write('\x1b');
    const escRes = await escPromise;
    const elapsed = Date.now() - t0;
    assert.equal(escRes, null);
    assert.ok(elapsed < 250, `Expected fast Esc (<250ms), got ${elapsed}ms`);

    const nav = createMockTtyStreams();
    const navPromise = selectOne('Hub', [{ label: 'One', value: '1' }, { label: 'Two', value: '2' }, { label: 'Three', value: '3' }], {
      input: nav.input,
      output: nav.output
    });
    // Verify split 3-byte escape sequences (as sent by Windows ConPTY) and coalesced sequences
    nav.input.write('\x1b');
    nav.input.write('[');
    nav.input.write('B');
    nav.input.write('\x1b[B');
    nav.input.write('\x1b');
    nav.input.write('[');
    nav.input.write('A');
    nav.input.write('\r');
    assert.equal(await navPromise, '2');
  });

  await t.test('selectMany cancels on Esc and toggles on Space+Enter', async () => {
    const { input, output } = createMockTtyStreams();
    const escPromise = selectMany('Multi', [
      { label: 'A', value: 'a', checked: true },
      { label: 'B', value: 'b', checked: false }
    ], { allowBack: true, input, output });
    input.write('\x1b');
    assert.equal(await escPromise, null);

    const sel = createMockTtyStreams();
    const selPromise = selectMany('Multi', [
      { label: 'A', value: 'a', checked: true },
      { label: 'B', value: 'b', checked: false }
    ], { input: sel.input, output: sel.output });
    sel.input.write('\x1b[B');
    sel.input.write(' ');
    sel.input.write('\r');
    assert.deepEqual(await selPromise, ['a', 'b']);
  });

  await t.test('narrow 67-col terminal never duplicates menu lines across repeated Up/Down presses', async () => {
    const cols = 67;
    const { input, output } = createMockTtyStreams(cols);
    let captured = '';
    output.on('data', (chunk) => { captured += chunk.toString('utf8'); });

    const hubItems = [
      { label: '1. Express Sync', value: 'sync', hint: 'Sync skills, agents, MCP & HUD for saved scope' },
      { label: '2. Select Harnesses & Sync Scope', value: 'scope', hint: 'Choose which tools & profiles sync touches' },
      { label: '3. Manage Account Profiles', value: 'profiles', hint: 'Add or remove claude / codex / agy accounts' },
      { label: '4. Tools & Maintenance', value: 'tools', hint: 'Audit, HUD, Herdr-App, Models, Uninstall, Reinstall' },
      { label: 'Exit', value: 'exit' }
    ];

    const promise = selectOne('Choose an action:', hubItems, {
      allowBack: true,
      backLabel: 'Exit',
      input,
      output
    });

    // Press Down 7 times, then Up 1 time, then Enter -> item index (0 + 7 - 1) % 5 = 1 ('scope')
    for (let k = 0; k < 7; k++) input.write('\x1b[B');
    input.write('\x1b[A');
    input.write('\r');

    const selected = await promise;
    assert.equal(selected, 'scope');

    const screen = simulateTerminal(captured, cols);
    const titleMatches = screen.filter(row => row.includes('Choose an action:'));
    assert.equal(titleMatches.length, 1, `Expected 1 title row, got ${titleMatches.length}:\n${screen.join('\n')}`);
    assert.ok(screen.every(row => row.length <= cols), 'No row may exceed terminal width');
    assert.equal(visibleLength(truncateAnsi('\x1b[36m' + 'x'.repeat(100) + '\x1b[0m', 40)), 40);
    assert.equal(countPhysicalRows(['short', 'x'.repeat(130)], 67), 3);
  });

  await t.test('selectMany never duplicates lines in a narrow 60-col terminal', async () => {
    const cols = 60;
    const { input, output } = createMockTtyStreams(cols);
    let captured = '';
    output.on('data', (chunk) => { captured += chunk.toString('utf8'); });

    const promise = selectMany('Select Harnesses to Scope Heimdall Sync', [
      { value: 'claude', label: 'Claude Code CLI', hint: 'C:\\Users\\Bernardo\\AppData\\Roaming\\npm\\claude.cmd', checked: true },
      { value: 'gemini', label: 'Google Antigravity (agy)', hint: 'C:\\Users\\Bernardo\\AppData\\Roaming\\npm\\agy.cmd', checked: true },
      { value: 'codex', label: 'OpenAI Codex CLI', hint: 'C:\\Users\\Bernardo\\AppData\\Roaming\\npm\\codex.cmd', checked: false }
    ], { allowBack: true, input, output });

    input.write('\x1b[B');
    input.write('\x1b[B');
    input.write(' ');
    input.write('\x1b[A');
    input.write('\r');

    assert.deepEqual(await promise, ['claude', 'gemini', 'codex']);
    const screen = simulateTerminal(captured, cols);
    const titleMatches = screen.filter(row => row.includes('Select Harnesses'));
    assert.equal(titleMatches.length, 1, `Expected 1 title row, got ${titleMatches.length}:\n${screen.join('\n')}`);
    assert.ok(screen.every(row => row.length <= cols), 'No row may exceed terminal width');
  });
});
