import {
  ChemistryUnit,
  GradeLevel,
  HabitCriterionDefinition,
  HabitLevel,
  MasteryLevel,
  Pronouns,
  StudentProfile,
} from '../types/chemistry';

export const SCHOOL_NAME = 'Sekolah Insan Cendekia Madani';

export const GRADE_LEVELS: { id: GradeLevel; label: string; track: string }[] = [
  { id: '10', label: 'Grade 10', track: 'IGCSE' },
  { id: '11', label: 'Grade 11', track: 'IGCSE' },
  { id: '12', label: 'Grade 12', track: 'A2 Level' },
];

export function inferGradeLevel(period: string): GradeLevel {
  const trimmed = period.trim().toUpperCase();
  if (/^(12|XII)\b/.test(trimmed) || trimmed.startsWith('12')) return '12';
  if (/^(11|XI)\b/.test(trimmed) || trimmed.startsWith('11')) return '11';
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
      levelDescriptors: {
        1: 'Building initial familiarity with particle spacing, movement, and phase-change terms.',
        2: 'Describing particle behavior and heating curves with structured prompts and diagrams.',
        3: 'Explaining changes of state, gas pressure, and diffusion clearly using kinetic particle theory.',
        4: 'Connecting particle motion, molecular mass, and temperature across unfamiliar diffusion scenarios.',
      },
    },
    {
      id: 'g10-ae',
      gradeLevel: '10',
      atomicNumber: 2,
      symbol: 'Ae',
      name: 'Atoms, Elements, and Compounds',
      focusArea: 'Atomic structure, isotopes, and ionic, covalent, and metallic bonding',
      levelDescriptors: {
        1: 'Practicing subatomic particle counts, shell diagrams, and distinguishing elements from compounds.',
        2: 'Drawing dot-and-cross diagrams and identifying bond types reliably with guided review.',
        3: 'Explaining isotopes, electron configurations, and how bonding determines melting point and conductivity.',
        4: 'Predicting unfamiliar material properties and giant structures smoothly from atomic and bonding models.',
      },
    },
    {
      id: 'g10-en',
      gradeLevel: '10',
      atomicNumber: 3,
      symbol: 'En',
      name: 'Chemistry of The Environment',
      focusArea: 'Water treatment, air composition, pollutants, and climate chemistry',
      levelDescriptors: {
        1: 'Learning core air gases, water tests, and common environmental pollutants.',
        2: 'Identifying pollutant sources and water purification steps with structured class scaffolds.',
        3: 'Explaining greenhouse effects, catalytic converters, and treatment processes using chemical reasoning.',
        4: 'Evaluating real-world environmental solutions and balanced trade-offs with strong chemical accuracy.',
      },
    },
    {
      id: 'g10-ed',
      gradeLevel: '10',
      atomicNumber: 4,
      symbol: 'Ed',
      name: 'Experimental Design',
      focusArea: 'Apparatus, measurement, separation techniques, and testing purity',
      levelDescriptors: {
        1: 'Becoming familiar with lab glassware, measuring tools, and basic separation steps.',
        2: 'Selecting appropriate separation methods and recording clean measurements with guidance.',
        3: 'Designing reliable separations, interpreting Rf values, and testing purity independently.',
        4: 'Critiquing experimental accuracy, identifying sources of error, and refining lab procedures proactively.',
      },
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
      levelDescriptors: {
        1: 'Building foundational fluency with chemical formulae, balancing equations, and relative mass.',
        2: 'Solving standard mole-to-mass and concentration problems with step-by-step scaffolding.',
        3: 'Completing multi-step mole, gas volume, limiting reactant, and percentage yield setups independently.',
        4: 'Tackling unfamiliar titration and empirical formula problems with clean, verifiable dimensional logic.',
      },
    },
    {
      id: 'g11-el',
      gradeLevel: '11',
      atomicNumber: 2,
      symbol: 'El',
      name: 'Electrochemistry',
      focusArea: 'Electrolysis of molten and aqueous compounds, and fuel cells',
      levelDescriptors: {
        1: 'Learning electrode terms, ion movement, and basic electrolysis observations.',
        2: 'Predicting anode/cathode products in simple molten and aqueous electrolytes with guidance.',
        3: 'Writing balanced half-equations and explaining selective discharge and electroplating accurately.',
        4: 'Analyzing competing ion discharge, fuel-cell efficiency, and industrial applications independently.',
      },
    },
    {
      id: 'g11-rx',
      gradeLevel: '11',
      atomicNumber: 3,
      symbol: 'Rx',
      name: 'Chemical Reactions',
      focusArea: 'Rates of reaction, reversible reactions, equilibrium, and redox',
      levelDescriptors: {
        1: 'Recognizing physical vs. chemical changes, rate factors, and basic oxidation/reduction terms.',
        2: 'Explaining rate changes and redox shifts using collision theory and guided examples.',
        3: 'Interpreting rate graphs, Le Chatelier equilibrium shifts, and oxidation states independently.',
        4: 'Synthesizing kinetics, equilibrium yield, and redox behavior across unfamiliar industrial conditions.',
      },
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
      levelDescriptors: {
        1: 'Building familiarity with lattice enthalpy, entropy sign predictions, and energy cycles.',
        2: 'Constructing Born-Haber cycles and calculating Gibbs free energy with structured guidance.',
        3: 'Applying enthalpy, entropy, and feasibility calculations accurately across ionic and solution systems.',
        4: 'Connecting thermodynamic trends, charge density, and temperature feasibility across unfamiliar reactions.',
      },
    },
    {
      id: 'g12-el',
      gradeLevel: '12',
      atomicNumber: 2,
      symbol: 'El',
      name: 'Electrochemistry',
      focusArea: 'Standard electrode potentials, Nernst equation, and fuel cells',
      levelDescriptors: {
        1: 'Learning standard electrode setup, cell notation, and how E° values compare.',
        2: 'Calculating cell EMF and predicting feasibility under standard conditions with guidance.',
        3: 'Applying E° values, non-standard Nernst shifts, and redox predictions independently.',
        4: 'Synthesizing electrode kinetics, concentration effects, and electrochemical cell design smoothly.',
      },
    },
    {
      id: 'g12-eq',
      gradeLevel: '12',
      atomicNumber: 3,
      symbol: 'Eq',
      name: 'Further Equilibria & Kinetics',
      focusArea: 'Buffers, Ka/Ksp, rate equations, and reaction mechanisms',
      levelDescriptors: {
        1: 'Practicing Ka/pH expressions, buffer components, and reading initial rate tables.',
        2: 'Solving buffer pH, Ksp, and rate-order problems consistently with worked scaffolds.',
        3: 'Linking rate equations to rate-determining steps and handling buffer/titration curves independently.',
        4: 'Deriving complex mechanisms and quantitative equilibrium shifts cleanly in unfamiliar problems.',
      },
    },
    {
      id: 'g12-tr',
      gradeLevel: '12',
      atomicNumber: 4,
      symbol: 'Tr',
      name: 'Transition Elements',
      focusArea: 'Ligand exchange, complex colors, and variable oxidation states',
      levelDescriptors: {
        1: 'Learning d-block properties, coordination numbers, and common complex ion colors.',
        2: 'Explaining ligand exchange and variable oxidation states with structured reference.',
        3: 'Connecting d-orbital splitting, stability constants, and catalysis clearly across transition complexes.',
        4: 'Predicting stereoisomerism, redox catalysis, and ligand substitution equilibria independently.',
      },
    },
    {
      id: 'g12-og',
      gradeLevel: '12',
      atomicNumber: 5,
      symbol: 'Og',
      name: 'A2 Organic Synthesis',
      focusArea: 'Arenes, acyl chlorides, amino acids, and multi-step synthesis',
      levelDescriptors: {
        1: 'Building familiarity with benzene reactivity, functional group tests, and polymer links.',
        2: 'Tracing electrophilic substitution and condensation reactions with guided synthesis maps.',
        3: 'Designing multi-step synthesis pathways and explaining acyl/arene reactivity independently.',
        4: 'Planning elegant multi-step routes and stereochemical mechanisms across unfamiliar organic targets.',
      },
    },
    {
      id: 'g12-an',
      gradeLevel: '12',
      atomicNumber: 6,
      symbol: 'An',
      name: 'Spectroscopy & Practical',
      focusArea: '1H/13C NMR, chromatography, and independent investigation',
      levelDescriptors: {
        1: 'Practicing chemical shift tables, peak integration, and basic chromatography Rf reading.',
        2: 'Deducing simple organic structures from combined IR, MS, and NMR spectra with guidance.',
        3: 'Interpreting splitting patterns, D2O exchange, and chromatographic evidence independently.',
        4: 'Integrating multi-spectra evidence and experimental error analysis to verify complex structures.',
      },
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
    levelDescriptors: {
      1: 'Rarely asks questions in class or labs and needs prompting to voice confusion early.',
      2: 'Beginning to ask questions during check-ins, though often waits for teacher prompts.',
      3: 'Asks clear, relevant questions during demos and seeks the reasoning behind reactions.',
      4: 'Regularly asks insightful "why" and "what if" questions linking labs to particle models.',
    },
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
    levelDescriptors: {
      1: 'Several assignments missed or submitted late; needs a structured daily dorm checklist.',
      2: 'Completes most work, with occasional late submissions or rushed steps near deadlines.',
      3: 'Submits homework and lab write-ups reliably on time with steady completeness.',
      4: 'Consistently punctual across every task, turning in thorough, well-checked work early.',
    },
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
    levelDescriptors: {
      1: 'Struggles to stay awake and alert in class at times and needs reminders on respectful speech.',
      2: 'Generally polite, though occasional drowsiness or casual side remarks interrupt focus.',
      3: 'Alert, attentive, and courteous in class, upholding respectful language with everyone.',
      4: 'Models exemplary adab—arriving rested, focused, and warm in every classroom interaction.',
    },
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
    levelDescriptors: {
      1: 'Needs closer supervision to follow safety rules, share bench duties, and clean stations.',
      2: 'Willing teammate who benefits from clearer role sharing and consistent station cleanup.',
      3: 'Collaborates smoothly with lab partners, follows safety rules, and keeps stations clean.',
      4: 'Exemplary partner who shares tasks fairly, listens well, and models lab equipment amanah.',
    },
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

type RosterSeedEntry = [
  fullName: string,
  period: string,
  gradeLevel: GradeLevel,
  pronouns: Pronouns,
];

const INITIAL_ROSTER_ENTRIES: RosterSeedEntry[] = [
  // X IPA 1 (18 students, Grade 10)
  ['Amando Saktika Ardhani', 'X IPA 1', '10', 'he/him'],
  ['Attalah Raditya Hakim', 'X IPA 1', '10', 'he/him'],
  ['Dhaffy Rafisqy Ramadhan Hartono', 'X IPA 1', '10', 'he/him'],
  ['Farrel Ahnaf Ginting', 'X IPA 1', '10', 'he/him'],
  ['Gerald Athallah Ayung', 'X IPA 1', '10', 'he/him'],
  ['Haiban Amanullah Rusydan', 'X IPA 1', '10', 'he/him'],
  ['Muhammad Abyan Akmal Wafa', 'X IPA 1', '10', 'he/him'],
  ['Muhammad Fathan Mubiina', 'X IPA 1', '10', 'he/him'],
  ['Muhammad Kenzie Abie', 'X IPA 1', '10', 'he/him'],
  ['Muhammad Toriq Al Akbar', 'X IPA 1', '10', 'he/him'],
  ['Prawira Rafif Hambali', 'X IPA 1', '10', 'he/him'],
  ['Prince Naveen Yumasa', 'X IPA 1', '10', 'he/him'],
  ['Radhika Arsya Adhyastha', 'X IPA 1', '10', 'he/him'],
  ['Rafa Hayfa Sasmita', 'X IPA 1', '10', 'he/him'],
  ['Rahmat Adrian Sitorus', 'X IPA 1', '10', 'he/him'],
  ['Raja Darian Ksatria', 'X IPA 1', '10', 'he/him'],
  ['Syazwi Saleh', 'X IPA 1', '10', 'he/him'],
  ['Xander Nathaniel Budiyanto', 'X IPA 1', '10', 'he/him'],

  // X IPA 2 (11 students, Grade 10)
  ['Audrey Atha Nityasa', 'X IPA 2', '10', 'she/her'],
  ['Carissa Zhafira Ziaramadhan', 'X IPA 2', '10', 'she/her'],
  ['Elvira Natavia Mayputri Hasan', 'X IPA 2', '10', 'she/her'],
  ['Fadiyah Nida Naifah', 'X IPA 2', '10', 'she/her'],
  ['Jihan Khansa Adzkiya Helga', 'X IPA 2', '10', 'she/her'],
  ['Kayyisa Mazea Arlym', 'X IPA 2', '10', 'she/her'],
  ['Namira Maharani Reyhalil', 'X IPA 2', '10', 'she/her'],
  ['Queenza Annisava Herri', 'X IPA 2', '10', 'she/her'],
  ['Syaquila Janeeta Laurie', 'X IPA 2', '10', 'she/her'],
  ['Tara Azkia Halona Yustisio', 'X IPA 2', '10', 'she/her'],
  ['Wanda Zhafira Nur Izzatunnisa', 'X IPA 2', '10', 'she/her'],

  // XI IPA 1 (12 students, Grade 11)
  ['Andi Muhammad Fawwaaz Faqih', 'XI IPA 1', '11', 'he/him'],
  ['Athar Mahesa Putra', 'XI IPA 1', '11', 'he/him'],
  ['Daffa Sardjasasmita', 'XI IPA 1', '11', 'he/him'],
  ['Fathir Eka', 'XI IPA 1', '11', 'he/him'],
  ['Genius Daanish Susanto', 'XI IPA 1', '11', 'he/him'],
  ['Ghazy Muhammad Rafael', 'XI IPA 1', '11', 'he/him'],
  ['Kumara Panji Darojatun', 'XI IPA 1', '11', 'he/him'],
  ['Muhammad Aidan Arrayyan', 'XI IPA 1', '11', 'he/him'],
  ['Muhammad Arvan Sholih', 'XI IPA 1', '11', 'he/him'],
  ['Muhammad Azril Artaputra', 'XI IPA 1', '11', 'he/him'],
  ['Muhammad Danish Sayoko', 'XI IPA 1', '11', 'he/him'],
  ['Zaidan Firas Zulkarnain', 'XI IPA 1', '11', 'he/him'],

  // XI IPA 2 (13 students, Grade 11)
  ['Adzkiya Zalfa Athifa', 'XI IPA 2', '11', 'she/her'],
  ['Amabel Naquita Demerly', 'XI IPA 2', '11', 'she/her'],
  ['Aminah Nada Fakhirah', 'XI IPA 2', '11', 'she/her'],
  ['Andi Andara Salsabila', 'XI IPA 2', '11', 'she/her'],
  ['Asyifa Syazikirana Syahril', 'XI IPA 2', '11', 'she/her'],
  ['Nadia Putri Ananda', 'XI IPA 2', '11', 'she/her'],
  ['Nadiah Fauziyah Hakim', 'XI IPA 2', '11', 'she/her'],
  ['Naurah Syafa Putri Harimurti', 'XI IPA 2', '11', 'she/her'],
  ['Quinsyadza Tsabitha Maryanto', 'XI IPA 2', '11', 'she/her'],
  ['Raissya Azzalya Susanti', 'XI IPA 2', '11', 'she/her'],
  ['Saskia Azra Fadilla', 'XI IPA 2', '11', 'she/her'],
  ['Shafira Syufi Syukur', 'XI IPA 2', '11', 'she/her'],
  ['Shaomi Cheryl Adzka Adiona', 'XI IPA 2', '11', 'she/her'],
];

function buildRosterStudent(
  [fullName, period, gradeLevel, pronouns]: RosterSeedEntry,
  index: number
): StudentProfile {
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts[0] ?? '';
  const lastName = parts.slice(1).join(' ');
  const unitMastery: Record<string, MasteryLevel> = {};
  for (const unit of DEFAULT_UNITS_BY_GRADE[gradeLevel]) {
    unitMastery[unit.id] = 3;
  }
  return {
    id: `icm-${gradeLevel}-${index + 1}`,
    firstName,
    lastName,
    gradeLevel,
    period,
    pronouns,
    unitMastery,
    learningCharacter: {
      curiosity: 3,
      discipline: 3,
      conduct: 3,
      collaboration: 3,
    },
    variantSeed: index,
    teacherNotes: '',
    followUps: [],
    conferenceCompleted: false,
    isSample: false,
    updatedAt: 1733480000000 + index * 1000,
  };
}

export const SAMPLE_STUDENTS: StudentProfile[] = INITIAL_ROSTER_ENTRIES.map(
  buildRosterStudent
);
