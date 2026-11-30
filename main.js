import { GUIDES } from './guides.js';
import { initDebt } from './debt.js';
import { initGoals } from './goals.js';

const t = (key, values) => window.miniappI18n?.t(key, values) ?? key;

const STORAGE_KEY = 'cryptofolio-holdings';
const CALC_KEY = 'cryptofolio-calculator';

const els = {};
const state = { holdings: [], editingId: null, activeGuide: null };

const fmtUsd = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(n || 0);
const fmtAmount = (n) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 6 }).format(n || 0);
const fmtPct = (n) => `${n >= 0 ? '+' : ''}${n.toFixed(2)}%`;

const COINGECKO_IDS = {
  BTC: 'bitcoin', ETH: 'ethereum', SOL: 'solana', BNB: 'binancecoin',
  XRP: 'ripple', ADA: 'cardano', DOGE: 'dogecoin', AVAX: 'avalanche-2',
  DOT: 'polkadot', LINK: 'chainlink', MATIC: 'matic-network', POL: 'polygon-ecosystem-token',
  UNI: 'uniswap', ATOM: 'cosmos', LTC: 'litecoin', NEAR: 'near', ARB: 'arbitrum', OP: 'optimism',
  INJ: 'injective-protocol', SUI: 'sui', SEI: 'sei-network', APT: 'aptos',
  FIL: 'filecoin', ALGO: 'algorand', VET: 'vechain', TRX: 'tron', TON: 'the-open-network'
};

function coinGeckoId(symbol) {
  const key = (symbol || '').toUpperCase();
  return COINGECKO_IDS[key] || key.toLowerCase();
}

function collectElements() {
  [
    'nav-portfolio', 'nav-calculator', 'nav-debt', 'nav-goals', 'nav-guides',
    'tab-portfolio', 'tab-calculator', 'tab-debt', 'tab-goals', 'tab-guides', 'tab-guide-detail',
    'refreshPricesButton', 'refreshLabel', 'addHoldingButton', 'lastUpdated',
    'totalValue', 'totalPnl', 'totalPnlPct', 'holdingsCount',
    'holdingForm', 'holdingFormTitle', 'fieldName', 'fieldSymbol', 'fieldAmount',
    'fieldBuyPrice', 'fieldCurrentPrice', 'formError', 'saveHoldingButton',
    'cancelFormButton', 'statusLine', 'holdingsList', 'emptyState',
    'calcForm', 'calcPrincipal', 'calcMonthly', 'calcRate', 'calcYears',
    'calcFutureValue', 'calcContributions', 'calcInterest',
    'guidesGrid', 'guideDetailTitle', 'guideMeta', 'guideBody', 'guideBackButton'
    , 'heroTrackButton', 'heroGuidesButton', 'heroStatHoldings', 'heroStatValue', 'heroStatGuides'
    , 'nav-about', 'tab-about', 'tab-privacy', 'tab-terms', 'tab-contact',
    'contactForm', 'contactName', 'contactEmail', 'contactMessage', 'contactError', 'contactStatus',
    , 'footerAboutButton', 'footerContactButton', 'footerPrivacyButton', 'footerTermsButton'
  ].forEach((id) => { els[id] = document.getElementById(id); });
}

