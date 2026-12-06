import {
  ArchetypeDefinition,
  ChemistryUnit,
  DispositionOption,
  GrowthDispositionOption,
  MasteryLevel,
  StudentProfile,
} from '../types/chemistry';

export const SCHOOL_NAME = 'Sekolah Insan Cendekia Madani';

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

export const DEFAULT_UNITS: ChemistryUnit[] = [
  {
    id: 'at',
    atomicNumber: 1,
    symbol: 'At',
    name: 'Atomic Structure',
    focusArea: 'Electron configuration and periodic trends',
  },
  {
    id: 'bd',
    atomicNumber: 2,
    symbol: 'Bd',
    name: 'Chemical Bonding',
    focusArea: 'Molecular geometry and intermolecular forces',
  },
  {
    id: 'st',
    atomicNumber: 3,
    symbol: 'St',
    name: 'Stoichiometry',
    focusArea: 'Mole ratios, limiting reactants, and yield',
  },
  {
    id: 'th',
    atomicNumber: 4,
    symbol: 'Th',
    name: 'Thermochemistry',
    focusArea: 'Enthalpy, calorimetry, and reaction energy',
  },
  {
    id: 'so',
    atomicNumber: 5,
    symbol: 'So',
    name: 'Solutions & Equilibrium',
    focusArea: 'Molarity, solubility, and dynamic balance',
  },
  {
    id: 'lb',
    atomicNumber: 6,
    symbol: 'Lb',
    name: 'Lab Inquiry',
    focusArea: 'Experimental design, precision, and lab safety',
  },
];

export const LEARNER_ARCHETYPES: ArchetypeDefinition[] = [
  {
    id: 'hands-on-investigator',
    label: 'Hands-On Investigator',
    shortTagline: 'Clicks fastest when testing ideas at the lab bench',
    description:
      'Builds understanding by observing real reactions, handling apparatus, and connecting physical evidence back to chemical models.',
    classroomInsight: [
      'Physical lab observations anchor abstract particle behavior for {firstName}, turning equations into concrete cause-and-effect.',
      '{firstName} engages most deeply during bench experiments, where seeing color changes, precipitates, or temperature shifts makes concepts stick.',
      'Starting from tangible lab phenomena helps {firstName} unlock the reasoning behind symbolic chemical equations.',
    ],
  },
  {
    id: 'analytical-solver',
    label: 'Analytical Problem-Solver',
    shortTagline: 'Thrives on structured logic, ratios, and quantitative steps',
    description:
      'Approaches chemistry systematically, breaking multi-step conversions and reaction relationships into clear, verifiable sequences.',
    classroomInsight: [
      '{firstName} shows strong momentum when problems have clear dimensional pathways and measurable relationships to track.',
      'Step-by-step quantitative reasoning gives {firstName} confidence, especially when checking whether calculated values make physical sense.',
      '{firstName} naturally looks for patterns in ratios, conservation laws, and balanced equations to verify answers.',
    ],
  },
  {
    id: 'visual-synthesizer',
    label: 'Visual Synthesizer',
    shortTagline: 'Connects big ideas through diagrams and particle models',
    description:
      'Makes sense of invisible atomic interactions by sketching Lewis structures, energy diagrams, and molecular representations.',
    classroomInsight: [
      'Sketching particle-level models and energy profiles helps {firstName} bridge microscopic structure with observable properties.',
      '{firstName} retains chemistry ideas best when concepts are mapped visually rather than memorized as isolated rules.',
      'Diagrams, molecular models, and color-coded reaction pathways are where {firstName} turns complex topics into clear intuition.',
    ],
  },
  {
    id: 'collaborative-explorer',
    label: 'Collaborative Explorer',
    shortTagline: 'Sharpens thinking through lab-partner dialogue and debate',
    description:
      'Processes new chemistry concepts by talking through predictions, comparing lab data with peers, and refining shared explanations.',
    classroomInsight: [
      'Explaining reasoning out loud to a lab partner helps {firstName} catch subtle misconceptions early and strengthen clarity.',
      '{firstName} brings energy to small-group inquiry, often prompting teammates to test why a reaction behaved unexpectedly.',
      'Peer discussion serves as a sounding board where {firstName} translates first instincts into accurate scientific language.',
    ],
  },
  {
    id: 'methodical-craftsperson',
    label: 'Methodical Craftsperson',
    shortTagline: 'Consistent, detail-focused, and steady in lab technique',
    description:
      'Works carefully through procedures, keeps organized data tables, and values accuracy in measurement and documentation.',
    classroomInsight: [
      '{firstName} brings patience and precision to lab protocols, recording clean measurements that support reliable conclusions.',
      'Careful pacing and organized notes allow {firstName} to build steady mastery without rushing past foundational details.',
      'Structured checklists and clear lab procedures let {firstName} produce thorough, dependable work.',
    ],
  },
  {
    id: 'curious-theorist',
    label: 'Curious Theorist',
    shortTagline: 'Asks deep "why" questions beyond the textbook rules',
    description:
      'Drawn to underlying mechanisms, periodic exceptions, and how atomic principles explain everyday materials and energy.',
    classroomInsight: [
      '{firstName} is energized by understanding why chemical rules work, not just applying a formula by rote.',
      'Connecting classroom topics to real-world materials or reaction mechanisms keeps {firstName} intellectually invested.',
      '{firstName} asks thoughtful "what if" questions that push beyond surface memorization toward deeper chemical reasoning.',
    ],
  },
];

