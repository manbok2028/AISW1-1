'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const header = $('#header');
const menuButton = $('.menu-toggle');
const navLinks = $('#nav-links');
const themeButton = $('.theme-toggle');
const topButton = $('#scroll-top');
const projectStatus = $('#projects-status');
const projectGrid = $('#projects-grid');
const retryButton = $('#retry');
const form = $('#contact-form');
const languageFilter = $('#language-filter');
const typingNote = $('#typing-note');
const GITHUB_URL = 'https://api.github.com/users/manbok2028/repos?sort=updated&per_page=6';

const setMenu = (open) => {
  navLinks.classList.toggle('active', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
};
menuButton.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));
$$('.nav-links a, .brand, .hero-actions a, .footer-brand').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
const setTheme = (theme, persist = true) => {
  document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark';
  themeButton.textContent = dark ? '라이트 모드' : '다크 모드';
  themeButton.setAttribute('aria-pressed', String(dark));
  if (persist) { try { localStorage.setItem('tax-portfolio-theme', theme); } catch (error) { /* Storage can be blocked; current view still works. */ } }
};
let storedTheme = null;
try { storedTheme = localStorage.getItem('tax-portfolio-theme'); } catch (error) { /* Default to light. */ }
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let hasManualTheme = storedTheme === 'dark' || storedTheme === 'light';
setTheme(hasManualTheme ? storedTheme : (systemTheme.matches ? 'dark' : 'light'), false);
themeButton.addEventListener('click', () => { hasManualTheme = true; setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); });
systemTheme.addEventListener('change', (event) => { if (!hasManualTheme) setTheme(event.matches ? 'dark' : 'light', false); });
const fullNote = typingNote.textContent;
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typingNote.textContent = '';
  let typedCount = 0;
  const typeNext = () => {
    typedCount += 1;
    typingNote.textContent = fullNote.slice(0, typedCount);
    if (typedCount < fullNote.length) window.setTimeout(typeNext, 55);
  };
  typeNext();
}
const updateScroll = () => {
  header.classList.toggle('scrolled', window.scrollY >= 60);
  topButton.classList.toggle('visible', window.scrollY >= 300);
};
window.addEventListener('scroll', updateScroll, { passive: true });
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
updateScroll();
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.2 });
  $$('.reveal').forEach((element) => observer.observe(element));
} else { $$('.reveal').forEach((element) => element.classList.add('visible')); }

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
let loadedRepositories = [];
const renderProjects = (status, repositories = []) => {
  projectGrid.innerHTML = '';
  retryButton.classList.add('hidden');
  languageFilter.disabled = status !== 'success';
  const messages = { loading: '프로젝트를 불러오는 중입니다.', error: '프로젝트를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', empty: '표시할 공개 프로젝트가 없습니다.', success: '' };
  projectStatus.textContent = messages[status];
  if (status === 'error') retryButton.classList.remove('hidden');
  if (status === 'success') {
    const visibleRepositories = repositories.filter(({ language }) => languageFilter.value === 'all' || (language || '기타') === languageFilter.value);
    if (visibleRepositories.length === 0) projectStatus.textContent = '선택한 언어의 프로젝트가 없습니다.';
    projectGrid.innerHTML = visibleRepositories.map(({ name, description, html_url, language }) => {
      const safeName = escapeHtml(name);
      const safeDescription = escapeHtml(description || '프로젝트 설명이 아직 없습니다.');
      const safeLanguage = escapeHtml(language || '기타');
      const trustedUrl = /^https:\/\/github\.com\/manbok2028\/[A-Za-z0-9_.-]+\/?$/i.test(html_url) ? html_url : 'https://github.com/manbok2028';
      return `<article class="project-card"><span class="project-meta">PUBLIC · ${safeLanguage}</span><h3>${safeName}</h3><p>${safeDescription}</p><a href="${escapeHtml(trustedUrl)}" target="_blank" rel="noopener noreferrer">프로젝트 보기 ↗</a></article>`;
    }).join('');
  }
};
const loadProjects = async () => {
  renderProjects('loading');
  try {
    const response = await fetch(GITHUB_URL);
    if (!response.ok) throw new Error(`GitHub API HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Unexpected response');
    loadedRepositories = data;
    const languages = [...new Set(data.map(({ language }) => language || '기타'))].sort();
    languageFilter.innerHTML = '<option value="all">전체 언어</option>' + languages.map((language) => `<option value="${escapeHtml(language)}">${escapeHtml(language)}</option>`).join('');
    renderProjects(data.length ? 'success' : 'empty', data);
  } catch (error) { renderProjects('error'); }
};
retryButton.addEventListener('click', loadProjects);
languageFilter.addEventListener('change', () => renderProjects(loadedRepositories.length ? 'success' : 'empty', loadedRepositories));
loadProjects();

const validators = {
  name: (value) => value.trim().length >= 2 ? '' : '이름을 두 글자 이상 입력해 주세요.',
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : '올바른 이메일을 입력해 주세요.',
  message: (value) => value.trim().length >= 10 ? '' : '문의 내용은 10자 이상 입력해 주세요.'
};
const validateField = (input) => {
  const error = validators[input.name](input.value);
  $(`#${input.name}-error`).textContent = error;
  input.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
};
$$('#contact-form input, #contact-form textarea').forEach((input) => input.addEventListener('input', () => {
  validateField(input);
  $('#form-result').textContent = '';
}));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = Array.from(form.querySelectorAll('input, textarea'));
  const valid = fields.map(validateField).every(Boolean);
  $('#form-result').textContent = valid ? '입력 형식이 확인되었습니다. 학습용 양식이므로 내용은 전송되지 않았습니다.' : '입력 내용을 확인해 주세요.';
  if (!valid) fields.find((input) => input.getAttribute('aria-invalid') === 'true').focus();
});
$('#year').textContent = new Date().getFullYear();