function uid() {
  return `h-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function seedHoldings() {
  return [
    { id: uid(), name: 'Bitcoin', symbol: 'BTC', amount: 0.35, buyPrice: 42000, currentPrice: 97500 },
    { id: uid(), name: 'Ethereum', symbol: 'ETH', amount: 2.4, buyPrice: 2200, currentPrice: 3400 },
    { id: uid(), name: 'Solana', symbol: 'SOL', amount: 18, buyPrice: 95, currentPrice: 165 }
  ];
}

async function loadHoldings() {
  try {
    const raw = await window.miniappsAI?.storage?.getItem(STORAGE_KEY);
    if (raw === null || raw === undefined) {
      state.holdings = seedHoldings();
      await saveHoldings();
      return;
    }
    const parsed = JSON.parse(raw);
    state.holdings = Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    state.holdings = [];
  }
}

async function saveHoldings() {
  try {
    await window.miniappsAI?.storage?.setItem(STORAGE_KEY, JSON.stringify(state.holdings));
  } catch (error) {
    showStatus(t('status.saveFailed'), true);
  }
}

async function loadCalculator() {
  try {
    const raw = await window.miniappsAI?.storage?.getItem(CALC_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.principal != null) els['calcPrincipal'].value = saved.principal;
    if (saved.monthly != null) els['calcMonthly'].value = saved.monthly;
    if (saved.rate != null) els['calcRate'].value = saved.rate;
    if (saved.years != null) els['calcYears'].value = saved.years;
  } catch (error) { /* ignore */ }
}

async function saveCalculator() {
  try {
    await window.miniappsAI?.storage?.setItem(CALC_KEY, JSON.stringify({
      principal: els['calcPrincipal'].value,
      monthly: els['calcMonthly'].value,
      rate: els['calcRate'].value,
      years: els['calcYears'].value
    }));
  } catch (error) { /* ignore */ }
}

function showStatus(message, isError = false) {
  const line = els['statusLine'];
  if (!line) return;
  line.textContent = message;
  line.classList.toggle('error', isError);
  line.hidden = false;
  window.clearTimeout(showStatus.timer);
  showStatus.timer = window.setTimeout(() => { line.hidden = true; }, 4200);
}

function setTab(name) {
  const isPortfolio = name === 'portfolio';
  const isCalculator = name === 'calculator';
  const isDebt = name === 'debt';
  const isGoals = name === 'goals';
  const isGuides = name === 'guides';
  const isGuideDetail = name === 'guide-detail';
  const isAbout = name === 'about';
  const isPrivacy = name === 'privacy';
  const isTerms = name === 'terms';
  const isContact = name === 'contact';

  els['tab-portfolio'].hidden = !isPortfolio;
  els['tab-calculator'].hidden = !isCalculator;
  els['tab-debt'].hidden = !isDebt;
  els['tab-goals'].hidden = !isGoals;
  els['tab-guides'].hidden = !isGuides;
  els['tab-guide-detail'].hidden = !isGuideDetail;
  els['tab-about'].hidden = !isAbout;
  els['tab-privacy'].hidden = !isPrivacy;
  els['tab-terms'].hidden = !isTerms;
  els['tab-contact'].hidden = !isContact;

  const active = isGuideDetail ? 'guides' : (isAbout || isContact || isPrivacy || isTerms ? 'about' : name);
  els['nav-portfolio'].classList.toggle('is-active', active === 'portfolio');
  els['nav-calculator'].classList.toggle('is-active', active === 'calculator');
  els['nav-debt'].classList.toggle('is-active', active === 'debt');
  els['nav-goals'].classList.toggle('is-active', active === 'goals');
  els['nav-guides'].classList.toggle('is-active', active === 'guides');
  els['nav-about'].classList.toggle('is-active', active === 'about');
  els['nav-portfolio'].setAttribute('aria-selected', String(active === 'portfolio'));
  els['nav-calculator'].setAttribute('aria-selected', String(active === 'calculator'));
  els['nav-debt'].setAttribute('aria-selected', String(active === 'debt'));
  els['nav-goals'].setAttribute('aria-selected', String(active === 'goals'));
  els['nav-guides'].setAttribute('aria-selected', String(active === 'guides'));
  els['nav-about'].setAttribute('aria-selected', String(active === 'about'));
}

function computeSummary() {
  let value = 0, cost = 0;
  for (const h of state.holdings) {
    value += h.amount * h.currentPrice;
    cost += h.amount * h.buyPrice;
  }
  const pnl = value - cost;
  const pct = cost > 0 ? (pnl / cost) * 100 : 0;
  return { value, pnl, pct, cost };
}

function renderSummary() {
  const { value, pnl, pct } = computeSummary();
  els['totalValue'].textContent = fmtUsd(value);
  els['totalPnl'].textContent = `${pnl >= 0 ? '+' : '−'}${fmtUsd(Math.abs(pnl))}`;
  els['totalPnl'].style.color = pnl >= 0 ? 'var(--green)' : 'var(--red)';
  els['totalPnlPct'].textContent = fmtPct(pct);
  els['totalPnlPct'].className = `summary-sub ${pnl >= 0 ? 'positive' : 'negative'}`;
  els['holdingsCount'].textContent = String(state.holdings.length);
}

function renderHoldings() {
  const list = els['holdingsList'];
  list.innerHTML = '';
  els['emptyState'].hidden = state.holdings.length > 0;

  for (const h of state.holdings) {
    const value = h.amount * h.currentPrice;
    const cost = h.amount * h.buyPrice;
    const pnl = value - cost;
    const pct = cost > 0 ? (pnl / cost) * 100 : 0;
    const li = document.createElement('li');
    li.className = 'holding-card';

    const main = document.createElement('div');
    main.className = 'holding-main';

    const badge = document.createElement('span');
    badge.className = 'holding-badge';
    badge.textContent = (h.symbol || '?').slice(0, 4).toUpperCase();

    const text = document.createElement('div');
    const name = document.createElement('p');
    name.className = 'holding-name';
    name.textContent = h.name || h.symbol || '—';
    const meta = document.createElement('p');
    meta.className = 'holding-meta';
    meta.textContent = `${fmtAmount(h.amount)} ${(h.symbol || '').toUpperCase()} · ${fmtUsd(h.currentPrice)}/${(h.symbol || '').toUpperCase()}`;
    text.append(name, meta);
    main.append(badge, text);

    const right = document.createElement('div');
    right.className = 'holding-right';
    const val = document.createElement('p');
    val.className = 'holding-value';
    val.textContent = fmtUsd(value);
    const pnlEl = document.createElement('p');
    pnlEl.className = `holding-pnl ${pnl >= 0 ? 'positive' : 'negative'}`;
    pnlEl.textContent = `${pnl >= 0 ? '+' : '−'}${fmtUsd(Math.abs(pnl))} (${fmtPct(pct)})`;
    const actions = document.createElement('div');
    actions.className = 'holding-actions';
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'icon-button';
    editBtn.textContent = t('actions.edit');
    editBtn.setAttribute('aria-label', t('actions.editAria', { name: h.name || h.symbol }));
    editBtn.addEventListener('click', () => startEdit(h.id));
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'icon-button danger';
    deleteBtn.textContent = t('actions.delete');
    deleteBtn.setAttribute('aria-label', t('actions.deleteAria', { name: h.name || h.symbol }));
    deleteBtn.addEventListener('click', () => deleteHolding(h.id));
    actions.append(editBtn, deleteBtn);
    right.append(val, pnlEl, actions);

    li.append(main, right);
    list.appendChild(li);
  }
}

function render() {
  renderSummary();
  renderHoldings();
  renderHeroStats();
}

function renderHeroStats() {
  const { value } = computeSummary();
  if (els['heroStatHoldings']) els['heroStatHoldings'].textContent = String(state.holdings.length);
  if (els['heroStatValue']) els['heroStatValue'].textContent = fmtUsd(value);
  if (els['heroStatGuides']) els['heroStatGuides'].textContent = String(GUIDES.length);
}

function openForm(mode) {
  els['holdingForm'].hidden = false;
  els['formError'].hidden = true;
  if (mode === 'add') {
    state.editingId = null;
    els['holdingFormTitle'].textContent = t('form.titleAdd');
    els['saveHoldingButton'].textContent = t('form.save');
    els['fieldName'].value = '';
    els['fieldSymbol'].value = '';
    els['fieldAmount'].value = '';
    els['fieldBuyPrice'].value = '';
    els['fieldCurrentPrice'].value = '';
    els['fieldName'].focus();
  }
}

function startEdit(id) {
  const h = state.holdings.find((x) => x.id === id);
  if (!h) return;
  state.editingId = id;
  openForm('edit');
  els['holdingFormTitle'].textContent = t('form.titleEdit');
  els['saveHoldingButton'].textContent = t('form.update');
  els['fieldName'].value = h.name;
  els['fieldSymbol'].value = h.symbol;
  els['fieldAmount'].value = h.amount;
  els['fieldBuyPrice'].value = h.buyPrice;
  els['fieldCurrentPrice'].value = h.currentPrice;
  els['fieldName'].focus();
}

function closeForm() {
  els['holdingForm'].hidden = true;
  state.editingId = null;
}

function showFormError(message) {
  els['formError'].textContent = message;
  els['formError'].hidden = false;
}

async function deleteHolding(id) {
  state.holdings = state.holdings.filter((h) => h.id !== id);
  await saveHoldings();
  render();
  showStatus(t('status.deleted'));
}

function validateHolding(name, symbol, amount, buyPrice, currentPrice) {
  if (!name) return t('form.errorName');
  if (!symbol) return t('form.errorSymbol');
  if (!Number.isFinite(amount) || amount <= 0) return t('form.errorAmount');
  if (!Number.isFinite(buyPrice) || buyPrice < 0) return t('form.errorBuy');
  if (!Number.isFinite(currentPrice) || currentPrice < 0) return t('form.errorCurrent');
  return null;
}

function updateLastUpdated() {
  if (!els['lastUpdated']) return;
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  els['lastUpdated'].textContent = t('status.lastUpdated', { time });
}

async function refreshPrices({ silent = false } = {}) {
  els['refreshPricesButton'].disabled = true;
  els['refreshLabel'].textContent = t('actions.refreshing');
  try {
    const ids = [...new Set(state.holdings.map((h) => coinGeckoId(h.symbol)))];
    if (!ids.length) { if (!silent) showStatus(t('status.noHoldings'), true); return; }
    const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(ids.join(','))}&vs_currencies=usd`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    let updated = 0;
    for (const h of state.holdings) {
      const key = coinGeckoId(h.symbol);
      if (data[key] && typeof data[key].usd === 'number') {
        h.currentPrice = data[key].usd;
        updated++;
      }
    }
    if (updated === 0) throw new Error('no prices');
    await saveHoldings();
    render();
    updateLastUpdated();
    if (!silent) showStatus(t('status.pricesUpdated', { count: updated }));
  } catch (error) {
    if (!silent) showStatus(t('status.pricesFailed'), true);
  } finally {
    els['refreshPricesButton'].disabled = false;
    els['refreshLabel'].textContent = t('actions.refreshPrices');
  }
}

