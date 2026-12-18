import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_PORTFOLIO_CONFIG,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import {
  buildMailtoHref,
  countSkillsByLevel,
  filterProjects,
  filterSkillCategories,
  isConfiguredExternalUrl,
  isValidEmailAddress,
  validateContactForm,
} from './portfolioLogic';

test('countSkillsByLevel tallies working and foundational skills accurately', () => {
  const counts = countSkillsByLevel(SKILL_CATEGORIES);
  assert.equal(counts.total, counts.working + counts.foundational);
  assert.ok(counts.working > 0);
  assert.ok(counts.foundational > 0);
});

test('filterSkillCategories returns only matching skill level and drops empty categories', () => {
  const workingOnly = filterSkillCategories(SKILL_CATEGORIES, 'working');
  assert.equal(
    workingOnly.some((cat) => cat.id === 'backend'),
    false,
  );
  assert.equal(
    workingOnly.some((cat) => cat.id === 'rag'),
    false,
  );
  for (const cat of workingOnly) {
    assert.ok(cat.skills.every((s) => s.level === 'working'));
  }

  const foundationalOnly = filterSkillCategories(SKILL_CATEGORIES, 'foundational');
  for (const cat of foundationalOnly) {
    assert.ok(cat.skills.every((s) => s.level === 'foundational'));
  }
});

test('filterProjects filters by group cleanly', () => {
  const all = filterProjects(INITIAL_PORTFOLIO_CONFIG.projects, 'all');
  assert.equal(all.length, 4);

  const ai = filterProjects(INITIAL_PORTFOLIO_CONFIG.projects, 'ai-genai');
  assert.deepEqual(
    ai.map((p) => p.id),
    ['freightiq', 'build2defend'],
  );

  const data = filterProjects(INITIAL_PORTFOLIO_CONFIG.projects, 'data-analytics');
  assert.deepEqual(
    data.map((p) => p.id),
    ['electricity-consumption'],
  );

  const algo = filterProjects(INITIAL_PORTFOLIO_CONFIG.projects, 'algorithms');
  assert.deepEqual(
    algo.map((p) => p.id),
    ['huffman-compression'],
  );
});

test('isConfiguredExternalUrl accepts valid http/https URLs and rejects empty/invalid inputs', () => {
  assert.equal(isConfiguredExternalUrl(''), false);
  assert.equal(isConfiguredExternalUrl('   '), false);
  assert.equal(isConfiguredExternalUrl('github.com/sahana'), false);
  assert.equal(isConfiguredExternalUrl('javascript:alert(1)'), false);
  assert.equal(isConfiguredExternalUrl('https://github.com/example/repo'), true);
  assert.equal(isConfiguredExternalUrl('http://localhost:3000/demo'), true);
});

test('validateContactForm detects missing or invalid fields and passes valid submission', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Recruiter',
    email: 'not-an-email',
    subject: 'AI Intern',
    message: 'We would love to connect regarding an internship.',
  });
  assert.equal(badEmailErrors.name, undefined);
  assert.ok(badEmailErrors.email);

  const validErrors = validateContactForm({
    name: 'Alex Chen',
    email: 'alex@company.com',
    subject: 'Summer AI Internship',
    message: 'Hi Sahana, we reviewed FreightIQ and would like to chat.',
  });
  assert.deepEqual(validErrors, {});
});

test('isValidEmailAddress and buildMailtoHref handle configured and unconfigured emails', () => {
  assert.equal(isValidEmailAddress(''), false);
  assert.equal(isValidEmailAddress('sahana@example.com'), true);

  assert.equal(
    buildMailtoHref('', {
      name: 'Alex',
      email: 'alex@example.com',
      subject: 'Hello',
      message: 'Testing message content',
    }),
    null,
  );

  const href = buildMailtoHref('sahana@example.com', {
    name: 'Alex',
    email: 'alex@example.com',
    subject: 'Internship Inquiry',
    message: 'Let us connect soon.',
  });
  assert.ok(href?.startsWith('mailto:sahana@example.com?'));
  assert.ok(href?.includes('Internship+Inquiry'));
});

test('INITIAL_PORTFOLIO_CONFIG points directly to the provided PDF resume asset', () => {
  assert.equal(
    INITIAL_PORTFOLIO_CONFIG.profile.resumePdfPath,
    '/assets/aistudio/internship_cv_c66eb7af.pdf',
  );
  assert.ok(INITIAL_PORTFOLIO_CONFIG.profile.resumePdfPath.endsWith('.pdf'));
});
