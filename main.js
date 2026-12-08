import { CATEGORIES, LESSONS as GUIDES } from './guides.js';
import { lessonIcon, categoryIcon } from './icons.js';

const LESSONS = [...GUIDES];
const getLesson = (id) => LESSONS.find((lesson) => lesson.id === id);

const CONTACT_EMAIL = 'hello@insurancetutor.store';
const VIEWS = ['home', 'lessons', 'lesson', 'about', 'contact', 'editorial', 'privacy', 'terms', 'disclaimer'];
const NEWSLETTER_KEY = 'newsletterEmail';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let catalog = {};
const state = { cat: 'all', query: '' };

// ---------- i18n (platform first, bundled catalog as fallback) ----------

function t(key, values) {
  const platform = window.miniappI18n?.t?.(key, values);
  if (platform && platform !== key) return platform;
  let text = catalog[key] ?? key;
  if (values) {
    for (const [name, value] of Object.entries(values)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

async function loadCatalog() {
  if (window.miniappI18n) return;
  try {
    const res = await fetch('locales/en.json');
    if (res.ok) catalog = await res.json();
  } catch (err) {
    console.warn('Catalog failed to load', err);
  }
}

function applyStaticTranslations() {
  if (window.miniappI18n) return;
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
}

// ---------- storage (graceful when unavailable) ----------

async function storeGet(key) {
  try {
    return (await window.miniappsAI?.storage?.getItem(key)) ?? null;
  } catch {
    return null;
  }
}

async function storeSet(key, value) {
  try {
    await window.miniappsAI?.storage?.setItem(key, value);
    return true;
  } catch (err) {
    console.warn('Storage write failed', err);
    return false;
  }
}

// ---------- helpers ----------

function formatDate(iso) {
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function categoryLabel(cat) {
  return t(`cat_${cat}`);
}

function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  return el;
}

function setMessage(el, text, isError = false) {
  el.textContent = text;
  el.classList.toggle('is-error', isError);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function newestFirst() {
  return [...LESSONS].sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
}

// ---------- routing ----------

function parseRoute() {
  const path = location.pathname.replace(/^\/+|\/+$/g, '');
  const [name = '', arg = ''] = path.split('/');
  const params = new URLSearchParams(location.search);
  return { name: VIEWS.includes(name) ? name : 'home', arg: decodeURIComponent(arg), params };
}

function navigate(path, replace = false) {
  try {
    if (replace) history.replaceState(null, '', path);
    else history.pushState(null, '', path);
  } catch (err) {
    console.warn('History update failed', err);
  }
  route();
}

function showView(name) {
  $$('[data-view]').forEach((section) => {
    section.hidden = section.dataset.view !== name;
  });
  $$('[data-nav]').forEach((link) => {
    const active = link.dataset.nav === name || (name === 'lesson' && link.dataset.nav === 'lessons');
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function route() {
  const { name, arg, params } = parseRoute();

  if (name === 'lesson') {
    const lesson = getLesson(arg);
    if (!lesson) {
      navigate('/lessons', true);
      return;
    }
    renderLesson(lesson);
  } else if (name === 'lessons') {
    const cat = params.get('cat');
    state.cat = CATEGORIES.includes(cat) ? cat : 'all';
    syncChips();
    renderLessonList();
  }

  showView(name);
  window.scrollTo(0, 0);
}

// ---------- shared card builders ----------

function lessonCard(lesson) {
  const link = document.createElement('a');
  link.className = 'lesson-card';
  link.href = `/lesson/${lesson.id}`;
  link.style.setProperty('--cat', `var(--cat-${lesson.category})`);

  const thumb = makeEl('div', 'thumb');
  thumb.append(
    lessonIcon(lesson),
    makeEl('span', 'tag', categoryLabel(lesson.category))
  );

  const body = makeEl('div', 'card-body');
  body.append(
    makeEl('h3', '', lesson.title),
    makeEl('p', '', lesson.summary),
    makeEl('p', 'meta', t('read_time', { minutes: lesson.minutes }))
  );

  link.append(thumb, body);
  return link;
}

function rankItem(lesson, index) {
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.className = 'rank-item';
  link.href = `/lesson/${lesson.id}`;
  link.style.setProperty('--cat', `var(--cat-${lesson.category})`);

  const thumb = makeEl('span', 'rank-thumb');
  thumb.setAttribute('aria-hidden', 'true');
  thumb.append(lessonIcon(lesson), makeEl('span', 'rank-num', String(index + 1)));

  link.append(thumb, makeEl('strong', '', lesson.title));
  li.append(link);
  return li;
}

// ---------- home ----------

// ---------- popular guides slider + all-guides dropdown ----------

const POPULAR_PER_PAGE = 3;
const POPULAR_COUNT = 15;
const popular = { index: 0, total: 0 };

function popularPage(lessons, pageIndex) {
  const list = document.createElement('ul');
  list.className = 'pop-page';
  list.append(...lessons.map((lesson, i) => rankItem(lesson, pageIndex * POPULAR_PER_PAGE + i)));
  return list;
}

function renderPopular() {
  const items = LESSONS.slice(0, POPULAR_COUNT);
  const pages = [];
  for (let i = 0; i < items.length; i += POPULAR_PER_PAGE) {
    pages.push(items.slice(i, i + POPULAR_PER_PAGE));
  }
  popular.total = pages.length;
  $('#popular-list').replaceChildren(...pages.map((page, i) => popularPage(page, i)));
  $('#popular-dots').replaceChildren(...pages.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slider-dot';
    dot.dataset.index = String(i);
    dot.setAttribute('aria-label', t('popular_dot', { n: i + 1 }));
    return dot;
  }));
  showPopular(0);
}

function showPopular(index) {
  if (!popular.total) return;
  popular.index = (index + popular.total) % popular.total;
  $$('#popular-list .pop-page').forEach((el, i) => {
    el.classList.toggle('is-active', i === popular.index);
  });
  $$('#popular-dots .slider-dot').forEach((dot, i) => {
    const active = i === popular.index;
    dot.classList.toggle('is-active', active);
    dot.setAttribute('aria-current', String(active));
  });
}

const POPULAR_INTERVAL = 6000;
let popularTimer = null;

function stopPopularAutoplay() {
  clearInterval(popularTimer);
  popularTimer = null;
}

function startPopularAutoplay() {
  stopPopularAutoplay();
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (popular.total < 2 || reduced) return;
  popularTimer = setInterval(() => showPopular(popular.index + 1), POPULAR_INTERVAL);
}

function setupPopularAutoplay() {
  const box = $('#popular-slider');
  box.addEventListener('mouseenter', stopPopularAutoplay);
  box.addEventListener('mouseleave', startPopularAutoplay);
  box.addEventListener('focusin', stopPopularAutoplay);
  box.addEventListener('focusout', (e) => {
    if (!box.contains(e.relatedTarget)) startPopularAutoplay();
  });
  startPopularAutoplay();
}

function setupPopular() {
  const prev = $('#popular-prev');
  const next = $('#popular-next');
  prev.setAttribute('aria-label', t('popular_prev'));
  next.setAttribute('aria-label', t('popular_next'));

  prev.addEventListener('click', () => showPopular(popular.index - 1));
  next.addEventListener('click', () => showPopular(popular.index + 1));
  $('#popular-dots').addEventListener('click', (e) => {
    const dot = e.target.closest('.slider-dot');
    if (dot) showPopular(Number(dot.dataset.index));
  });

  setupPopularAutoplay();
}

// ---------- top story slider ----------

const SLIDE_COUNT = 5;
const SLIDE_INTERVAL = 6000;
const slider = { index: 0, total: 0, timer: null };

function slideEl(lesson) {
  const link = document.createElement('a');
  link.className = 'hero-tile top-story slide';
  link.href = `/lesson/${lesson.id}`;
  link.style.setProperty('--cat', `var(--cat-${lesson.category})`);

  const body = makeEl('span', 'tile-body');
  body.append(
    makeEl('span', 'tag', categoryLabel(lesson.category)),
    makeEl('strong', 'tile-title', lesson.title),
    makeEl('span', 'tile-summary', lesson.summary),
    makeEl('span', 'meta', `${t('read_time', { minutes: lesson.minutes })} · ${t('lesson_updated', { date: formatDate(lesson.updated) })}`)
  );

  link.append(lessonIcon(lesson), body);
  return link;
}

function renderTopSlider(lessons) {
  slider.total = lessons.length;
  $('#top-story').replaceChildren(...lessons.map(slideEl));
  $('#top-dots').replaceChildren(...lessons.map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slider-dot';
    dot.dataset.index = String(i);
    dot.setAttribute('aria-label', t('featured_dot', { n: i + 1 }));
    return dot;
  }));
  showSlide(0);
}

function showSlide(index) {
  if (!slider.total) return;
  slider.index = (index + slider.total) % slider.total;
  $$('#top-story .slide').forEach((el, i) => {
    el.classList.toggle('is-active', i === slider.index);
  });
  $$('#top-dots .slider-dot').forEach((dot, i) => {
    const active = i === slider.index;
    dot.classList.toggle('is-active', active);
    dot.setAttribute('aria-current', String(active));
  });
}

function stopAutoplay() {
  clearInterval(slider.timer);
  slider.timer = null;
}

function startAutoplay() {
  stopAutoplay();
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (slider.total < 2 || reduced) return;
  slider.timer = setInterval(() => showSlide(slider.index + 1), SLIDE_INTERVAL);
}

function resumeAutoplay() {
  const box = $('#top-slider');
  if (box.matches(':hover') || box.contains(document.activeElement)) return;
  startAutoplay();
}

function setupTopSlider() {
  const box = $('#top-slider');
  const prev = $('#top-prev');
  const next = $('#top-next');
  prev.setAttribute('aria-label', t('featured_prev'));
  next.setAttribute('aria-label', t('featured_next'));

  prev.addEventListener('click', () => { showSlide(slider.index - 1); resumeAutoplay(); });
  next.addEventListener('click', () => { showSlide(slider.index + 1); resumeAutoplay(); });
  $('#top-dots').addEventListener('click', (e) => {
    const dot = e.target.closest('.slider-dot');
    if (!dot) return;
    showSlide(Number(dot.dataset.index));
    resumeAutoplay();
  });

  box.addEventListener('mouseenter', stopAutoplay);
  box.addEventListener('mouseleave', resumeAutoplay);
  box.addEventListener('focusin', stopAutoplay);
  box.addEventListener('focusout', (e) => {
    if (!box.contains(e.relatedTarget)) resumeAutoplay();
  });

  let startX = null;
  box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) < 40) return;
    showSlide(slider.index + (dx < 0 ? 1 : -1));
    resumeAutoplay();
  });

  startAutoplay();
}

