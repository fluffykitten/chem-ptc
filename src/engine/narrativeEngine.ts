import { HABIT_CRITERIA } from '../data/presets';
import {
  ChemistryUnit,
  GeneratedProfileCopy,
  HabitCriterionDefinition,
  HabitLevel,
  MasteryLevel,
  Pronouns,
  StudentProfile,
} from '../types/chemistry';

interface PronounForms {
  subject: string;
  object: string;
  possessive: string;
  reflexive: string;
  isPluralVerb: boolean;
}

function getPronounForms(pronouns: Pronouns): PronounForms {
  switch (pronouns) {
    case 'she/her':
      return {
        subject: 'she',
        object: 'her',
        possessive: 'her',
        reflexive: 'herself',
        isPluralVerb: false,
      };
    case 'he/him':
      return {
        subject: 'he',
        object: 'him',
        possessive: 'his',
        reflexive: 'himself',
        isPluralVerb: false,
      };
    case 'they/them':
    default:
      return {
        subject: 'they',
        object: 'them',
        possessive: 'their',
        reflexive: 'themself',
        isPluralVerb: true,
      };
  }
}

/** Deterministic FNV-1a 32-bit hash for stable per-student phrasing */
function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pickVariant<T>(items: T[], seed: number, salt: number): T {
  const index = (seed + salt * 2654435761) % items.length;
  return items[Math.abs(index) % items.length];
}

