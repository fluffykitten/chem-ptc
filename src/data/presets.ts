import {
  ChemistryUnit,
  GradeLevel,
  HabitCriterionDefinition,
  HabitLevel,
  MasteryLevel,
  StudentProfile,
} from '../types/chemistry';

export const SCHOOL_NAME = 'Sekolah Insan Cendekia Madani';

export const GRADE_LEVELS: { id: GradeLevel; label: string; track: string }[] = [
  { id: '10', label: 'Grade 10', track: 'IGCSE' },
  { id: '11', label: 'Grade 11', track: 'IGCSE' },
  { id: '12', label: 'Grade 12', track: 'A2 Level' },
];

export function inferGradeLevel(period: string): GradeLevel {
  const trimmed = period.trim();
  if (/^12\b/.test(trimmed) || trimmed.startsWith('12')) return '12';
  if (/^11\b/.test(trimmed) || trimmed.startsWith('11')) return '11';
  return '10';
}

export const MASTERY_LABELS: Record<MasteryLevel, string> = {
  1: 'Emerging',
  2: 'Developing',
  3: 'Proficient',
  4: 'Exemplary',
};

export const MASTERY_DESCRIPTIONS: Record<MasteryLevel, string> = {
  1: 'Building initial familiarity with core models and vocabulary',
  2: 'Applying concepts consistently with structured guidance',
  3: 'Explaining and applying concepts independently across contexts',
  4: 'Extending models to unfamiliar problems and connecting big ideas',
};

export const HABIT_LABELS: Record<HabitLevel, string> = {
  1: 'Needs Support',
  2: 'Developing',
  3: 'Consistent',
  4: 'Exemplary',
};

export const HABIT_DESCRIPTIONS: Record<HabitLevel, string> = {
  1: 'Requires frequent reminders and structured partnership between class and dorm',
  2: 'Showing progress, though habits are not yet steady across every week',
  3: 'Demonstrated reliably in day-to-day lessons and laboratory work',
  4: 'Sets a positive example for peers with mature, self-directed consistency',
};

export const DEFAULT_UNITS_BY_GRADE: Record<GradeLevel, ChemistryUnit[]> = {
  '10': [
    {
      id: 'g10-sm',
      gradeLevel: '10',
      atomicNumber: 1,
      symbol: 'Sm',
      name: 'States of Matter',
      focusArea: 'Solids, liquids, gases, kinetic particle theory, and diffusion',
    },
    {
      id: 'g10-ae',
      gradeLevel: '10',
      atomicNumber: 2,
      symbol: 'Ae',
      name: 'Atoms, Elements, and Compounds',
      focusArea: 'Atomic structure, isotopes, and ionic, covalent, and metallic bonding',
    },
    {
      id: 'g10-en',
      gradeLevel: '10',
      atomicNumber: 3,
      symbol: 'En',
      name: 'Chemistry of The Environment',
      focusArea: 'Water treatment, air composition, pollutants, and climate chemistry',
    },
    {
      id: 'g10-ed',
      gradeLevel: '10',
      atomicNumber: 4,
      symbol: 'Ed',
      name: 'Experimental Design',
      focusArea: 'Apparatus, measurement, separation techniques, and testing purity',
    },
  ],
  '11': [
    {
      id: 'g11-st',
      gradeLevel: '11',
      atomicNumber: 1,
      symbol: 'St',
      name: 'Stoichiometry',
      focusArea: 'Formulae, balanced equations, relative masses, and mole calculations',
    },
    {
      id: 'g11-el',
      gradeLevel: '11',
      atomicNumber: 2,
      symbol: 'El',
      name: 'Electrochemistry',
      focusArea: 'Electrolysis of molten and aqueous compounds, and fuel cells',
    },
    {
      id: 'g11-rx',
      gradeLevel: '11',
      atomicNumber: 3,
      symbol: 'Rx',
      name: 'Chemical Reactions',
      focusArea: 'Rates of reaction, reversible reactions, equilibrium, and redox',
    },
  ],
  '12': [
    {
      id: 'g12-th',
      gradeLevel: '12',
      atomicNumber: 1,
      symbol: 'Th',
      name: 'Chemical Energetics & Entropy',
      focusArea: 'Born-Haber cycles, entropy, and Gibbs free energy',
    },
    {
      id: 'g12-el',
      gradeLevel: '12',
      atomicNumber: 2,
      symbol: 'El',
      name: 'Electrochemistry',
      focusArea: 'Standard electrode potentials, Nernst equation, and fuel cells',
    },
    {
      id: 'g12-eq',
      gradeLevel: '12',
      atomicNumber: 3,
      symbol: 'Eq',
      name: 'Further Equilibria & Kinetics',
      focusArea: 'Buffers, Ka/Ksp, rate equations, and reaction mechanisms',
    },
    {
      id: 'g12-tr',
      gradeLevel: '12',
      atomicNumber: 4,
      symbol: 'Tr',
      name: 'Transition Elements',
      focusArea: 'Ligand exchange, complex colors, and variable oxidation states',
    },
    {
      id: 'g12-og',
      gradeLevel: '12',
      atomicNumber: 5,
      symbol: 'Og',
      name: 'A2 Organic Synthesis',
      focusArea: 'Arenes, acyl chlorides, amino acids, and multi-step synthesis',
    },
    {
      id: 'g12-an',
      gradeLevel: '12',
      atomicNumber: 6,
      symbol: 'An',
      name: 'Spectroscopy & Practical',
      focusArea: '1H/13C NMR, chromatography, and independent investigation',
    },
  ],
};