function renderLatest(lessons) {
  const list = $('#latest-list');
  list.replaceChildren(...lessons.map((lesson) => {
    const link = document.createElement('a');
    link.className = 'hero-tile';
    link.href = `/lesson/${lesson.id}`;
    link.style.setProperty('--cat', `var(--cat-${lesson.category})`);
    const body = makeEl('span', 'tile-body');
    body.append(
      makeEl('span', 'tag', categoryLabel(lesson.category)),
      makeEl('strong', 'tile-title', lesson.title),
      makeEl('span', 'meta', t('read_time', { minutes: lesson.minutes }))
    );
    link.append(lessonIcon(lesson), body);
    return link;
  }));
}

function renderCategorySections() {
  const container = $('#category-sections');
  container.replaceChildren();

  CATEGORIES.forEach((cat) => {
    const lessons = LESSONS.filter((lesson) => lesson.category === cat);
    if (!lessons.length) return;

    const section = document.createElement('section');
    section.className = 'cat-section';
    section.style.setProperty('--cat', `var(--cat-${cat})`);
    section.setAttribute('aria-label', categoryLabel(cat));

    const head = makeEl('div', 'cat-head');
    const link = document.createElement('a');
    link.href = `/lessons?cat=${cat}`;
    link.textContent = t('view_all');
    head.append(makeEl('h2', '', categoryLabel(cat)), link);

    const grid = makeEl('div', 'card-grid');
    grid.append(...lessons.map(lessonCard));

    section.append(head, grid);
    container.append(section);
  });
}

