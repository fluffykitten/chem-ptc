import {
  GROWTH_DISPOSITIONS,
  LEARNER_ARCHETYPES,
  SPECTRUM_AXES,
  STRENGTH_DISPOSITIONS,
} from '../data/presets';
import {
  ChemistryUnit,
  GeneratedProfileCopy,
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

function formatUnitList(unitNames: string[]): string {
  if (unitNames.length === 0) return '';
  if (unitNames.length === 1) return unitNames[0];
  if (unitNames.length === 2) return `${unitNames[0]} and ${unitNames[1]}`;
  return `${unitNames.slice(0, -1).join(', ')}, and ${unitNames[unitNames.length - 1]}`;
}

/**
 * Conjugates simple 3rd-person singular verbs at the start of strength phrases
 * (e.g., "brings" -> "bring" when using singular they/them).
 */
function conjugateOpeningPhrase(phrase: string, forms: PronounForms): string {
  let result = phrase
    .replace(/\{possessive\}/g, forms.possessive)
    .replace(/\{subject\}/g, forms.subject)
    .replace(/\{object\}/g, forms.object);

  if (!forms.isPluralVerb) {
    return result;
  }

  const verbMap: Record<string, string> = {
    brings: 'bring',
    approaches: 'approach',
    shows: 'show',
    works: 'work',
    contributes: 'contribute',
    sets: 'set',
    persists: 'persist',
    sticks: 'stick',
    handles: 'handle',
    models: 'model',
    takes: 'take',
    treats: 'treat',
    connects: 'connect',
    frequently: 'frequently',
    sees: 'see',
    arrives: 'arrive',
    maintains: 'maintain',
    keeps: 'keep',
    explains: 'explain',
    writes: 'write',
    articulates: 'articulate',
    uses: 'use',
    welcomes: 'welcome',
    tracks: 'track',
    demonstrates: 'demonstrate',
    checks: 'check',
    stays: 'stay',
    translates: 'translate',
    reasons: 'reason',
  };

  const firstSpace = result.indexOf(' ');
  if (firstSpace === -1) return result;
  const firstWord = result.slice(0, firstSpace);
  const rest = result.slice(firstSpace);

  if (verbMap[firstWord]) {
    result = `${verbMap[firstWord]}${rest}`;
  }

  // Handle second-clause singular verbs commonly paired after a comma
  result = result
    .replace(', bridges ', ', bridge ')
    .replace('frequently bridges', 'frequently bridge');

  return result;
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
    .replace(/\{hasHave\}/g, forms.isPluralVerb ? 'have' : 'has');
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
              `${student.firstName} shows standout command in ${formatUnitList(exemplary)}`,
              `In ${formatUnitList(exemplary)}, ${student.firstName} demonstrates exemplary mastery`,
              `${student.firstName} has built strong confidence and depth in ${formatUnitList(exemplary)}`,
            ],
            seed,
            13
          )
        : pickVariant(
            [
              `${student.firstName} demonstrates solid, independent understanding in ${formatUnitList(proficient)}`,
              `In ${formatUnitList(proficient)}, ${student.firstName} applies core chemical concepts reliably`,
              `${student.firstName} shows steady proficiency across ${formatUnitList(proficient)}`,
            ],
            seed,
            13
          );

    const proficientAddOn =
      exemplary.length > 0 && proficient.length > 0
        ? `, alongside solid proficiency in ${formatUnitList(proficient)}`
        : '';

    const focusUnits = emerging.length > 0 ? emerging : developing;
    const growthPart =
      emerging.length > 0
        ? pickVariant(
            [
              `Our current priority is ${formatUnitList(focusUnits)}, where ${forms.subject} ${forms.isPluralVerb ? 'are' : 'is'} still building foundational fluency with guided practice.`,
              `Meanwhile, ${formatUnitList(focusUnits)} remains an active growth focus as ${forms.subject} ${forms.isPluralVerb ? 'strengthen' : 'strengthens'} step-by-step problem setup.`,
              `Targeting ${formatUnitList(focusUnits)} next will help round out ${forms.possessive} confidence across the full course.`,
            ],
            seed,
            17
          )
        : pickVariant(
            [
              `In ${formatUnitList(focusUnits)}, ${forms.subject} ${forms.isPluralVerb ? 'are' : 'is'} making steady progress and closing in on independent consistency.`,
              `${formatUnitList(focusUnits)} is developing steadily, with extra worked examples helping solidify ${forms.possessive} approach.`,
              `Continuing structured practice in ${formatUnitList(focusUnits)} will help turn developing routines into automatic mastery.`,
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
        `Across the curriculum, ${student.firstName} shows reliable understanding in ${formatUnitList(highUnits)}, transitioning smoothly between conceptual reasoning and lab work.`,
      ],
      seed,
      19
    );
  }

  return pickVariant(
    [
      `${student.firstName} is actively building core chemistry foundations across ${formatUnitList(growthUnits)}, responding well when concepts are broken into visual and step-by-step checkpoints.`,
      `Right now, ${student.firstName} is strengthening foundational skills in ${formatUnitList(growthUnits)}, using structured lab routines and guided models to build momentum.`,
    ],
    seed,
    23
  );
}

