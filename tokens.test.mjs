// Checks for the design system's CSS: no dangling token references, the shadcn
// bridge is complete, and dashboard colors meet their contrast and distinctness
// targets. Run with `node --test` (no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`./${file}`, import.meta.url), 'utf8');
const tokens = read('tokens.css');

const PORCELAIN = '#faf4f0';
const COCOA = '#321e1e';

/** Value of a custom property in tokens.css, following var() chains to a hex. */
function resolveHex(name, seen = new Set()) {
  if (seen.has(name)) throw new Error(`cycle at ${name}`);
  seen.add(name);
  const match = new RegExp(`^\\s*${name}:\\s*([^;]+);`, 'm').exec(tokens);
  assert.ok(match, `${name} is not defined in tokens.css`);
  const value = match[1].trim();
  const ref = /^var\((--[\w-]+)\)$/.exec(value);
  if (ref) return resolveHex(ref[1], seen);
  assert.match(value, /^#[0-9a-f]{6}$/i, `${name} should resolve to a 6-digit hex, got ${value}`);
  return value.toLowerCase();
}

const srgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = srgb(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
/** OKLab, used for perceptual distance (ΔE × 100, the dataviz method's unit). */
const oklab = (hex) => {
  const [r, g, b] = srgb(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};
const deltaE = (a, b) => Math.hypot(...oklab(a).map((v, i) => v - oklab(b)[i])) * 100;

const definedTokens = new Set([...tokens.matchAll(/^\s*(--ms-[\w-]+):/gm)].map((m) => m[1]));
const CHART_SLOTS = [1, 2, 3, 4, 5, 6, 7, 8];
const STATUS = ['positive', 'negative', 'warning', 'info'];

test('every var(--ms-*) used in tailwind.css and shadcn.css is defined in tokens.css', () => {
  for (const file of ['tailwind.css', 'shadcn.css']) {
    const used = [...read(file).matchAll(/var\((--ms-[\w-]+)/g)].map((m) => m[1]);
    assert.ok(used.length > 0, `${file} uses no tokens`);
    const missing = [...new Set(used)].filter((name) => !definedTokens.has(name));
    assert.deepEqual(missing, [], `${file} references undefined tokens`);
  }
});

test('status colors used as text reach 4.5:1 on porcelain', () => {
  for (const role of STATUS) {
    const hex = resolveHex(`--ms-color-${role}`);
    assert.ok(contrast(hex, PORCELAIN) >= 4.5, `${role} ${hex}: ${contrast(hex, PORCELAIN).toFixed(2)}:1`);
  }
});

test('on-dark status colors reach 4.5:1 on cocoa', () => {
  for (const role of STATUS) {
    const hex = resolveHex(`--ms-on-dark-${role}`);
    assert.ok(contrast(hex, COCOA) >= 4.5, `${role} ${hex}: ${contrast(hex, COCOA).toFixed(2)}:1`);
  }
});

test('text on a status fill reaches 4.5:1', () => {
  for (const role of STATUS) {
    const fill = resolveHex(`--ms-color-${role}`);
    const text = resolveHex(`--ms-color-on-${role}`);
    assert.ok(contrast(fill, text) >= 4.5, `on-${role}: ${contrast(fill, text).toFixed(2)}:1`);
  }
});

test('chart-1..8 reach 3:1 on porcelain and adjacent slots stay apart (ΔE ≥ 15)', () => {
  const light = CHART_SLOTS.map((n) => resolveHex(`--ms-chart-${n}`));
  for (const hex of light) assert.ok(contrast(hex, PORCELAIN) >= 3, `${hex}: ${contrast(hex, PORCELAIN).toFixed(2)}:1`);
  for (let i = 0; i < light.length - 1; i++) {
    assert.ok(deltaE(light[i], light[i + 1]) >= 15, `chart-${i + 1}/${i + 2}: ΔE ${deltaE(light[i], light[i + 1]).toFixed(1)}`);
  }
});

test('on-dark chart-1..8 reach 3:1 on cocoa and adjacent slots stay apart (ΔE ≥ 15)', () => {
  const dark = CHART_SLOTS.map((n) => resolveHex(`--ms-on-dark-chart-${n}`));
  for (const hex of dark) assert.ok(contrast(hex, COCOA) >= 3, `${hex}: ${contrast(hex, COCOA).toFixed(2)}:1`);
  for (let i = 0; i < dark.length - 1; i++) {
    assert.ok(deltaE(dark[i], dark[i + 1]) >= 15, `dark chart-${i + 1}/${i + 2}: ΔE ${deltaE(dark[i], dark[i + 1]).toFixed(1)}`);
  }
});

test('shadcn.css defines every variable the shadcn theme expects, in :root and .dark', () => {
  const css = read('shadcn.css');
  const expected = [
    'radius', 'background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground',
    'primary', 'primary-foreground', 'secondary', 'secondary-foreground', 'muted', 'muted-foreground',
    'accent', 'accent-foreground', 'destructive', 'border', 'input', 'ring',
    ...CHART_SLOTS.map((n) => `chart-${n}`),
    'sidebar', 'sidebar-foreground', 'sidebar-primary', 'sidebar-primary-foreground',
    'sidebar-accent', 'sidebar-accent-foreground', 'sidebar-border', 'sidebar-ring',
  ];
  const block = (selector) => {
    const m = new RegExp(`${selector.replace('.', '\\.')}\\s*\\{([^}]*)\\}`).exec(css);
    assert.ok(m, `${selector} block missing`);
    return m[1];
  };
  for (const selector of [':root', '.dark']) {
    const body = block(selector);
    const missing = expected.filter((name) => (selector === '.dark' && name === 'radius' ? false : !new RegExp(`--${name}:`).test(body)));
    assert.deepEqual(missing, [], `${selector} is missing shadcn variables`);
  }
});