const AUTO_REFRESH_MS = 5 * 60 * 1000;
let autoRefreshTimer = null;

function scheduleAutoRefresh() {
  if (autoRefreshTimer) window.clearTimeout(autoRefreshTimer);
  autoRefreshTimer = window.setTimeout(async () => {
    if (document.visibilityState === 'visible') {
      await refreshPrices({ silent: true });
    }
    scheduleAutoRefresh();
  }, AUTO_REFRESH_MS);
}

function startAutoRefresh() {
  scheduleAutoRefresh();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      // Refresh sooner when user returns to the tab
      if (autoRefreshTimer) window.clearTimeout(autoRefreshTimer);
      scheduleAutoRefresh();
    }
  });
}

function computeCalculator() {
  const principal = Math.max(0, parseFloat(els['calcPrincipal'].value) || 0);
  const monthly = Math.max(0, parseFloat(els['calcMonthly'].value) || 0);
  const rate = Math.max(0, parseFloat(els['calcRate'].value) || 0);
  const years = Math.max(1, parseFloat(els['calcYears'].value) || 1);
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const futureValue = monthlyRate > 0
    ? principal * Math.pow(1 + monthlyRate, months) + monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
    : principal + monthly * months;
  const contributions = principal + monthly * months;
  const interest = futureValue - contributions;
  els['calcFutureValue'].textContent = fmtUsd(futureValue);
  els['calcContributions'].textContent = fmtUsd(contributions);
  els['calcInterest'].textContent = fmtUsd(interest);
}

