import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(rootDir, 'styles.css'), 'utf8');
const js = fs.readFileSync(path.join(rootDir, 'app.js'), 'utf8');
const { CLUSTER_NODES, PREVIEW_DATA, renderPreviewStage, buildDownloadMessage } = require(path.join(rootDir, 'app.js'));

test('HTML has Persian RTL attributes, required sections, and 3 real Hero screens', () => {
  assert.match(html, /<html\s+lang="fa"\s+dir="rtl">/);
  const requiredIds = [
    'hero',
    'screen-home',
    'screen-reports',
    'screen-chatbot',
    'differentiators',
    'features',
    'clusterMap',
    'clusterPhoneImg',
    'clusterDetailDrawer',
    'about',
    'download'
  ];
  for (const id of requiredIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing element id="${id}"`);
  }
  const requiredAssets = [
    'assets/taraz-logo.png',
    'assets/iphone-frame.png',
    'assets/screen-home.png',
    'assets/screen-reports.png',
    'assets/screen-chatbot.png',
    'assets/screen-transactions.png',
    'assets/screen-cards.png',
    'assets/screen-market.png',
    'assets/screen-dark.png',
    'assets/screen-settings.png'
  ];
  for (const shot of requiredAssets) {
    assert.ok(fs.existsSync(path.join(rootDir, shot)), `Missing asset file ${shot}`);
  }
});

test('Hero title has blue and green Taraz and no voice assistant references exist', () => {
  assert.ok(html.includes('با <span class="brand-blue">تراز</span> دخل و خرجتو <span class="brand-green">تراز</span> کن!'));
  assert.ok(css.includes('.brand-blue'));
  assert.ok(css.includes('.brand-green'));
  assert.equal(html.includes('صوتی'), false, 'Voice assistant text should be removed from HTML');
  assert.equal(html.includes('Vosk'), false, 'Vosk reference should be removed from HTML');
  assert.equal(js.includes('صوتی'), false, 'Voice assistant text should be removed from JS');
  assert.equal(js.includes('Vosk'), false, 'Vosk reference should be removed from JS');
});

test('HTML uses crisp SVG vector icons instead of emoji stickers', () => {
  const forbiddenEmojis = ['🛡️', '🏦', '🎙️', '🔄', '📸', '🔒', '⏰', '📩', '📅', '📊'];
  for (const emoji of forbiddenEmojis) {
    assert.equal(html.includes(emoji), false, `Found emoji sticker ${emoji} in HTML`);
  }
  const svgBoxes = html.match(/class="svg-icon-box/g) || [];
  assert.equal(svgBoxes.length, 7, 'Expected 7 professional SVG icon boxes for the 7 core features');
});

test('All internal anchor links point to existing element IDs', () => {
  const hrefMatches = [...html.matchAll(/href="#([a-zA-Z0-9_-]+)"/g)].map((m) => m[1]);
  assert.ok(hrefMatches.length > 0, 'Expected internal anchor links');
  for (const targetId of hrefMatches) {
    assert.ok(html.includes(`id="${targetId}"`), `Broken anchor link #${targetId}`);
  }
});

test('CSS defines Taraz blue palette and responsive media queries', () => {
  assert.ok(css.includes('--primary: #2466C2;'), 'Taraz primary blue token missing');
  assert.ok(css.includes('--primary-dark: #1D4ED8;'), 'Primary dark blue token missing');
  assert.ok(css.includes('--navy: #0F172A;'), 'Navy token missing');
  assert.ok(css.includes('@media (max-width: 960px)'), 'Tablet breakpoint missing');
  assert.ok(css.includes('@media (max-width: 720px)'), 'Mobile breakpoint missing');
});

test('Cluster Mind-Map defines all 8 connected capabilities', () => {
  const expectedNodes = ['transactions', 'cards', 'market', 'family', 'reports', 'assistant', 'theme', 'settings'];
  for (const key of expectedNodes) {
    assert.ok(CLUSTER_NODES[key], `Missing cluster node: ${key}`);
    assert.ok(CLUSTER_NODES[key].points.length >= 3, `Expected points for ${key}`);
  }
});