export const DEFAULT_UNITS: ChemistryUnit[] = [
  ...DEFAULT_UNITS_BY_GRADE['10'],
  ...DEFAULT_UNITS_BY_GRADE['11'],
  ...DEFAULT_UNITS_BY_GRADE['12'],
];

export const HABIT_CRITERIA: HabitCriterionDefinition[] = [
  {
    id: 'curiosity',
    label: 'Scientific Curiosity & Inquiry',
    shortLabel: 'Curiosity & Inquiry',
    description:
      'Asking thoughtful "why" and "how" questions, engaging with demonstrations, and seeking understanding beyond rote formulas',
    levelPhrases: {
      4: [
        '{firstName} brings lively scientific curiosity to class, regularly asking insightful "why" and "what if" questions that connect lab observations to particle behavior',
        '{firstName} goes well beyond memorizing formulas, investigating how atomic principles explain unfamiliar chemical phenomena',
        'During both demos and bench inquiry, {firstName} shows genuine wonder and asks thoughtful questions that enrich classroom discussion',
      ],
      3: [
        '{firstName} asks relevant, clarifying questions when exploring new concepts and engages thoughtfully during demonstrations',
        '{firstName} shows steady curiosity in class, working to understand the reasoning behind chemical reactions rather than just steps',
        '{firstName} participates willingly in inquiry prompts and checks {possessive} understanding whenever an experiment yields an unexpected result',
      ],
      2: [
        '{firstName} is beginning to ask questions during guided check-ins, though {subject} often wait{s} for prompts before digging into why a reaction behaves as it does',
        '{firstName} follows core procedures reliably and can deepen {possessive} learning by asking more "why" questions when ideas feel abstract',
        '{firstName} sometimes accepts equations at face value and would benefit from pausing to ask how particle models explain the outcome',
      ],
      1: [
        '{firstName} rarely asks questions during lessons or labs, often staying silent even when a concept or problem setup feels unclear',
        '{firstName} needs regular prompting to look beyond surface steps and voice curiosity or confusion early in a unit',
        'Building the habit of asking at least one specific question during class or dorm study will help {firstName} unlock deeper understanding',
      ],
    },
    growthActions: [
      'Write down one "why" or "how" question during evening dorm study to ask during the next chemistry warm-up',
      'Predict what will happen before each lab demonstration step and ask why if the observation surprises you',
    ],
    enrichmentActions: [
      'Explore one real-world chemistry extension question from the unit enrichment folder each week',
      'Lead a brief peer explanation during lab debriefs connecting measured data to particle behavior',
    ],
    parentTips: [
      'On weekend calls, ask {firstName} what surprised {object} most in chemistry lately and encourage {object} to keep asking teachers "why" early.',
      'Reassure {firstName} that asking thoughtful questions is a strength of a curious learner, and keep {object} in your du\'a as {subject} grow{s} in confidence.',
    ],
  },
  {
    id: 'discipline',
    label: 'Assignment & Deadline Discipline',
    shortLabel: 'Assignment Discipline',
    description:
      'Submitting homework, lab reports, and practice tasks on time with consistent completeness and care',
    levelPhrases: {
      4: [
        '{firstName} submits homework, practice sets, and lab write-ups consistently on time with thorough, carefully checked work',
        '{firstName} manages dorm study deadlines reliably, arriving to class with assignments complete and ready for feedback',
        'Strong deadline discipline is a hallmark of {firstName}\'s routine, keeping {possessive} coursework organized and current across every unit',
      ],
      3: [
        '{firstName} turns in almost all assignments and lab reports on schedule, showing steady follow-through on daily practice',
        '{firstName} keeps up reliably with homework expectations and communicates responsibly if an assignment needs clarification',
        '{firstName} demonstrates dependable task completion, submitting neat and complete work on time',
      ],
      2: [
        '{firstName} completes most tasks, though occasional late submissions or rushed answers appear when dorm schedules get busy',
        '{firstName} meets deadlines inconsistently on multi-day lab reports and would benefit from breaking work into smaller evening checkpoints',
        '{firstName} sometimes turns in practice sets partially finished or close to the deadline, leaving less time to verify tricky steps',
      ],
      1: [
        '{firstName} has missed or submitted several chemistry assignments late, creating avoidable gaps before quizzes and labs',
        '{firstName} needs closer structure around tracking due dates and finishing evening practice tasks on time before morning class',
        'Using a daily submission checklist during dorm study will help {firstName} turn assignments in consistently and stay on pace',
      ],
    },
    growthActions: [
      'Check the weekly chemistry deadline list every evening in the dorm and finish tasks at least one night before they are due',
      'Verify completed homework and lab checklists with a study partner or dorm mentor before lights-out',
    ],
    enrichmentActions: [
      'Keep your steady pacing ahead of deadlines so exam weeks leave room for calm conceptual review',
      'Help a study partner organize lab report sections during evening dorm study blocks',
    ],
    parentTips: [
      'During weekend calls, ask {firstName} how {possessive} weekly assignment tracker is going and affirm steady on-time submission habits.',
      'Partner with us and {firstName}\'s dorm mentor by gently checking in on deadline routines, while keeping {object} encouraged in your du\'a.',
    ],
  },
  {
    id: 'conduct',
    label: 'Classroom Conduct & Adab',
    shortLabel: 'Conduct & Adab',
    description:
      'Staying alert and rested in class, using respectful language with teachers and peers, and maintaining a positive learning posture',
    levelPhrases: {
      4: [
        '{firstName} models exemplary classroom adab, staying attentive throughout lessons and speaking with warmth and respect to peers and teachers',
        '{firstName} arrives well-rested, alert, and composed, setting a positive tone for focus and courteous dialogue in class',
        'Respectful language, attentive posture, and sincere presence make {firstName} a role model in daily chemistry lessons',
      ],
      3: [
        '{firstName} maintains respectful conduct and polite language in class, staying alert during explanations and independent work',
        '{firstName} comes to lessons ready to focus, listening well to classmates and responding courteously to teacher guidance',
        '{firstName} upholds steady classroom adab, keeping focus during instruction and treating everyone in the room with respect',
      ],
      2: [
        '{firstName} is generally polite, though {subject} occasionally appear{s} drowsy during morning lessons or need{s} gentle reminders on focus and respectful tone',
        '{firstName} shows good intentions in class, yet tiredness or casual side remarks sometimes interrupt {possessive} attention and classroom composure',
        '{firstName} would benefit from steadier evening rest in the dorm so {subject} can stay alert, upright, and mindful of respectful language throughout class',
      ],
      1: [
        '{firstName} has struggled to stay awake and alert during lessons at times and needs clear reminders about respectful language and classroom posture',
        'Addressing drowsiness in class alongside more mindful, respectful communication with teachers and peers is an immediate character priority for {firstName}',
        'Closer alignment between dorm sleep routines and classroom expectations is needed so {firstName} stays awake, attentive, and respectful every period',
      ],
    },
    growthActions: [
      'Protect consistent dorm sleep hours on school nights and sit upright with water and a notebook ready at the start of class',
      'Pause before speaking in class or group work to keep tone, words, and posture respectful toward teachers and classmates',
    ],
    enrichmentActions: [
      'Continue modeling attentive posture and courteous language during whole-class discussions and peer check-ins',
      'Help set a calm, focused start-of-class tone at your table before instruction begins',
    ],
    parentTips: [
      'Please check in warmly on {firstName}\'s evening sleep routine and remind {object} that staying alert and speaking respectfully in class reflects true adab.',
      'Partner with us and {possessive} dorm mentor to reinforce healthy rest habits and courteous speech, and keep {firstName} in your du\'a.',
    ],
  },
  {
    id: 'collaboration',
    label: 'Lab Collaboration & Safety',
    shortLabel: 'Lab Collaboration',
    description:
      'Sharing bench duties fairly, communicating respectfully with partners, and practicing amanah with lab equipment and safety',
    levelPhrases: {
      4: [
        '{firstName} is an exemplary lab partner who shares bench duties fairly, listens closely to teammates, and upholds safety and equipment amanah',
        '{firstName} elevates small-group experiments with calm teamwork, clear communication, and meticulous care for shared glassware and cleanup',
        'At the lab bench, {firstName} balances safety discipline with generous collaboration, ensuring every partner contributes and stays safe',
      ],
      3: [
        '{firstName} collaborates smoothly with lab partners, follows safety protocols reliably, and leaves shared stations clean and orderly',
        '{firstName} communicates respectfully during group trials and handles apparatus with steady care and responsibility',
        '{firstName} works well in lab teams, taking shared duties seriously and respecting safety guidelines throughout experiments',
      ],
      2: [
        '{firstName} works willingly with peers, though {subject} sometimes need{s} reminders to share bench duties evenly or keep safety gear and cleanup consistent',
        '{firstName} brings energy to group labs and can strengthen teamwork by listening before acting and double-checking station cleanup',
        '{firstName} benefits from clearer role division at the start of labs so equipment care, measurement, and cleanup stay balanced',
      ],
      1: [
        '{firstName} needs closer supervision during group labs to follow safety rules consistently, share tasks fairly, and care for shared equipment',
        'Distractions at the lab bench and uneven station cleanup have affected {firstName}\'s group work; clear partner roles and safety focus are needed',
        'Practicing greater amanah with apparatus, goggles, and respectful partner listening is a key goal for {firstName}\'s upcoming lab sessions',
      ],
    },
    growthActions: [
      'Agree on clear bench roles (measurer, recorder, safety/cleanup lead) with lab partners in the first two minutes of bench time',
      'Complete a full goggles, glassware, and bench-wipe check before leaving your lab station',
    ],
    enrichmentActions: [
      'Mentor lab partners on clean measurement habits and verify shared station safety before starting reactions',
      'Assist with checking shared glassware and lab station readiness at the end of lab periods',
    ],
    parentTips: [
      'Ask {firstName} on weekend calls how teamwork at the lab bench is going and affirm the value of amanah with shared spaces and safety.',
      'Encourage {firstName} to be a reliable, considerate teammate in both lab groups and dorm life, and keep supporting {object} with your du\'a.',
    ],
  },
];