export const STRENGTH_DISPOSITIONS: DispositionOption[] = [
  {
    id: 'lab-curiosity',
    label: 'Lab Curiosity',
    phrases: [
      'brings genuine curiosity and wonder to the lab bench, asking thoughtful questions about what reactions reveal at the particle level',
      'approaches experiments with an observant eye and authentic curiosity about why chemical changes unfold the way they do',
      'shows strong scientific curiosity during investigations, looking beyond the procedure to understand the underlying behavior',
    ],
  },
  {
    id: 'collaborative-leadership',
    label: 'Adab & Teamwork',
    phrases: [
      'models warm adab with lab partners, sharing apparatus duties fairly and keeping group discussions respectful and focused',
      'contributes positively in small-group work, listening attentively to peers and helping align shared observations',
      'sets a welcoming, cooperative tone at the lab station so every classmate feels included in collecting data',
    ],
  },
  {
    id: 'analytical-persistence',
    label: 'Ikhtiar & Resilience',
    phrases: [
      'shows steady ikhtiar through multi-step chemistry problems instead of giving up when a first setup feels unfamiliar',
      'sticks patiently with challenging calculations, testing another pathway when an initial approach stalls',
      'handles tricky practice sets with calm resilience, treating mistakes as clues to refine {possessive} setup',
    ],
  },
  {
    id: 'safety-precision',
    label: 'Amanah in Lab Craft',
    phrases: [
      'practices strong amanah with shared lab equipment, modeling careful safety and clean measurement habits',
      'takes pride in trustworthy bench technique, keeping stations orderly and measurements honest and consistent',
      'treats safety protocols and calibration with care, producing dependable experimental data for analysis',
    ],
  },
  {
    id: 'conceptual-connectors',
    label: 'Big-Picture Thinking',
    phrases: [
      'connects new units smoothly to earlier concepts, spotting how atomic structure shapes later bonding and reactivity',
      'frequently bridges ideas across chapters, linking microscopic particle forces to observable lab behavior',
      'sees chemistry as a connected story rather than isolated facts, strengthening long-term retention',
    ],
  },
  {
    id: 'prepared-organized',
    label: 'Boarding Readiness',
    phrases: [
      'arrives ready for morning chemistry with pre-lab thinking done and dorm-packed notes neatly structured',
      'maintains well-organized notebooks and lab logs that make evening dorm review straightforward',
      'manages the rhythm between dorm routines and classroom readiness reliably across units',
    ],
  },
  {
    id: 'scientific-communication',
    label: 'Clear Scientific Voice',
    phrases: [
      'explains chemical claims clearly using specific evidence from lab measurements rather than vague guesses',
      'writes concise, well-reasoned lab conclusions that tie experimental data directly to chemical principles',
      'articulates reasoning clearly and politely in class discussions, helping peers follow complex models',
    ],
  },
  {
    id: 'receptive-feedback',
    label: 'Humility & Feedback',
    phrases: [
      'receives feedback with humility, revisiting missed concepts promptly and applying corrections on subsequent tasks',
      'uses teacher check-ins and practice feedback effectively to close small gaps before assessments',
      'welcomes coaching during class time and actively adjusts {possessive} strategy based on guidance',
    ],
  },
  {
    id: 'quantitative-care',
    label: 'Unit & Ratio Discipline',
    phrases: [
      'tracks units and significant figures carefully, reducing avoidable arithmetic slips in stoichiometry and calorimetry',
      'demonstrates disciplined attention to dimensional analysis, labeling every conversion step clearly',
      'checks whether calculated answers make physical sense before moving on to the next question',
    ],
  },
  {
    id: 'active-engagement',
    label: 'Engaged Participation',
    phrases: [
      'contributes actively during class demonstrations, offering predictions and testing hypotheses thoughtfully',
      'stays mentally present throughout lessons, engaging willingly with warm-up questions and whiteboard work',
      'brings consistent focus to daily classroom activities and encourages thoughtful dialogue around the room',
    ],
  },
  {
    id: 'independent-drive',
    label: 'Self-Directed Focus',
    phrases: [
      'uses independent study time purposefully, pacing work well without needing constant reminders',
      'takes ownership of {possessive} learning pace, seeking targeted clarification whenever a concept feels fuzzy',
      'demonstrates mature self-direction during solo problem-solving and dorm pre-lab preparation',
    ],
  },
  {
    id: 'visual-modeling',
    label: 'Model-Based Reasoning',
    phrases: [
      'uses sketches and particle diagrams skillfully to unpack unseen molecular interactions',
      'translates word problems into clear visual diagrams before attempting equations or explanations',
      'reasons fluently with molecular structures and energy diagrams to justify chemical predictions',
    ],
  },
];