function buildLearningSummary(
  student: StudentProfile,
  forms: PronounForms,
  seed: number
): string {
  const archetype =
    LEARNER_ARCHETYPES.find((item) => item.id === student.archetypeId) ??
    LEARNER_ARCHETYPES[0];

  const baseInsight = interpolateTemplate(
    pickVariant(archetype.classroomInsight, seed, 29),
    student,
    forms
  );

  // Pick the strongest pole from the 4 spectrum axes
  const rankedPoles = SPECTRUM_AXES.map((axis) => {
    const val = student.spectrum[axis.key];
    const distance = Math.abs(val - 3);
    const poleLabel = val <= 2 ? axis.leftLabel.toLowerCase() : axis.rightLabel.toLowerCase();
    return { axis, val, distance, poleLabel };
  }).sort((a, b) => b.distance - a.distance);

  const strongest = rankedPoles[0];
  if (!strongest || strongest.distance === 0) {
    return `${baseInsight} ${capitalizeFirst(forms.subject)} ${forms.isPluralVerb ? 'adapt' : 'adapts'} evenly across hands-on lab work, structured calculations, and group collaboration.`;
  }

  const secondary = rankedPoles[1];
  if (secondary && secondary.distance >= 1) {
    return `${baseInsight} In day-to-day lessons, ${forms.subject} ${forms.isPluralVerb ? 'lean' : 'leans'} noticeably toward ${strongest.poleLabel} and ${secondary.poleLabel} approaches.`;
  }

  return `${baseInsight} In class, ${forms.subject} ${forms.isPluralVerb ? 'gravitate' : 'gravitates'} especially toward ${strongest.poleLabel} learning routines.`;
}