function renderGuides() {
  const grid = els['guidesGrid'];
  grid.innerHTML = '';
  for (const guide of GUIDES) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'guide-card';
    card.setAttribute('aria-label', t('guides.openAria', { title: guide.title }));

    const icon = document.createElement('span');
    icon.className = 'guide-icon';
    icon.textContent = guide.icon;

    const body = document.createElement('span');
    body.className = 'guide-card-body';

    const title = document.createElement('span');
    title.className = 'guide-card-title';
    title.textContent = guide.title;

    const summary = document.createElement('span');
    summary.className = 'guide-card-summary';
    summary.textContent = guide.summary;

    const meta = document.createElement('span');
    meta.className = 'guide-card-meta';
    meta.textContent = guide.readTime;

    body.append(title, summary, meta);
    card.append(icon, body);
    card.addEventListener('click', () => openGuide(guide.id));
    grid.appendChild(card);
  }
}

function openGuide(id) {
  const guide = GUIDES.find((g) => g.id === id);
  if (!guide) return;
  state.activeGuide = guide;

  els['guideDetailTitle'].textContent = guide.title;
  const metaParts = [guide.readTime];
  if (guide.published) metaParts.push(t('guides.published', { date: guide.published }));
  if (guide.updated) metaParts.push(t('guides.updated', { date: guide.updated }));
  if (guide.source) metaParts.push(t('guides.source', { source: guide.source }));
  els['guideMeta'].textContent = metaParts.join(' · ');

  const body = els['guideBody'];
  body.innerHTML = '';
  if (Array.isArray(guide.stats) && guide.stats.length) {
    const stats = document.createElement('dl');
    stats.className = 'guide-stats';
    for (const s of guide.stats) {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      dt.textContent = s.label;
      const dd = document.createElement('dd');
      dd.textContent = s.value;
      row.append(dt, dd);
      stats.appendChild(row);
    }
    body.appendChild(stats);
  }
  for (const section of guide.sections) {
    const h2 = document.createElement('h2');
    h2.textContent = section.heading;
    const p = document.createElement('p');
    p.textContent = section.body;
    body.append(h2, p);
  }
  if (Array.isArray(guide.faq) && guide.faq.length) {
    const faqHeading = document.createElement('h2');
    faqHeading.textContent = t('guides.faqHeading');
    body.appendChild(faqHeading);
    for (const item of guide.faq) {
      const faqItem = document.createElement('div');
      faqItem.className = 'guide-faq-item';
      const q = document.createElement('p');
      q.className = 'guide-faq-q';
      q.textContent = item.q;
      const a = document.createElement('p');
      a.className = 'guide-faq-a';
      a.textContent = item.a;
      faqItem.append(q, a);
      body.appendChild(faqItem);
    }
  }

  setTab('guide-detail');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function wireEvents() {
  els['nav-portfolio'].addEventListener('click', () => setTab('portfolio'));
  els['nav-calculator'].addEventListener('click', () => setTab('calculator'));
  els['nav-debt'].addEventListener('click', () => setTab('debt'));
  els['nav-goals'].addEventListener('click', () => setTab('goals'));
  els['nav-guides'].addEventListener('click', () => setTab('guides'));
  els['nav-about'].addEventListener('click', () => setTab('about'));

  els['guideBackButton'].addEventListener('click', () => setTab('guides'));
  els['footerAboutButton'].addEventListener('click', () => setTab('about'));
  els['footerContactButton'].addEventListener('click', () => setTab('contact'));
  els['footerPrivacyButton'].addEventListener('click', () => setTab('privacy'));
  els['footerTermsButton'].addEventListener('click', () => setTab('terms'));

  els['addHoldingButton'].addEventListener('click', () => openForm('add'));
  els['cancelFormButton'].addEventListener('click', closeForm);

  els['heroTrackButton'].addEventListener('click', () => setTab('portfolio'));
  els['heroGuidesButton'].addEventListener('click', () => setTab('guides'));

  els['contactForm'].addEventListener('submit', (event) => {
    event.preventDefault();
    const name = els['contactName'].value.trim();
    const email = els['contactEmail'].value.trim();
    const message = els['contactMessage'].value.trim();
    els['contactError'].hidden = true;
    els['contactStatus'].hidden = true;
    if (!name) { els['contactError'].textContent = t('contact.errorName'); els['contactError'].hidden = false; return; }
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { els['contactError'].textContent = t('contact.errorEmail'); els['contactError'].hidden = false; return; }
    if (!message) { els['contactError'].textContent = t('contact.errorMessage'); els['contactError'].hidden = false; return; }
    const mailto = `mailto:cryptoku@gmail.com?subject=${encodeURIComponent(`[CryptoFolio] ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;
    els['contactStatus'].textContent = t('contact.success');
    els['contactStatus'].hidden = false;
    els['contactForm'].reset();
    window.clearTimeout(els['contactStatus']._timer);
    els['contactStatus']._timer = window.setTimeout(() => { els['contactStatus'].hidden = true; }, 5000);
  });

  els['holdingForm'].addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = els['fieldName'].value.trim();
    const symbol = els['fieldSymbol'].value.trim().toUpperCase();
    const amount = parseFloat(els['fieldAmount'].value);
    const buyPrice = parseFloat(els['fieldBuyPrice'].value);
    const currentPrice = parseFloat(els['fieldCurrentPrice'].value);
    const error = validateHolding(name, symbol, amount, buyPrice, currentPrice);
    if (error) { showFormError(error); return; }
    els['formError'].hidden = true;

    if (state.editingId) {
      const h = state.holdings.find((x) => x.id === state.editingId);
      if (h) Object.assign(h, { name, symbol, amount, buyPrice, currentPrice });
    } else {
      state.holdings.push({ id: uid(), name, symbol, amount, buyPrice, currentPrice });
    }
    await saveHoldings();
    closeForm();
    render();
    showStatus(t('status.saved'));
  });

  els['refreshPricesButton'].addEventListener('click', () => refreshPrices());

  ['calcPrincipal', 'calcMonthly', 'calcRate', 'calcYears'].forEach((id) => {
    els[id].addEventListener('input', () => { computeCalculator(); saveCalculator(); });
  });
}

async function init() {
  collectElements();
  wireEvents();
  await loadHoldings();
  await loadCalculator();
  render();
  computeCalculator();
  renderGuides();
  await initDebt();
  await initGoals();
  updateLastUpdated();
  startAutoRefresh();
  revealAdSlot();
}

function revealAdSlot() {
  const slot = document.getElementById('adSlot');
  if (!slot) return;
  const ins = slot.querySelector('ins.adsbygoogle');
  if (!ins) return;
  // Reveal the slot only once AdSense has filled it; otherwise keep hidden
  const observer = new MutationObserver(() => {
    if (ins.getAttribute('data-ad-status') === 'filled' || ins.offsetHeight > 0) {
      slot.hidden = false;
      observer.disconnect();
    }
  });
  observer.observe(ins, { attributes: true, childList: true, subtree: true });
  // Safety: hide after a short delay if AdSense never fills (e.g. sandbox preview)
  window.setTimeout(() => {
    if (!slot.hidden) return;
    if (!ins.getAttribute('data-ad-status')) slot.hidden = true;
  }, 3000);
}

init();
