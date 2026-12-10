import test from 'node:test';
import assert from 'node:assert/strict';
import { parseMathSegments } from './mathParser';
import {
  computeChapterMastery,
  computeScoreSummary,
  filterUnitsBySubject,
  getMasteredUnits,
  getWeakUnits,
  gradeCuetOption,
  searchCurriculumUnits,
} from './scoring';
import { ALL_PRACTICE_QUESTIONS, LEARNING_UNITS } from '../data/seedCurriculum';

test('parseMathSegments separates inline, display, and escaped dollar prose', () => {
  const input = 'Cost is \\$5 while $E = mc^2$ and $$\\Phi_E = \\frac{q}{\\varepsilon_0}$$ end.';
  const segments = parseMathSegments(input);
  assert.deepEqual(segments, [
    { type: 'text', content: 'Cost is $5 while ' },
    { type: 'inline', content: 'E = mc^2' },
    { type: 'text', content: ' and ' },
    { type: 'display', content: '\\Phi_E = \\frac{q}{\\varepsilon_0}' },
    { type: 'text', content: ' end.' },
  ]);
});

test('gradeCuetOption enforces +5 correct and -1 incorrect CUET marking scheme', () => {
  assert.deepEqual(gradeCuetOption(2, 2), { isCorrect: true, marksDelta: 5 });
  assert.deepEqual(gradeCuetOption(0, 2), { isCorrect: false, marksDelta: -1 });
});

test('computeScoreSummary calculates net marks and accuracy accurately', () => {
  const summary = computeScoreSummary([
    { questionId: 'q1', selectedIndex: 1, isCorrect: true, marksDelta: 5, timestamp: 1 },
    { questionId: 'q2', selectedIndex: 0, isCorrect: false, marksDelta: -1, timestamp: 2 },
    { questionId: 'q3', selectedIndex: 2, isCorrect: true, marksDelta: 5, timestamp: 3 },
  ]);
  assert.equal(summary.attemptedCount, 3);
  assert.equal(summary.correctCount, 2);
  assert.equal(summary.incorrectCount, 1);
  assert.equal(summary.netMarks, 9);
  assert.equal(summary.maxPossibleMarks, 15);
  assert.equal(summary.accuracyPercent, 67);
});

test('curriculum seed integrity: 8 sequential learning units and 16 practice questions', () => {
  assert.equal(LEARNING_UNITS.length, 8);
  assert.equal(ALL_PRACTICE_QUESTIONS.length, 16);
  assert.equal(filterUnitsBySubject(LEARNING_UNITS, 'physics').length, 6);
  assert.equal(filterUnitsBySubject(LEARNING_UNITS, 'mathematics').length, 2);
  for (const unit of LEARNING_UNITS) {
    assert.equal(unit.quickCheck.options.length, 4);
    assert.ok(unit.quickCheck.correctIndex >= 0 && unit.quickCheck.correctIndex <= 3);
  }
});

test('computeChapterMastery, getWeakUnits, and getMasteredUnits track progress', () => {
  const u1 = LEARNING_UNITS[0];
  const u2 = LEARNING_UNITS[1];
  const mastery = computeChapterMastery('ch-electric-charges', LEARNING_UNITS, {
    completedUnitIds: [u1.id, u2.id],
    quickCheckAttempts: {
      [u1.quickCheck.id]: {
        questionId: u1.quickCheck.id,
        selectedIndex: u1.quickCheck.correctIndex,
        isCorrect: true,
        marksDelta: 5,
        timestamp: 1,
      },
    },
  });
  // 4 units in chapter: (2 completed + 1 correct check) / 8 = 37.5 -> 38%
  assert.equal(mastery.totalUnits, 4);
  assert.equal(mastery.completedCount, 2);
  assert.equal(mastery.masteryPercent, 38);

  const weak = getWeakUnits(LEARNING_UNITS, [u2.quickCheck.id], ALL_PRACTICE_QUESTIONS);
  assert.equal(weak.length, 1);
  assert.equal(weak[0].slug, u2.slug);

  const mastered = getMasteredUnits(LEARNING_UNITS, {
    completedUnitIds: [u1.id],
    quickCheckAttempts: {
      [u1.quickCheck.id]: {
        questionId: u1.quickCheck.id,
        selectedIndex: u1.quickCheck.correctIndex,
        isCorrect: true,
        marksDelta: 5,
        timestamp: 1,
      },
    },
    wrongQuestionIds: [],
  });
  assert.equal(mastered.length, 1);
  assert.equal(mastered[0].id, u1.id);
});

test('searchCurriculumUnits matches titles, topics, and chapters case-insensitively', () => {
  const gaussMatches = searchCurriculumUnits(LEARNING_UNITS, 'gauss');
  assert.equal(gaussMatches.length, 1);
  assert.equal(gaussMatches[0].slug, 'gauss-law-symmetry-applications');

  const matrixMatches = searchCurriculumUnits(LEARNING_UNITS, 'adjoint');
  assert.equal(matrixMatches.length, 1);
  assert.equal(matrixMatches[0].slug, 'adjoint-inverse-shortcuts');
});