function buildCharacterNarrative(
  student: StudentProfile,
  forms: PronounForms,
  seed: number
): string {
  const chosenStrengths = student.strengthIds
    .map((id) => STRENGTH_DISPOSITIONS.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const growth =
    GROWTH_DISPOSITIONS.find((item) => item.id === student.growthId) ??
    GROWTH_DISPOSITIONS[0];

  const strengthClauses = chosenStrengths.map((item, idx) =>
    conjugateOpeningPhrase(pickVariant(item.phrases, seed, 31 + idx * 7), forms)
  );

  let strengthSentence = '';
  if (strengthClauses.length === 0) {
    strengthSentence = `${student.firstName} brings a steady, cooperative presence to the chemistry classroom.`;
  } else if (strengthClauses.length === 1) {
    strengthSentence = `${student.firstName} ${strengthClauses[0]}.`;
  } else if (strengthClauses.length === 2) {
    const connector = pickVariant(
      [
        `In chemistry class, ${student.firstName} ${strengthClauses[0]}, and ${forms.subject} also ${strengthClauses[1]}.`,
        `${student.firstName} ${strengthClauses[0]}. Equally important, ${forms.subject} ${strengthClauses[1]}.`,
        `A standout quality in ${student.firstName}'s daily work is how ${forms.subject} ${strengthClauses[0]} while also managing to ${stripThirdPersonPrefix(strengthClauses[1], forms)}.`,
      ],
      seed,
      43
    );
    strengthSentence = connector;
  } else {
    strengthSentence = pickVariant(
      [
        `${student.firstName} ${strengthClauses[0]}, and ${forms.subject} consistently ${strengthClauses[1]}. On top of that, ${forms.subject} ${strengthClauses[2]}.`,
        `Across both lab and seatwork, ${student.firstName} ${strengthClauses[0]}. Peers and teachers also notice that ${forms.subject} ${strengthClauses[1]} and ${strengthClauses[2]}.`,
        `In the classroom, ${student.firstName} ${strengthClauses[0]} and ${strengthClauses[1]}. Just as valuable, ${forms.subject} ${strengthClauses[2]}.`,
      ],
      seed,
      47
    );
  }

  const growthPhrase = interpolateTemplate(
    pickVariant(growth.phrases, seed, 53),
    student,
    forms
  );

  const growthTransition = pickVariant(
    [
      `Looking ahead, ${forms.possessive} next big stretch goal is ${growthPhrase}.`,
      `The next habit that will unlock even greater confidence for ${student.firstName} is ${growthPhrase}.`,
      `As the semester progresses, we are partnering with ${student.firstName} on ${growthPhrase}.`,
    ],
    seed,
    59
  );

  return `${strengthSentence} ${growthTransition}`;
}

function stripThirdPersonPrefix(clause: string, forms: PronounForms): string {
  if (forms.isPluralVerb) return clause;
  const firstSpace = clause.indexOf(' ');
  if (firstSpace === -1) return clause;
  const word = clause.slice(0, firstSpace);
  const rest = clause.slice(firstSpace);

  const esEndings = ['ches', 'shes', 'sses', 'xes', 'zes', 'goes', 'does'];
  if (esEndings.some((ending) => word.endsWith(ending))) {
    return `${word.slice(0, -2)}${rest}`;
  }
  if (word.endsWith('ies')) {
    return `${word.slice(0, -3)}y${rest}`;
  }
  if (word.endsWith('s') && !word.endsWith('ss')) {
    return `${word.slice(0, -1)}${rest}`;
  }
  return clause;
}

function buildWelcomeLine(
  student: StudentProfile,
  forms: PronounForms,
  seed: number
): string {
  const archetype =
    LEARNER_ARCHETYPES.find((item) => item.id === student.archetypeId) ??
    LEARNER_ARCHETYPES[0];

  return pickVariant(
    [
      `Thank you for partnering with us in ${student.firstName}'s chemistry journey. Let us celebrate ${forms.possessive} growth and plan our next steps together.`,
      `Welcome! Here is a clear snapshot of how ${student.firstName} learns best in chemistry, ${forms.possessive} character in class, and where ${forms.subject} ${forms.isPluralVerb ? 'are' : 'is'} growing next.`,
      `Glad to meet with you today. As a ${archetype.label}, ${student.firstName} brings real strengths to our chemistry classroom and lab.`,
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
        `Strongest momentum in ${formatUnitList(topUnits)}; next priority is building fluency in ${formatUnitList(focusUnits)}.`,
        `${student.firstName} leads with confidence in ${formatUnitList(topUnits)}, while ${formatUnitList(focusUnits)} is ${forms.possessive} main growth focus.`,
      ],
      seed,
      71
    );
  }

  if (topUnits.length > 0) {
    return pickVariant(
      [
        `${student.firstName} demonstrates consistent command across ${formatUnitList(topUnits)} and all current chemistry units.`,
        `Solid, independent mastery across the board, led by ${formatUnitList(topUnits)}.`,
      ],
      seed,
      73
    );
  }

  return `${student.firstName} is steadily building core foundations in ${formatUnitList(focusUnits)} through guided practice.`;
}

