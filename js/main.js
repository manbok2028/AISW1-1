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

// 변경 가능한 UI 상태를 한곳에 모읍니다. 상태 변경 후 해당 렌더 함수를 호출합니다.
const STATE = {
  menuOpen: false,
  theme: 'light',
  manualTheme: false,
  projects: { status: 'loading', repositories: [], language: 'all' }
};

const renderMenu = () => {
  navLinks.classList.toggle('active', STATE.menuOpen);
  menuButton.setAttribute('aria-expanded', String(STATE.menuOpen));
  menuButton.setAttribute('aria-label', STATE.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};
const setMenu = (open) => {
  STATE.menuOpen = open;
  renderMenu();
};
menuButton.addEventListener('click', () => setMenu(!STATE.menuOpen));
// 이벤트 위임: 메뉴 안의 링크 클릭을 부모 한 곳에서 처리합니다.
navLinks.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link && navLinks.contains(link)) setMenu(false);
});
$('.brand').addEventListener('click', () => setMenu(false));
const renderTheme = () => {
  document.documentElement.dataset.theme = STATE.theme;
  const dark = STATE.theme === 'dark';
  themeButton.textContent = dark ? '라이트 모드' : '다크 모드';
  themeButton.setAttribute('aria-pressed', String(dark));
};
const setTheme = (theme, persist = true) => {
  STATE.theme = theme;
  renderTheme();
  if (persist) { try { localStorage.setItem('tax-portfolio-theme', STATE.theme); } catch (error) { /* Storage can be blocked; current view still works. */ } }
};
let storedTheme = null;
try { storedTheme = localStorage.getItem('tax-portfolio-theme'); } catch (error) { /* Default to light. */ }
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
STATE.manualTheme = storedTheme === 'dark' || storedTheme === 'light';
setTheme(STATE.manualTheme ? storedTheme : (systemTheme.matches ? 'dark' : 'light'), false);
themeButton.addEventListener('click', () => { STATE.manualTheme = true; setTheme(STATE.theme === 'dark' ? 'light' : 'dark'); });
systemTheme.addEventListener('change', (event) => { if (!STATE.manualTheme) setTheme(event.matches ? 'dark' : 'light', false); });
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
const renderProjects = () => {
  const { status, repositories, language: selectedLanguage } = STATE.projects;
  projectGrid.innerHTML = '';
  retryButton.classList.add('hidden');
  languageFilter.disabled = status !== 'success';
  const messages = { loading: '프로젝트를 불러오는 중입니다.', error: '프로젝트를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', empty: '표시할 공개 프로젝트가 없습니다.', success: '' };
  projectStatus.textContent = messages[status];
  if (status === 'error') retryButton.classList.remove('hidden');
  if (status === 'success') {
    const visibleRepositories = repositories.filter(({ language }) => selectedLanguage === 'all' || (language || '기타') === selectedLanguage);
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
  STATE.projects.status = 'loading';
  renderProjects();
  try {
    const response = await fetch(GITHUB_URL);
    if (!response.ok) throw new Error(`GitHub API HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Unexpected response');
    STATE.projects.repositories = data;
    STATE.projects.language = 'all';
    const languages = [...new Set(data.map(({ language }) => language || '기타'))].sort();
    languageFilter.innerHTML = '<option value="all">전체 언어</option>' + languages.map((language) => `<option value="${escapeHtml(language)}">${escapeHtml(language)}</option>`).join('');
    STATE.projects.status = data.length ? 'success' : 'empty';
  } catch (error) { STATE.projects.status = 'error'; }
  renderProjects();
};
retryButton.addEventListener('click', loadProjects);
languageFilter.addEventListener('change', () => {
  STATE.projects.language = languageFilter.value;
  renderProjects();
});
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
// 폼의 자식 입력 이벤트를 부모에 위임해 입력란별 중복 등록을 피합니다.
form.addEventListener('input', (event) => {
  const input = event.target;
  if (!Object.prototype.hasOwnProperty.call(validators, input.name)) return;
  validateField(input);
  $('#form-result').textContent = '';
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = Array.from(form.querySelectorAll('input, textarea'));
  const valid = fields.map(validateField).every(Boolean);
  $('#form-result').textContent = valid ? '입력 형식이 확인되었습니다. 학습용 양식이므로 내용은 전송되지 않았습니다.' : '입력 내용을 확인해 주세요.';
  if (!valid) fields.find((input) => input.getAttribute('aria-invalid') === 'true').focus();
});
$('#year').textContent = new Date().getFullYear();
