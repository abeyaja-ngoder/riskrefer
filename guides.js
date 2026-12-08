// Topic categories used for filters, badges, and sections.
// Articles live in category modules; this file combines them into one list.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, paragraphs: [] }], faq: [{ q, a }] }

import { HOME_GUIDES } from './guides-home.js';
import { AUTO_GUIDES } from './guides-auto.js';
import { HEALTH_GUIDES } from './guides-health.js';
import { LIFE_GUIDES } from './guides-life.js';
import { TRAVEL_CLAIMS_GUIDES } from './guides-travel-claims.js';

export const CATEGORIES = ['health', 'life', 'auto', 'home', 'travel', 'claims'];

export const LESSONS = [
  ...HOME_GUIDES,
  ...AUTO_GUIDES,
  ...HEALTH_GUIDES,
  ...LIFE_GUIDES,
  ...TRAVEL_CLAIMS_GUIDES,
];