function buildLearningHeadline(
  student: StudentProfile,
  forms: PronounForms,
  seed: number
): string {
  const archetype =
    LEARNER_ARCHETYPES.find((item) => item.id === student.archetypeId) ??
    LEARNER_ARCHETYPES[0];

  const rankedPoles = SPECTRUM_AXES.map((axis) => {
    const val = student.spectrum[axis.key];
    return {
      distance: Math.abs(val - 3),
      poleLabel: val <= 2 ? axis.leftLabel.toLowerCase() : axis.rightLabel.toLowerCase(),
    };
  }).sort((a, b) => b.distance - a.distance);

  const strongest = rankedPoles[0];
  if (!strongest || strongest.distance === 0) {
    return `${archetype.shortTagline}. ${capitalizeFirst(forms.subject)} ${forms.isPluralVerb ? 'adapt' : 'adapts'} smoothly across lab, visual, and quantitative tasks.`;
  }

  return pickVariant(
    [
      `${archetype.shortTagline}, leaning naturally toward ${strongest.poleLabel} work.`,
      `${student.firstName} clicks fastest through ${strongest.poleLabel} approaches as a ${archetype.label}.`,
    ],
    seed,
    79
  );
}

function buildCharacterHeadline(
  student: StudentProfile,
  forms: PronounForms,
  seed: number
): string {
  const chosenStrengths = student.strengthIds
    .map((id) => STRENGTH_DISPOSITIONS.find((item) => item.id === id)?.label)
    .filter((item): item is string => Boolean(item));
  const growthLabel =
    GROWTH_DISPOSITIONS.find((item) => item.id === student.growthId)?.label ??
    GROWTH_DISPOSITIONS[0].label;

  const strengthText =
    chosenStrengths.length > 0
      ? formatUnitList(chosenStrengths.map((s) => s.toLowerCase()))
      : 'respectful classroom habits';

  return pickVariant(
    [
      `Known in class for ${strengthText}. Next stretch goal: ${growthLabel.toLowerCase()}.`,
      `${student.firstName} brings ${strengthText} to our chemistry room, and ${forms.isPluralVerb ? 'are' : 'is'} focusing next on ${growthLabel.toLowerCase()}.`,
    ],
    seed,
    83
  );
}

export function generateStudentNarrative(
  student: StudentProfile,
  units: ChemistryUnit[]
): GeneratedProfileCopy {
  const forms = getPronounForms(student.pronouns);
  const seed = hashString(
    `${student.id}:${student.firstName}:${student.lastName}:${student.variantSeed || 0}`
  );

  const growth =
    GROWTH_DISPOSITIONS.find((item) => item.id === student.growthId) ??
    GROWTH_DISPOSITIONS[0];

  const defaultActions = [...growth.suggestedActions];
  const rawParentTip = pickVariant(growth.parentTips, seed, 67);
  const defaultParentTip = interpolateTemplate(rawParentTip, student, forms);

  const overrides = student.customOverrides;

  const academicSummary =
    overrides?.academicSummary?.trim() ||
    buildAcademicSummary(student, units, forms, seed);
  const learningSummary =
    overrides?.learningSummary?.trim() ||
    buildLearningSummary(student, forms, seed);
  const characterNarrative =
    overrides?.characterNarrative?.trim() ||
    buildCharacterNarrative(student, forms, seed);

  return {
    welcomeLine: buildWelcomeLine(student, forms, seed),
    academicHeadline:
      overrides?.academicSummary?.trim() ||
      buildAcademicHeadline(student, units, forms, seed),
    academicSummary,
    learningHeadline:
      overrides?.learningSummary?.trim() ||
      buildLearningHeadline(student, forms, seed),
    learningSummary,
    characterHeadline:
      overrides?.characterNarrative?.trim() ||
      buildCharacterHeadline(student, forms, seed),
    characterNarrative,
    studentActions:
      overrides?.studentActions && overrides.studentActions.length > 0
        ? overrides.studentActions
        : defaultActions,
    parentTip: overrides?.parentTip?.trim() || defaultParentTip,
  };
}
