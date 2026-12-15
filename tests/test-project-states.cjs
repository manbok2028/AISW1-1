// Standard-library-only test of project state rendering with a small DOM mock.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('js/main.js', 'utf8');
const start = source.indexOf('const escapeHtml =');
const end = source.indexOf("retryButton.addEventListener('click', loadProjects);");
assert(start >= 0 && end > start, 'Project rendering code must be present');
const status = { textContent: '' };
const grid = { innerHTML: '' };
const hidden = new Set();
const retry = { classList: { add: (name) => hidden.add(name), remove: (name) => hidden.delete(name) } };
const filter = { value: 'all', innerHTML: '' };
const context = vm.createContext({ projectStatus: status, projectGrid: grid, retryButton: retry, languageFilter: filter, GITHUB_URL: 'https://example.invalid', fetch: async () => ({ ok: true, json: async () => [] }) });
vm.runInContext(source.slice(start, end) + '\nthis.render = renderProjects; this.load = loadProjects;', context);

(async () => {
  context.render('loading');
  assert.match(status.textContent, /불러오는 중/);
  context.render('success', [{ name: 'sample', description: '<script>', html_url: 'https://github.com/manbok2028/sample', language: 'HTML' }]);
  assert.match(grid.innerHTML, /sample/);
  assert.match(grid.innerHTML, /&lt;script&gt;/);
  filter.value = 'Python';
  context.render('success', [{ name: 'sample', description: '', html_url: 'https://github.com/manbok2028/sample', language: 'HTML' }]);
  assert.match(status.textContent, /선택한 언어의 프로젝트가 없습니다/);
  assert.equal(grid.innerHTML, '');
  filter.value = 'all';
  context.render('empty');
  assert.match(status.textContent, /표시할 공개 프로젝트가 없습니다/);
  context.fetch = async () => ({ ok: false, status: 403 });
  await context.load();
  assert.match(status.textContent, /불러오지 못했습니다/);
  assert.equal(hidden.has('hidden'), false);
  context.fetch = async () => ({ ok: true, json: async () => [] });
  await context.load();
  assert.match(status.textContent, /표시할 공개 프로젝트가 없습니다/);
  console.log('PASS: loading, success, escaping, empty, HTTP 403, retry');
})().catch((error) => { console.error(error); process.exitCode = 1; });