function renderTopicGrid() {
  const grid = $('#topic-grid');
  if (!grid) return;
  grid.replaceChildren(...CATEGORIES.map((cat) => {
    const count = LESSONS.filter((lesson) => lesson.category === cat).length;
    const link = document.createElement('a');
    link.className = 'topic-tile';
    link.href = `/lessons?cat=${cat}`;
    link.style.setProperty('--cat', `var(--cat-${cat})`);

    const badge = makeEl('span', 'topic-badge');
    badge.append(categoryIcon(cat));

    link.append(
      badge,
      makeEl('span', 'topic-name', categoryLabel(cat)),
      makeEl('span', 'topic-count', t('topic_count', { count }))
    );
    const item = document.createElement('li');
    item.append(link);
    return item;
  }));
}

function renderHome() {
  renderTopicGrid();
  const sorted = newestFirst();
  renderTopSlider(sorted.slice(0, SLIDE_COUNT));
  renderLatest(sorted.slice(1, 3));
  renderPopular();
  renderCategorySections();
}

function setupHome() {
  const search = $('#open-search');
  search.setAttribute('aria-label', t('search_open'));
  search.addEventListener('click', () => {
    navigate('/lessons');
    setTimeout(() => $('#lesson-search').focus(), 60);
  });
}

function setupNewsletter() {
  const form = $('#newsletter-form');
  const input = $('#newsletter-email');
  const msg = $('#newsletter-msg');

  storeGet(NEWSLETTER_KEY).then((saved) => {
    if (saved && !input.value) input.value = saved;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!isValidEmail(input.value)) {
      setMessage(msg, t('newsletter_error'), true);
      input.focus();
      return;
    }
    const saved = await storeSet(NEWSLETTER_KEY, input.value.trim());
    setMessage(msg, saved ? t('newsletter_success') : t('newsletter_error'), !saved);
  });
}