export const SAMPLE_STUDENTS: StudentProfile[] = [
  {
    id: 'sample-1',
    firstName: 'Aisyah',
    lastName: 'Rahmadani',
    gradeLevel: '10',
    period: '10A',
    pronouns: 'she/her',
    unitMastery: {
      'g10-sm': 4,
      'g10-ae': 4,
      'g10-en': 4,
      'g10-ed': 3,
    },
    learningCharacter: {
      curiosity: 4,
      discipline: 4,
      conduct: 4,
      collaboration: 4,
    },
    variantSeed: 0,
    teacherNotes:
      'Led electrolysis setup smoothly; ask parents about science olympiad interest.',
    followUps: [
      { id: 'fu-1', text: 'Share Chemistry Olympiad enrichment sheet', done: false },
    ],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480000000,
  },
  {
    id: 'sample-2',
    firstName: 'Rafi',
    lastName: 'Pratama',
    gradeLevel: '10',
    period: '10A',
    pronouns: 'he/him',
    unitMastery: {
      'g10-sm': 4,
      'g10-ae': 3,
      'g10-en': 2,
      'g10-ed': 3,
    },
    learningCharacter: {
      curiosity: 3,
      discipline: 4,
      conduct: 3,
      collaboration: 2,
    },
    variantSeed: 0,
    teacherNotes:
      'Very fast with mole conversions; remind about listening to lab partners before rushing ahead.',
    followUps: [
      {
        id: 'fu-2',
        text: 'Share salt preparation visual guide before next quiz',
        done: true,
      },
    ],
    conferenceCompleted: true,
    isSample: true,
    updatedAt: 1733480100000,
  },
  {
    id: 'sample-3',
    firstName: 'Nabila',
    lastName: 'Putri',
    gradeLevel: '10',
    period: '10B',
    pronouns: 'she/her',
    unitMastery: {
      'g10-sm': 4,
      'g10-ae': 3,
      'g10-en': 4,
      'g10-ed': 2,
    },
    learningCharacter: {
      curiosity: 4,
      discipline: 3,
      conduct: 4,
      collaboration: 3,
    },
    variantSeed: 0,
    teacherNotes:
      'Thoughtful questions during bonding labs. Benefits from step-by-step stoichiometry scaffolds.',
    followUps: [],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480200000,
  },
  {
    id: 'sample-4',
    firstName: 'Farhan',
    lastName: 'Hakim',
    gradeLevel: '11',
    period: '11B',
    pronouns: 'he/him',
    unitMastery: {
      'g11-st': 2,
      'g11-el': 2,
      'g11-rx': 3,
    },
    learningCharacter: {
      curiosity: 3,
      discipline: 1,
      conduct: 2,
      collaboration: 3,
    },
    variantSeed: 0,
    teacherNotes:
      'Engages well in AS practicals, but missed two problem sets and looked sleepy in Tuesday morning class.',
    followUps: [
      {
        id: 'fu-3',
        text: 'Check in with dorm mentor on evening sleep and homework tracker',
        done: false,
      },
    ],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480300000,
  },
  {
    id: 'sample-5',
    firstName: 'Zahra',
    lastName: 'Azzahra',
    gradeLevel: '11',
    period: '11A',
    pronouns: 'she/her',
    unitMastery: {
      'g11-st': 3,
      'g11-el': 4,
      'g11-rx': 3,
    },
    learningCharacter: {
      curiosity: 2,
      discipline: 4,
      conduct: 4,
      collaboration: 3,
    },
    variantSeed: 0,
    teacherNotes:
      'Quietly thorough and punctual. Encourage asking questions early when Kp equilibrium shifts feel tricky.',
    followUps: [],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480400000,
  },
  {
    id: 'sample-6',
    firstName: 'Dimas',
    lastName: 'Nugroho',
    gradeLevel: '12',
    period: '12A',
    pronouns: 'he/him',
    unitMastery: {
      'g12-th': 3,
      'g12-el': 2,
      'g12-eq': 1,
      'g12-tr': 3,
      'g12-og': 2,
      'g12-an': 3,
    },
    learningCharacter: {
      curiosity: 4,
      discipline: 2,
      conduct: 1,
      collaboration: 2,
    },
    variantSeed: 0,
    teacherNotes:
      'Curious about A2 spectroscopy, but put head down twice this week and needs reminders on respectful tone in group work.',
    followUps: [
      {
        id: 'fu-4',
        text: 'Align dorm lights-out check-in and seat near front of room',
        done: false,
      },
    ],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480500000,
  },
];