test('Interactive preview data and renderer work for all tabs', () => {
  const expectedTabs = ['sms', 'checks', 'voice', 'reports'];
  for (const tab of expectedTabs) {
    assert.ok(PREVIEW_DATA[tab], `Missing preview tab: ${tab}`);
    const mockStage = { innerHTML: '' };
    const rendered = renderPreviewStage(mockStage, tab);
    assert.equal(rendered, true);
    assert.ok(mockStage.innerHTML.includes(PREVIEW_DATA[tab].title));
  }
  assert.equal(renderPreviewStage({ innerHTML: '' }, 'nonexistent'), false);
});

test('Differentiators section has updated heading, no featured card, and removed sections are gone', () => {
  assert.ok(html.includes('چرا اپلیکیشن تراز انتخاب شماست؟'));
  assert.equal(html.includes('diff-card featured'), false, 'First card should not be pre-selected as featured');
  assert.equal(html.includes('id="preview"'), false, 'Preview section should be removed');
  assert.equal(html.includes('id="slogans"'), false, 'Slogans section should be removed');
  assert.ok(html.includes('به‌زودی'));
});

test('Download message builder formats architecture and version', () => {
  const msg = buildDownloadMessage('arm64-v8a', '10.2.5');
  assert.ok(msg.includes('10.2.5'));
  assert.ok(msg.includes('arm64-v8a'));
  assert.ok(msg.includes('به‌زودی'));
});

test('Main website integrates Supabase config, waitlist form, and auth modal', () => {
  assert.ok(fs.existsSync(path.join(rootDir, 'supabase-config.js')), 'Missing supabase-config.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'vendor', 'supabase.js')), 'Missing local vendor/supabase.js');
  assert.ok(fs.existsSync(path.join(rootDir, 'supabase-ui.css')), 'Missing modular supabase-ui.css');
  assert.ok(css.split('\n').length < 2000, 'styles.css should stay modular under 2000 lines');
  const sbCfg = fs.readFileSync(path.join(rootDir, 'supabase-config.js'), 'utf8');
  assert.ok(sbCfg.includes('qozpiccvxunxwmbtkjhu.supabase.co'));
  assert.equal(sbCfg.includes('service_role'), false, 'Never expose service_role in frontend');
  assert.ok(html.includes('id="waitlistForm"'));
  assert.ok(html.includes('id="authModal"'));
  assert.ok(html.includes('id="authNavBtn"'));
  assert.ok(html.includes('https://admin.tarazfinance.ir'));
  assert.ok(html.includes('vendor/supabase.js'));
  assert.equal(html.includes('cdn.jsdelivr.net'), false, 'Should not depend on external cdn.jsdelivr.net');
});

test('Subdomain admin panel is self-contained and has required management views', () => {
  const adminDir = path.join(rootDir, 'admin');
  for (const f of ['index.html', 'admin.css', 'admin.js', 'config.js', 'supabase.js', '_headers']) {
    assert.ok(fs.existsSync(path.join(adminDir, f)), `Missing admin/${f}`);
  }
  const adminHtml = fs.readFileSync(path.join(adminDir, 'index.html'), 'utf8');
  const adminCfg = fs.readFileSync(path.join(adminDir, 'config.js'), 'utf8');
  assert.match(adminHtml, /<html\s+lang="fa"\s+dir="rtl">/);
  assert.ok(adminHtml.includes('id="adminAuthGate"'));
  assert.ok(adminHtml.includes('id="adminDashboard"'));
  assert.ok(adminHtml.includes('id="usersTableBody"'));
  assert.ok(adminHtml.includes('id="waitlistTableBody"'));
  assert.ok(adminHtml.includes('id="releasesGrid"'));
  assert.ok(adminHtml.includes('id="userEditModal"'));
  assert.equal(adminHtml.includes('cdn.jsdelivr.net'), false, 'Admin should use local supabase.js');
  assert.equal(adminCfg.includes('service_role'), false, 'Never expose service_role in admin frontend');
});
