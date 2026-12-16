// Verify delegated events and state-driven rendering without external libraries.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const element = () => {
  const listeners = {};
  const attributes = {};
  const classes = new Set();
  return {
    listeners, attributes, textContent: '', innerHTML: '', value: '', disabled: false,
    classList: {
      add: (name) => classes.add(name),
      remove: (name) => classes.delete(name),
      contains: (name) => classes.has(name),
      toggle: (name, force) => { if (force === undefined ? !classes.has(name) : force) classes.add(name); else classes.delete(name); }
    },
    setAttribute: (name, value) => { attributes[name] = value; },
    getAttribute: (name) => attributes[name],
    addEventListener: (name, listener) => { listeners[name] = listener; },
    contains: () => true,
    querySelectorAll: () => [],
    focus: () => {}
  };
};
const nodes = {};
const select = (selector) => nodes[selector] || (nodes[selector] = element());
select('#typing-note').textContent = '테스트 문구';
const root = element();
root.dataset = {};
const media = { matches: false, addEventListener: () => {} };
const document = { documentElement: root, querySelector: select, querySelectorAll: () => [] };
const storage = {};
const context = vm.createContext({
  document,
  localStorage: { getItem: (key) => storage[key] || null, setItem: (key, value) => { storage[key] = value; } },
  window: { matchMedia: () => media, addEventListener: () => {}, scrollY: 0, setTimeout: () => {}, scrollTo: () => {} },
  fetch: async () => ({ ok: true, json: async () => [] }),
  console
});
vm.runInContext(fs.readFileSync('js/main.js', 'utf8'), context);
const menu = select('.menu-toggle');
const nav = select('#nav-links');
menu.listeners.click();
assert.equal(menu.getAttribute('aria-expanded'), 'true');
assert.equal(nav.classList.contains('active'), true);
nav.listeners.click({ target: { closest: () => ({}) } });
assert.equal(menu.getAttribute('aria-expanded'), 'false');
assert.equal(nav.classList.contains('active'), false);
select('.theme-toggle').listeners.click();
assert.equal(root.dataset.theme, 'dark');
assert.equal(storage['tax-portfolio-theme'], 'dark');
const name = { name: 'name', value: '가', setAttribute: () => {} };
select('#contact-form').listeners.input({ target: name });
assert.match(select('#name-error').textContent, /두 글자/);
name.value = '홍길동';
select('#contact-form').listeners.input({ target: name });
assert.equal(select('#name-error').textContent, '');
console.log('PASS: state-driven menu and theme, delegated navigation and form input');