// ---------- lessons ----------

function renderLessonList() {
  const list = $('#lesson-list');
  const empty = $('#lesson-empty');
  const query = state.query.trim().toLowerCase();

  const matches = LESSONS.filter((lesson) => {
    if (state.cat !== 'all' && lesson.category !== state.cat) return false;
    if (!query) return true;
    return `${lesson.title} ${lesson.summary}`.toLowerCase().includes(query);
  });

  list.replaceChildren(...matches.map(lessonCard));
  empty.hidden = matches.length > 0;
}

function syncChips() {
  $$('#filter-chips .chip').forEach((chip) => {
    const active = chip.dataset.cat === state.cat;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  });
}

function setupLessonFilters() {
  $('#filter-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.cat = chip.dataset.cat;
    syncChips();
    renderLessonList();
  });

  $('#lesson-search').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderLessonList();
  });
}

function renderLesson(lesson) {
  document.title = `${lesson.title} | ${t('brand')}`;
  $('#lesson-cat').textContent = categoryLabel(lesson.category);
  $('#lesson-cat').style.color = `var(--cat-${lesson.category})`;
  $('#lesson-title-el').textContent = lesson.title;
  $('#lesson-meta').textContent = `${t('read_time', { minutes: lesson.minutes })} · ${t('lesson_updated', { date: formatDate(lesson.updated) })}`;
  $('#lesson-summary').textContent = lesson.summary;

  const body = $('#lesson-body');
  body.replaceChildren();
  lesson.sections.forEach((section) => {
    body.append(makeEl('h2', '', section.heading));
    section.paragraphs.forEach((text) => body.append(makeEl('p', '', text)));
  });

  const faq = $('#lesson-faq');
  faq.replaceChildren();
  lesson.faq.forEach((item) => {
    const wrap = makeEl('div', 'faq-item');
    wrap.append(makeEl('h3', '', item.q), makeEl('p', '', item.a));
    faq.append(wrap);
  });
}

// ---------- contact ----------

function setupContact() {
  const form = $('#contact-form');
  const fields = {
    name: $('#contact-name'),
    email: $('#contact-email'),
    message: $('#contact-message'),
  };
  const msg = $('#contact-msg');

  const errorFor = (key) => $(`[data-error-for="contact-${key}"]`);

  const validate = () => {
    const errors = {
      name: fields.name.value.trim() ? '' : t('contact_error_name'),
      email: isValidEmail(fields.email.value) ? '' : t('contact_error_email'),
      message: fields.message.value.trim() ? '' : t('contact_error_message'),
    };
    Object.entries(errors).forEach(([key, text]) => {
      errorFor(key).textContent = text;
      fields[key].setAttribute('aria-invalid', String(Boolean(text)));
    });
    return Object.values(errors).every((text) => !text);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      const firstBad = Object.keys(fields).find((key) => fields[key].getAttribute('aria-invalid') === 'true');
      if (firstBad) fields[firstBad].focus();
      setMessage(msg, '', false);
      return;
    }
    const subject = encodeURIComponent(`${t('brand')}: ${fields.name.value.trim()}`);
    const body = encodeURIComponent(
      `${fields.message.value.trim()}\n\n— ${fields.name.value.trim()} (${fields.email.value.trim()})`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setMessage(msg, t('contact_success'));
  });

  $('#contact-direct').textContent = t('contact_direct', { email: CONTACT_EMAIL });
}

function setupLinks() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href]');
    if (!link || link.target || link.hasAttribute('download')) return;
    const href = link.getAttribute('href');
    if (!href.startsWith('/')) return;
    e.preventDefault();
    navigate(href);
  });
}

// ---------- boot ----------

async function init() {
  await loadCatalog();
  applyStaticTranslations();
  renderHome();
  setupHome();
  setupTopSlider();
  setupPopular();
  setupNewsletter();
  setupLessonFilters();
  setupContact();
  window.addEventListener('popstate', route);
  setupLinks();
  route();
}

init();
