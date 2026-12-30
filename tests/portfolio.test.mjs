import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const base = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', base), 'utf8');
const css = readFileSync(new URL('estilo.css', base), 'utf8');
const collect = (regexp, source = html) => Array.from(source.matchAll(regexp), (m) => m[1]);

test('Internal links point to unique anchors and local files', () => {
  const ids = collect(/\sid="([^"]+)"/g);
  assert.equal(new Set(ids).size, ids.length);
  for (const name of [...collect(/(?:href|src)="([^"]+)"/g), ...collect(/url\(['"]?([^'")]+)['"]?\)/g, css)]) {
    if (name.startsWith('#')) assert.ok(ids.includes(name.slice(1)), name);
    else if (!/^(?:https:|mailto:|tel:)/.test(name)) assert.ok(existsSync(new URL(name, base)), name);
  }
  for (const id of ['portfolio', 'credentials', 'leo-ai', 'research', 'benchmark', 'contacto'])
    assert.ok(ids.includes(id));
});
test('Public CV is a PDF', () => {
  const pdf = readFileSync(new URL('CV_LEONEL_2026.pdf', base));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
});
test('Project and credential headings stay readable by Leo.ai', () => {
  const section = (id) =>
    html
      .split('<section')
      .find((part) => part.split('>')[0].includes('id="' + id + '"'))
      .split('</section>')[0];
  const titles = (s) => collect(/<h3\b[^>]*>([^<>]{2,165})<\/h3>/gi, s).map((t) => t.trim());
  const projects = titles(section('portfolio'));
  const credentials = titles(section('credentials').split('Advanced Training &amp; Certifications')[1]);
  assert.ok(projects.length >= 18);
  assert.equal(new Set(projects).size, projects.length);
  assert.ok(credentials.length >= 24);
  assert.equal(new Set(credentials).size, credentials.length);
  assert.equal(collect(/<article class="credential" data-group="(LinkedIn)">/g).length, 7);
  assert.ok(credentials.includes('Microsoft Certified: DevOps Engineer Expert'));
  assert.ok(credentials.includes('Certified Ethical Hacker (CEH) v.12'));
});
test('Study includes six detectors and both metrics, with correct ranking', () => {
  const data = Array.from(
    html.matchAll(
      /<tr data-set="([^"]+)">\s*<th scope="row">([^<]+)<\/th>\s*<td>([^<]+)<\/td>\s*<td>([^<]+)<\/td>/g,
    ),
    (m) => ({ set: m[1], method: m[2], auroc: +m[3], fpr: +m[4] }),
  );
  assert.equal(data.length, 18);
  for (const [set, top, lowest] of [
    ['MNIST', 'ODIN', 'Energy'],
    ['SVHN', 'STOOD-X', 'STOOD-X'],
    ['CIFAR-100', 'ODIN', 'Energy'],
  ]) {
    const results = data.filter((r) => r.set === set);
    assert.equal(new Set(results.map((r) => r.method)).size, 6);
    assert.ok(results.every((r) => r.auroc >= 0 && r.auroc <= 1 && r.fpr >= 0 && r.fpr <= 1));
    assert.equal(results.sort((a, b) => b.auroc - a.auroc)[0].method, top);
    assert.equal(results.sort((a, b) => a.fpr - b.fpr)[0].method, lowest);
  }
});
test('Contact form keeps its Netlify name, fields and bot trap', () => {
  const form = html.match(/<form\b[\s\S]+?<\/form>/)[0];
  assert.ok(form.includes('data-netlify="true"'));
  for (const name of ['contact', 'form-name', 'bot-field', 'name', 'email', 'topic', 'message'])
    assert.ok(form.includes('name="' + name + '"'));
  assert.ok(form.includes('data-netlify-honeypot="bot-field"'));
});
test('Profile metadata is valid and links to the professional profile', () => {
  const raw = html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1];
  const profile = JSON.parse(raw);
  assert.equal(profile.mainEntity.name, 'Leonel Olímpio Silima');
  assert.ok(profile.mainEntity.sameAs.includes('https://github.com/Silima1'));
});