export const GROWTH_DISPOSITIONS: GrowthDispositionOption[] = [
  {
    id: 'show-work-steps',
    label: 'Showing Multi-Step Reasoning',
    phrases: [
      'writing out intermediate unit conversions and reasoning steps more consistently, rather than relying on mental shortcuts',
      'documenting each step of multi-part problems on paper so {subject} can spot where a ratio or sign shifted',
      'slowing down slightly on calculations to lay out full dimensional setups before reaching for a calculator',
    ],
    suggestedActions: [
      'Write unit labels on every step of stoichiometry and thermochemistry setups during class and dorm evening study',
      'Circle the target unit at the start of every multi-step chemistry problem before computing',
    ],
    parentTips: [
      'During your weekend call, praise {firstName}\'s careful effort and ask how {possessive} problem-solving habits are going in class.',
      'Send a quick encouraging note reminding {firstName} that neat step-by-step work protects accuracy just as much as speed, and keep {object} in your du\'a.',
    ],
  },
  {
    id: 'scientific-precision',
    label: 'Precision in Explanations',
    phrases: [
      'using exact chemistry vocabulary (such as intermolecular forces vs. covalent bonds) when justifying written conclusions',
      'sharpening written explanations so claims distinguish clearly between atomic-level causes and observable results',
      'moving from general intuition toward precise scientific phrasing in short-answer responses',
    ],
    suggestedActions: [
      'Include one particle-level "because" statement in every written lab conclusion',
      'Spend 10 minutes during evening dorm study reviewing key unit vocabulary cards with a classmate',
    ],
    parentTips: [
      'On weekend calls or holiday visits, invite {firstName} to explain one lab phenomenon they enjoyed in simple words.',
      'Affirm {firstName}\'s growing scientific voice and continue partnering with us through encouragement and du\'a.',
    ],
  },
  {
    id: 'lab-pacing',
    label: 'Lab Pacing & Time Management',
    phrases: [
      'budgeting lab bench time evenly so cleanup and initial data analysis finish cleanly before the bell',
      'starting lab setups promptly after pre-lab briefings to leave breathing room for repeat trials',
      'balancing thorough measurements with brisk setup transitions during timed experiments',
    ],
    suggestedActions: [
      'Preview the lab procedure during evening dorm study and highlight the two longest steps before lab day',
      'Assign station roles with lab partners in the first two minutes of bench time',
    ],
    parentTips: [
      'Remind {firstName} during weekend calls to preview upcoming lab days the evening before in the dorm so mornings feel unhurried.',
      'Celebrate steady time-management growth and feel free to check in with me or {possessive} dorm mentor anytime.',
    ],
  },
  {
    id: 'early-questions',
    label: 'Asking Questions Early',
    phrases: [
      'raising questions during class or dorm study as soon as a concept feels unclear, rather than waiting until quiz review',
      'advocating early for brief check-ins when a new topic introduces unfamiliar math or abstract models',
      'speaking up earlier in small-group or whole-class moments when a step does not yet make sense',
    ],
    suggestedActions: [
      'Mark one question with a star during evening dorm study to ask during the next chemistry class check-in',
      'Form a short 15-minute peer check-in or visit the teacher desk whenever a new unit introduces new equations',
    ],
    parentTips: [
      'Normalize asking specific questions on weekend calls: encourage {firstName} to ask teachers early rather than carrying confusion alone.',
      'Reassure {firstName} that seeking help early is a strength of a thoughtful learner, and keep supporting {object} with warm encouragement and du\'a.',
    ],
  },
  {
    id: 'error-analysis',
    label: 'Connecting Data to Error Sources',
    phrases: [
      'digging deeper into why experimental yields differ from theoretical predictions instead of stopping at "human error"',
      'linking specific lab observations (like incomplete drying or heat loss) directly to the direction of measurement error',
      'strengthening post-lab reflection by tracing how one procedural step affects the final calculated value',
    ],
    suggestedActions: [
      'Replace generic "human error" notes with one concrete physical cause and whether it pushed results high or low',
      'Compare data trends with a neighboring lab group before finalizing post-lab analysis',
    ],
    parentTips: [
      'During weekend calls or breaks, ask {firstName} what surprised {object} most in recent lab experiments and why results varied.',
      'Affirm {firstName}\'s curiosity when experiments do not go as planned, reminding {object} that real science learns from unexpected data.',
    ],
  },
  {
    id: 'consistent-review',
    label: 'Spaced Dorm Review Habits',
    phrases: [
      'revisiting cumulative concepts in short evening study blocks rather than cramming right before unit assessments',
      'keeping earlier units warm (especially mole concepts and bonding) as new chapters build on top of them',
      'building a steady rhythm of 15-minute spaced dorm practice so foundational skills stay automatic',
    ],
    suggestedActions: [
      'Schedule two 15-minute mixed review blocks during weekly dorm evening study covering prior unit essentials',
      'Create a one-page visual summary sheet at the close of each chemistry unit',
    ],
    parentTips: [
      'Ask on your weekend call which two evenings in the dorm worked best for short chemistry review, and encourage consistency over late-night cramming.',
      'Keep encouraging steady daily ikhtiar and stay connected with us or {possessive} dorm mentor if exam weeks feel heavy.',
    ],
  },
  {
    id: 'math-confidence',
    label: 'Confidence in Quantitative Setups',
    phrases: [
      'trusting {possessive} own conceptual intuition when translating chemistry word problems into algebraic setups',
      'building fluency with ratios, scientific notation, and algebraic rearrangement so math feels like a helpful tool',
      'practicing low-stakes quantitative warm-ups to build speed and assurance alongside strong conceptual instincts',
    ],
    suggestedActions: [
      'Write known values and the target quantity at the top of every quantitative problem before choosing an equation',
      'Work through three comparison examples with a dorm study partner each week for ratio-heavy units',
    ],
    parentTips: [
      'Reinforce during weekend calls that chemistry math grows through steady practice and pattern recognition, not speed alone.',
      'Your calm affirmation and du\'a go a long way in helping {firstName} approach quantitative units with confidence.',
    ],
  },
  {
    id: 'focus-transitions',
    label: 'Sustained Focus During Practice',
    phrases: [
      'maintaining steady focus during independent seatwork transitions after lively lab or group discussions',
      'channeling strong curiosity into quiet, individual problem-solving stretches without losing momentum',
      'completing solo check-for-understanding problems thoroughly before moving to peer conversation',
    ],
    suggestedActions: [
      'Use a quiet 8-minute focus stretch on solo practice problems before comparing answers with a classmate',
      'Keep only the current worksheet and periodic table on the desk during independent work',
    ],
    parentTips: [
      'Affirm {firstName}\'s efforts to stay balanced between social dorm life and quiet focus blocks during evening study.',
      'On holiday visits or calls, ask what helps {firstName} settle into focused study best, and continue partnering with us in du\'a.',
    ],
  },
];