function capitalizeFirst(text: string): string {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function ensurePeriod(sentence: string): string {
  const trimmed = sentence.trim();
  if (!trimmed) return '';
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function interpolateTemplate(
  template: string,
  student: StudentProfile,
  forms: PronounForms
): string {
  return template
    .replace(/\{firstName\}/g, student.firstName)
    .replace(/\{lastName\}/g, student.lastName)
    .replace(/\{subject\}/g, forms.subject)
    .replace(/\{object\}/g, forms.object)
    .replace(/\{possessive\}/g, forms.possessive)
    .replace(/\{reflexive\}/g, forms.reflexive)
    .replace(/\{isAre\}/g, forms.isPluralVerb ? 'are' : 'is')
    .replace(/\{hasHave\}/g, forms.isPluralVerb ? 'have' : 'has')
    .replace(/\{s\}/g, forms.isPluralVerb ? '' : 's');
}

function buildAcademicSummary(
  student: StudentProfile,
  units: ChemistryUnit[],
  forms: PronounForms,
  seed: number
): string {
  if (units.length === 0) {
    return `${student.firstName} is building foundational understanding across chemistry investigations and class discussions.`;
  }

  const levels = units.map((unit) => ({
    unit,
    level: (student.unitMastery[unit.id] ?? 2) as MasteryLevel,
  }));

  const exemplary = levels.filter((u) => u.level === 4).map((u) => u.unit.name);
  const proficient = levels.filter((u) => u.level === 3).map((u) => u.unit.name);
  const developing = levels.filter((u) => u.level === 2).map((u) => u.unit.name);
  const emerging = levels.filter((u) => u.level === 1).map((u) => u.unit.name);

  const highUnits = [...exemplary, ...proficient];
  const growthUnits = [...emerging, ...developing];

  if (exemplary.length === units.length) {
    return pickVariant(
      [
        `${student.firstName} demonstrates exemplary command across every chemistry unit covered so far, connecting particle models, quantitative setups, and laboratory evidence independently.`,
        `Across all current chemistry units, ${student.firstName} consistently reaches exemplary mastery, applying chemical principles smoothly to unfamiliar scenarios.`,
        `${student.firstName} shows deep, self-reliant mastery throughout all units, bridging abstract molecular theory with precise bench work.`,
      ],
      seed,
      11
    );
  }

  if (highUnits.length > 0 && growthUnits.length > 0) {
    const strongPart =
      exemplary.length > 0
        ? pickVariant(
            [
              `${student.firstName} shows standout command in ${formatList(exemplary)}`,
              `In ${formatList(exemplary)}, ${student.firstName} demonstrates exemplary mastery`,
              `${student.firstName} has built strong confidence and depth in ${formatList(exemplary)}`,
            ],
            seed,
            13
          )
        : pickVariant(
            [
              `${student.firstName} demonstrates solid, independent understanding in ${formatList(proficient)}`,
              `In ${formatList(proficient)}, ${student.firstName} applies core chemical concepts reliably`,
              `${student.firstName} shows steady proficiency across ${formatList(proficient)}`,
            ],
            seed,
            13
          );

    const proficientAddOn =
      exemplary.length > 0 && proficient.length > 0
        ? `, alongside solid proficiency in ${formatList(proficient)}`
        : '';

    const focusUnits = emerging.length > 0 ? emerging : developing;
    const growthPart =
      emerging.length > 0
        ? pickVariant(
            [
              `Our current priority is ${formatList(focusUnits)}, where ${forms.subject} ${forms.isPluralVerb ? 'are' : 'is'} still building foundational fluency with guided practice.`,
              `Meanwhile, ${formatList(focusUnits)} remains an active growth focus as ${forms.subject} ${forms.isPluralVerb ? 'strengthen' : 'strengthens'} step-by-step problem setup.`,
              `Targeting ${formatList(focusUnits)} next will help round out ${forms.possessive} confidence across the full course.`,
            ],
            seed,
            17
          )
        : pickVariant(
            [
              `In ${formatList(focusUnits)}, ${forms.subject} ${forms.isPluralVerb ? 'are' : 'is'} making steady progress and closing in on independent consistency.`,
              `${formatList(focusUnits)} is developing steadily, with extra worked examples helping solidify ${forms.possessive} approach.`,
              `Continuing structured practice in ${formatList(focusUnits)} will help turn developing routines into automatic mastery.`,
            ],
            seed,
            17
          );

    return `${strongPart}${proficientAddOn}. ${growthPart}`;
  }

  if (highUnits.length > 0) {
    return pickVariant(
      [
        `${student.firstName} maintains consistent proficiency across all current chemistry units, explaining concepts clearly and applying models with independence.`,
        `Across the curriculum, ${student.firstName} shows reliable understanding in ${formatList(highUnits)}, transitioning smoothly between conceptual reasoning and lab work.`,
      ],
      seed,
      19
    );
  }

  return pickVariant(
    [
      `${student.firstName} is actively building core chemistry foundations across ${formatList(growthUnits)}, responding well when concepts are broken into visual and step-by-step checkpoints.`,
      `Right now, ${student.firstName} is strengthening foundational skills in ${formatList(growthUnits)}, using structured lab routines and guided models to build momentum.`,
    ],
    seed,
    23
  );
}

interface RatedCriterion {
  criterion: HabitCriterionDefinition;
  level: HabitLevel;
  index: number;
}

function getRatedCriteria(student: StudentProfile): RatedCriterion[] {
  return HABIT_CRITERIA.map((criterion, index) => ({
    criterion,
    level: (student.learningCharacter?.[criterion.id] ?? 3) as HabitLevel,
    index,
  }));
}

function buildLearningCharacterSummary(
  student: StudentProfile,
  forms: PronounForms,
  seed: number
): string {
  const rated = getRatedCriteria(student);
  const exemplary = rated.filter((r) => r.level === 4);
  const consistent = rated.filter((r) => r.level === 3);
  const strengths = [...exemplary, ...consistent];
  const growths = rated
    .filter((r) => r.level <= 2)
    .sort((a, b) => a.level - b.level || a.index - b.index);

  if (exemplary.length === rated.length) {
    const idxA = Math.abs(seed + 31) % rated.length;
    const idxB = (idxA + 2) % rated.length;
    const phraseA = ensurePeriod(
      interpolateTemplate(
        pickVariant(rated[idxA].criterion.levelPhrases[4], seed, 37),
        student,
        forms
      )
    );
    const phraseB = ensurePeriod(
      interpolateTemplate(
        pickVariant(rated[idxB].criterion.levelPhrases[4], seed, 41),
        student,
        forms
      )
    );
    const closing = pickVariant(
      [
        `Across all four areas, ${forms.subject} bring${forms.isPluralVerb ? '' : 's'} steady maturity and positive leadership to our chemistry classroom.`,
        `This balance of curiosity, timely work, respectful adab, and safe lab teamwork positions ${student.firstName} to mentor peers well.`,
      ],
      seed,
      47
    );
    return `${phraseA} ${phraseB} ${closing}`;
  }

  if (strengths.length > 0 && growths.length > 0) {
    const topStrength = strengths[0];
    const strengthPhrase = ensurePeriod(
      interpolateTemplate(
        pickVariant(topStrength.criterion.levelPhrases[topStrength.level], seed, 31),
        student,
        forms
      )
    );

    const otherStrengthLabels = strengths
      .slice(1)
      .map((s) => s.criterion.label.toLowerCase());
    const otherStrengthSentence =
      otherStrengthLabels.length > 0
        ? ` ${capitalizeFirst(forms.subject)} also maintain${forms.isPluralVerb ? '' : 's'} reliable habits in ${formatList(otherStrengthLabels)}.`
        : '';

    const primaryGrowth = growths[0];
    const growthPhrase = ensurePeriod(
      interpolateTemplate(
        pickVariant(primaryGrowth.criterion.levelPhrases[primaryGrowth.level], seed, 43),
        student,
        forms
      )
    );

    const secondaryGrowthLabels = growths
      .slice(1)
      .map((g) => g.criterion.label.toLowerCase());
    const secondaryGrowthSentence =
      secondaryGrowthLabels.length > 0
        ? ` Pairing that effort with steadier routines in ${formatList(secondaryGrowthLabels)} will support ${forms.possessive} overall growth.`
        : '';

    return `${strengthPhrase}${otherStrengthSentence} ${growthPhrase}${secondaryGrowthSentence}`;
  }

  if (growths.length === 0) {
    const topItem = exemplary.length > 0 ? pickVariant(exemplary, seed, 29) : strengths[0];
    const topPhrase = ensurePeriod(
      interpolateTemplate(
        pickVariant(topItem.criterion.levelPhrases[topItem.level], seed, 31),
        student,
        forms
      )
    );
    const remaining = rated
      .filter((r) => r.criterion.id !== topItem.criterion.id)
      .map((r) => r.criterion.label.toLowerCase());
    const nextStep = pickVariant(
      [
        `Across ${formatList(remaining)}, ${forms.subject} remain${forms.isPluralVerb ? '' : 's'} steady and dependable, with room to step into even stronger initiative.`,
        `Maintaining this reliability across ${formatList(remaining)} gives ${student.firstName} a strong foundation for deeper leadership in class and lab.`,
      ],
      seed,
      43
    );
    return `${topPhrase} ${nextStep}`;
  }

  const primaryGrowth = growths[0];
  const primaryPhrase = ensurePeriod(
    interpolateTemplate(
      pickVariant(primaryGrowth.criterion.levelPhrases[primaryGrowth.level], seed, 43),
      student,
      forms
    )
  );
  const otherGrowthLabels = growths
    .slice(1)
    .map((g) => g.criterion.label.toLowerCase());
  const secondarySentence =
    otherGrowthLabels.length > 0
      ? ` With coordinated reminders between class and dorm study on ${formatList(otherGrowthLabels)}, ${forms.subject} can build stronger daily momentum.`
      : '';
  return `${primaryPhrase}${secondarySentence}`;
}

function buildLearningCharacterHeadline(
  student: StudentProfile,
  forms: PronounForms,
  seed: number
): string {
  const rated = getRatedCriteria(student);
  const strengths = rated
    .filter((r) => r.level >= 3)
    .sort((a, b) => b.level - a.level || a.index - b.index);
  const growths = rated
    .filter((r) => r.level <= 2)
    .sort((a, b) => a.level - b.level || a.index - b.index);

  if (growths.length === 0) {
    const topTwo = strengths.slice(0, 2).map((s) => s.criterion.shortLabel.toLowerCase());
    return pickVariant(
      [
        `Consistent across all four habits, led by ${formatList(topTwo)}.`,
        `${student.firstName} models strong daily habits in ${formatList(topTwo)} alongside dependable classroom adab.`,
      ],
      seed,
      79
    );
  }

  if (strengths.length > 0) {
    const topStrength = strengths[0].criterion.shortLabel.toLowerCase();
    const topGrowth = growths[0].criterion.shortLabel.toLowerCase();
    return pickVariant(
      [
        `Strongest in ${topStrength}; priority habit growth is ${topGrowth}.`,
        `${student.firstName} brings steady ${topStrength}, while ${forms.subject} ${forms.isPluralVerb ? 'are' : 'is'} focusing next on ${topGrowth}.`,
      ],
      seed,
      83
    );
  }

  const topTwoGrowth = growths.slice(0, 2).map((g) => g.criterion.shortLabel.toLowerCase());
  return `Key partnership focus: building steadier daily routines in ${formatList(topTwoGrowth)}.`;
}

function buildWelcomeLine(
  student: StudentProfile,
  forms: PronounForms,
  seed: number
): string {
  return pickVariant(
    [
      `Thank you for partnering with us in ${student.firstName}'s chemistry journey. Let us celebrate ${forms.possessive} progress and plan our next steps together.`,
      `Welcome! Here is a clear snapshot of ${student.firstName}'s academic mastery, daily learning habits and character, and where ${forms.subject} ${forms.isPluralVerb ? 'are' : 'is'} growing next.`,
      `Glad to meet with you today. Together we can review how ${student.firstName} is growing across chemistry mastery, inquiry, discipline, and classroom adab.`,
    ],
    seed,
    7
  );
}

function buildAcademicHeadline(
  student: StudentProfile,
  units: ChemistryUnit[],
  forms: PronounForms,
  seed: number
): string {
  if (units.length === 0) {
    return `${student.firstName} is building steady chemistry foundations across class investigations.`;
  }

  const levels = units.map((unit) => ({
    unit,
    level: (student.unitMastery[unit.id] ?? 2) as MasteryLevel,
  }));
  const topUnits = levels
    .filter((u) => u.level >= 3)
    .sort((a, b) => b.level - a.level)
    .slice(0, 2)
    .map((u) => u.unit.name);
  const focusUnits = levels
    .filter((u) => u.level <= 2)
    .sort((a, b) => a.level - b.level)
    .slice(0, 2)
    .map((u) => u.unit.name);

  if (topUnits.length > 0 && focusUnits.length > 0) {
    return pickVariant(
      [
        `Strongest momentum in ${formatList(topUnits)}; next priority is building fluency in ${formatList(focusUnits)}.`,
        `${student.firstName} leads with confidence in ${formatList(topUnits)}, while ${formatList(focusUnits)} is ${forms.possessive} main growth focus.`,
      ],
      seed,
      71
    );
  }

  if (topUnits.length > 0) {
    return pickVariant(
      [
        `${student.firstName} demonstrates consistent command across ${formatList(topUnits)} and all current chemistry units.`,
        `Solid, independent mastery across the board, led by ${formatList(topUnits)}.`,
      ],
      seed,
      73
    );
  }

  return `${student.firstName} is steadily building core foundations in ${formatList(focusUnits)} through guided practice.`;
}

function buildBlendedTakeaways(
  student: StudentProfile,
  units: ChemistryUnit[],
  forms: PronounForms,
  seed: number
): { studentActions: string[]; parentTip: string } {
  const sortedHabits = getRatedCriteria(student).sort(
    (a, b) => a.level - b.level || a.index - b.index
  );
  const lowestHabit = sortedHabits[0];

  const sortedUnits = units
    .map((unit, index) => ({
      unit,
      level: (student.unitMastery[unit.id] ?? 2) as MasteryLevel,
      index,
    }))
    .sort((a, b) => a.level - b.level || a.index - b.index);
  const lowestUnit = sortedUnits[0];

  const hasHabitFocus = lowestHabit.level <= 2;
  const hasUnitFocus = Boolean(lowestUnit && lowestUnit.level <= 2);

  if (hasHabitFocus && hasUnitFocus && lowestUnit) {
    const unitAction = `Review two worked examples in ${lowestUnit.unit.name} (${lowestUnit.unit.focusArea}) during dorm study and bring any unclear step to class`;
    const baseTip = interpolateTemplate(
      pickVariant(lowestHabit.criterion.parentTips, seed, 67),
      student,
      forms
    );
    const parentTip = `${baseTip} Encouraging short, calm review blocks for ${lowestUnit.unit.name} will also build steady confidence.`;
    return {
      studentActions: [
        lowestHabit.criterion.growthActions[0],
        unitAction,
        lowestHabit.criterion.growthActions[1],
      ],
      parentTip,
    };
  }

  if (hasHabitFocus) {
    return {
      studentActions: [...lowestHabit.criterion.growthActions],
      parentTip: interpolateTemplate(
        pickVariant(lowestHabit.criterion.parentTips, seed, 67),
        student,
        forms
      ),
    };
  }

  if (hasUnitFocus && lowestUnit) {
    const unitActions = [
      `Spend two 15-minute evening dorm review blocks on ${lowestUnit.unit.name}, focusing on ${lowestUnit.unit.focusArea}`,
      `Mark one specific question in ${lowestUnit.unit.name} to verify at the teacher desk before the next quiz`,
      lowestHabit.criterion.enrichmentActions[0],
    ];
    const parentTip = pickVariant(
      [
        `Celebrate ${student.firstName}'s strong classroom habits and adab on your weekend call, and encourage steady 15-minute review in ${lowestUnit.unit.name}.`,
        `${student.firstName} brings reliable daily habits to class. Your calm encouragement and du'a will help ${forms.object} turn ${lowestUnit.unit.name} into full confidence.`,
      ],
      seed,
      67
    );
    return { studentActions: unitActions, parentTip };
  }

  const enrichmentPick = pickVariant(HABIT_CRITERIA, seed, 61);
  const parentTip = pickVariant(
    [
      `Celebrate ${student.firstName}'s consistent mastery and positive classroom adab! On weekend calls, ask what chemistry topic sparks ${forms.possessive} curiosity most.`,
      `Thank you for nurturing ${student.firstName}'s strong discipline and character from home. Keep affirming ${forms.possessive} growth and keeping ${forms.object} in your du'a.`,
    ],
    seed,
    67
  );
  return {
    studentActions: [...enrichmentPick.enrichmentActions],
    parentTip,
  };
}

export function generateStudentNarrative(
  student: StudentProfile,
  units: ChemistryUnit[]
): GeneratedProfileCopy {
  const forms = getPronounForms(student.pronouns);
  const seed = hashString(
    `${student.id}:${student.firstName}:${student.lastName}:${student.variantSeed || 0}`
  );

  const overrides = student.customOverrides;

  const academicSummary =
    overrides?.academicSummary?.trim() ||
    buildAcademicSummary(student, units, forms, seed);
  const learningCharacterSummary =
    overrides?.learningCharacterSummary?.trim() ||
    buildLearningCharacterSummary(student, forms, seed);
  const blended = buildBlendedTakeaways(student, units, forms, seed);

  return {
    welcomeLine: buildWelcomeLine(student, forms, seed),
    academicHeadline:
      overrides?.academicSummary?.trim() ||
      buildAcademicHeadline(student, units, forms, seed),
    academicSummary,
    learningCharacterHeadline:
      overrides?.learningCharacterSummary?.trim() ||
      buildLearningCharacterHeadline(student, forms, seed),
    learningCharacterSummary,
    studentActions:
      overrides?.studentActions && overrides.studentActions.length > 0
        ? overrides.studentActions
        : blended.studentActions,
    parentTip: overrides?.parentTip?.trim() || blended.parentTip,
  };
}
