// Line icons for categories and individual lessons. Static SVG markup only (no user content).
const CATEGORY_PATHS = {
  health: '<path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z"/><path d="M12 9v5M9.5 11.5h5"/>',
  life: '<path d="M12 3l7 3v5.5c0 4.6-3 7.9-7 9.5-4-1.6-7-4.9-7-9.5V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  auto: '<path d="M5 16v-4l2-5h10l2 5v4"/><path d="M3 16h18"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
  travel: '<path d="M3 12l18-7-7 18-2.5-7.5L3 12z"/><path d="M11.5 15.5L21 5"/>',
  claims: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 13l2 2 4-4"/>',
};

// One icon per lesson, keyed by lesson id. Lessons without an entry use their category icon.
const LESSON_PATHS = {
  'claim-denied-what-to-do': '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v4M12 18v.01"/>',
  'deductible-vs-out-of-pocket-max': '<circle cx="12" cy="12" r="8"/><path d="M9 15l6-6"/><circle cx="9.5" cy="9.5" r="1"/><circle cx="14.5" cy="14.5" r="1"/>',
  'term-vs-whole-life': '<path d="M7 3h10M7 21h10"/><path d="M8 3c0 4 8 5 8 9s-8 5-8 9"/><path d="M16 3c0 4-8 5-8 9s8 5 8 9"/>',
  'auto-liability-limits': '<path d="M4 20V8l8-4 8 4v12"/><path d="M4 12h16"/><path d="M9 20v-4h6v4"/>',
  'renters-insurance-basics': '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
  'travel-insurance-preexisting': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
  'read-explanation-of-benefits': '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  'hmo-vs-ppo': '<circle cx="12" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M12 8.5v4M12 12.5L6 15.5M12 12.5l6 3"/>',
  'how-much-life-insurance': '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2"/>',
  'comprehensive-vs-collision': '<path d="M12 3l9 9-9 9-9-9z"/><path d="M12 8l4 4-4 4-4-4z"/>',
  'homeowners-what-is-excluded': '<path d="M3 11l9-7 9 7"/><path d="M5.5 10v10h13V10"/><path d="M9 15h6"/>',
  'documenting-a-claim': '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8 13h8"/>',
  'dental-insurance-annual-maximums': '<path d="M8 3c-2.5 0-4 2-4 4.5 0 3 1.5 4 2 7 .4 2.5 1 6.5 2.5 6.5s1.5-4 2-4 .6 4 2 4 2.1-4 2.5-6.5c.5-3 2-4 2-7C17.5 5 16 3 13.5 3c-1.5 0-2 1-2.5 1S9.5 3 8 3z"/>',
  'long-term-disability-basics': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  'rental-car-coverage-decisions': '<path d="M20.6 13.4l-7.9 7.9a2 2 0 0 1-2.8 0L3.4 13.3a2 2 0 0 1 0-2.8l7.9-7.9 10.3 1.1z"/><circle cx="8.5" cy="8.5" r="1.5"/>',
  'flood-insurance-standard-policies-gap': '<path d="M3 9c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0"/><path d="M3 15c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0"/>',
  'health-open-enrollment-compare-plans': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
  'life-insurance-riders-explained': '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  'travel-medical-vs-trip-cancellation': '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M4 12h16"/>',
  'gap-insurance-car-loans': '<path d="M5 16v-4l2-5h10l2 5v4"/><path d="M3 16h18"/><path d="M12 3v3"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
  'copay-coinsurance-deductible-example': '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  'prescription-drug-tiers-formulary': '<rect x="8" y="3" width="8" height="18" rx="4"/><path d="M8 12h8"/>',
  'uninsured-underinsured-motorist': '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z"/><path d="M12 9v4M12 16v.01"/>',
  'how-auto-premiums-are-set': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  'actual-cash-value-vs-replacement-cost': '<path d="M3 11l9-7 9 7"/><path d="M5.5 10v10h13V10"/><path d="M12 13v4M10 15h4"/>',
  'homeowners-personal-property-inventory': '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M9 9v11"/>',
  'life-insurance-beneficiaries': '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 11l2 2 4-4"/>',
  'travel-insurance-cancel-for-any-reason': '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  'subrogation-when-insurer-recovers-costs': '<path d="M4 12h12M12 6l6 6-6 6"/><path d="M4 6v12"/>',
  'disputing-a-claim-settlement-appraisal': '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/><path d="M8 11h6"/>',
};

function buildIcon(paths) {
  const wrap = document.createElement('span');
  wrap.className = 'cat-icon';
  wrap.setAttribute('aria-hidden', 'true');
  const svg = `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  const template = document.createElement('template');
  template.innerHTML = svg;
  wrap.append(template.content);
  return wrap;
}

export function categoryIcon(cat) {
  return buildIcon(CATEGORY_PATHS[cat] ?? CATEGORY_PATHS.claims);
}

export function lessonIcon(lesson) {
  const paths = LESSON_PATHS[lesson?.id];
  return paths ? buildIcon(paths) : categoryIcon(lesson?.category);
}