export const SPECTRUM_AXES = [
  {
    key: 'handsOnVsTheoretical' as const,
    leftLabel: 'Hands-On Lab',
    rightLabel: 'Theoretical',
  },
  {
    key: 'conceptualVsQuantitative' as const,
    leftLabel: 'Conceptual',
    rightLabel: 'Quantitative',
  },
  {
    key: 'independentVsCollaborative' as const,
    leftLabel: 'Independent',
    rightLabel: 'Collaborative',
  },
  {
    key: 'methodicalVsExploratory' as const,
    leftLabel: 'Methodical',
    rightLabel: 'Exploratory',
  },
];

export const SAMPLE_STUDENTS: StudentProfile[] = [
  {
    id: 'sample-1',
    firstName: 'Aisyah',
    lastName: 'Rahmadani',
    period: '10A',
    pronouns: 'she/her',
    unitMastery: {
      at: 4,
      bd: 4,
      st: 3,
      th: 3,
      so: 4,
      lb: 4,
    },
    archetypeId: 'hands-on-investigator',
    spectrum: {
      handsOnVsTheoretical: 2,
      conceptualVsQuantitative: 3,
      independentVsCollaborative: 4,
      methodicalVsExploratory: 4,
    },
    strengthIds: ['lab-curiosity', 'collaborative-leadership', 'conceptual-connectors'],
    growthId: 'error-analysis',
    variantSeed: 0,
    teacherNotes: 'Led calorimetry setup smoothly; ask parents about science olympiad interest.',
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
    period: '10A',
    pronouns: 'he/him',
    unitMastery: {
      at: 3,
      bd: 2,
      st: 4,
      th: 3,
      so: 2,
      lb: 3,
    },
    archetypeId: 'analytical-solver',
    spectrum: {
      handsOnVsTheoretical: 4,
      conceptualVsQuantitative: 5,
      independentVsCollaborative: 2,
      methodicalVsExploratory: 1,
    },
    strengthIds: ['quantitative-care', 'analytical-persistence', 'independent-drive'],
    growthId: 'scientific-precision',
    variantSeed: 0,
    teacherNotes: 'Very fast with mole conversions; remind about explaining intermolecular forces conceptually.',
    followUps: [
      { id: 'fu-2', text: 'Share molecular polarity visual guide before next quiz', done: true },
    ],
    conferenceCompleted: true,
    isSample: true,
    updatedAt: 1733480100000,
  },
  {
    id: 'sample-3',
    firstName: 'Nabila',
    lastName: 'Putri',
    period: '10B',
    pronouns: 'she/her',
    unitMastery: {
      at: 3,
      bd: 4,
      st: 2,
      th: 2,
      so: 3,
      lb: 4,
    },
    archetypeId: 'visual-synthesizer',
    spectrum: {
      handsOnVsTheoretical: 2,
      conceptualVsQuantitative: 1,
      independentVsCollaborative: 3,
      methodicalVsExploratory: 4,
    },
    strengthIds: ['visual-modeling', 'scientific-communication', 'lab-curiosity'],
    growthId: 'math-confidence',
    variantSeed: 0,
    teacherNotes: 'Fantastic Lewis structure diagrams. Benefits from step-by-step stoichiometry scaffolds.',
    followUps: [],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480200000,
  },
  {
    id: 'sample-4',
    firstName: 'Farhan',
    lastName: 'Hakim',
    period: '10B',
    pronouns: 'he/him',
    unitMastery: {
      at: 2,
      bd: 3,
      st: 2,
      th: 2,
      so: 2,
      lb: 3,
    },
    archetypeId: 'collaborative-explorer',
    spectrum: {
      handsOnVsTheoretical: 1,
      conceptualVsQuantitative: 2,
      independentVsCollaborative: 5,
      methodicalVsExploratory: 3,
    },
    strengthIds: ['active-engagement', 'receptive-feedback', 'collaborative-leadership'],
    growthId: 'consistent-review',
    variantSeed: 0,
    teacherNotes: 'Thrives during group lab trials; needs short weekly dorm review routine for quizzes.',
    followUps: [
      { id: 'fu-3', text: 'Check in next week on unit summary card', done: false },
    ],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480300000,
  },
  {
    id: 'sample-5',
    firstName: 'Zahra',
    lastName: 'Azzahra',
    period: '11A',
    pronouns: 'she/her',
    unitMastery: {
      at: 4,
      bd: 3,
      st: 3,
      th: 4,
      so: 3,
      lb: 4,
    },
    archetypeId: 'methodical-craftsperson',
    spectrum: {
      handsOnVsTheoretical: 2,
      conceptualVsQuantitative: 3,
      independentVsCollaborative: 2,
      methodicalVsExploratory: 1,
    },
    strengthIds: ['safety-precision', 'prepared-organized', 'receptive-feedback'],
    growthId: 'early-questions',
    variantSeed: 0,
    teacherNotes: 'Quietly thorough lab work. Encourage speaking up early when equilibrium shifts feel tricky.',
    followUps: [],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480400000,
  },
  {
    id: 'sample-6',
    firstName: 'Dimas',
    lastName: 'Nugroho',
    period: '11B',
    pronouns: 'he/him',
    unitMastery: {
      at: 3,
      bd: 2,
      st: 1,
      th: 3,
      so: 2,
      lb: 3,
    },
    archetypeId: 'curious-theorist',
    spectrum: {
      handsOnVsTheoretical: 4,
      conceptualVsQuantitative: 2,
      independentVsCollaborative: 4,
      methodicalVsExploratory: 5,
    },
    strengthIds: ['conceptual-connectors', 'active-engagement'],
    growthId: 'show-work-steps',
    variantSeed: 0,
    teacherNotes: 'Great conceptual intuition in thermodynamics; skips written unit conversions in stoichiometry.',
    followUps: [
      { id: 'fu-4', text: 'Model 3-line conversion layout with student', done: false },
    ],
    conferenceCompleted: false,
    isSample: true,
    updatedAt: 1733480500000,
  },
];
