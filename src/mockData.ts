import { DocumentItem, VocabTerm, FlashcardItem, QuizQuestion, DailySchedule } from './types';

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-1',
    title: 'Advanced Neural Networks & Deep Learning',
    subject: 'Artificial Intelligence',
    pages: 28,
    uploadedAt: 'May 24, 2026',
    size: '4.8 MB',
    tags: ['Machine Learning', 'AI', 'Neural Networks', 'Calculus'],
    thumbnailColor: 'from-purple-500 to-indigo-600',
    summary: 'An advanced treatise on neural network architectures, backpropagation mathematics, loss function landscapes, optimization variants (Adam, RMSprop), and the emergence of multi-head self-attention mechanisms in Transformer systems.',
    notes: [
      'Backpropagation relies heavily on the chain rule to compute gradients of the loss function with respect to weights.',
      'Saddle points are a more significant challenge in deep high-dimensional optimization than local minima.',
      'L2 Regularization (weight decay) adds a penalty proportional to the square of weight magnitudes to prevent overfitting.'
    ]
  },
  {
    id: 'doc-2',
    title: 'Cellular Respiration & Krebs Cycle Overview',
    subject: 'Biology & Biochemistry',
    pages: 14,
    uploadedAt: 'May 20, 2026',
    size: '2.3 MB',
    tags: ['Biochemistry', 'Metabolism', 'Cell Bio'],
    thumbnailColor: 'from-emerald-400 to-teal-600',
    summary: 'A detailed metabolic study detailing Glycolysis, the Link Reaction, the Citric Acid (Krebs) Cycle, and Oxidative Phosphorylation happening inside mitochondrial membranes, documenting chemical reactants, enzyme catalyses, and net ATP gains.',
    notes: [
      'Glycolysis occurs in the cytoplasm and is anaerobic, producing a net yield of 2 ATP and 2 NADH molecule.',
      'The Krebs cycle takes place in the mitochondrial matrix, requiring oxygen indirectly to recycle NAD+ and FAD.',
      'The Electron Transport Chain (ETC) leverages a proton gradient across the inner membrane to synthesize up to 34 ATP via ATP Synthase.'
    ]
  },
  {
    id: 'doc-3',
    title: 'Heuristics and Knowledge Representation in AI',
    subject: 'Computer Science',
    pages: 18,
    uploadedAt: 'May 15, 2026',
    size: '1.9 MB',
    tags: ['Algorithms', 'Logic', 'State Space'],
    thumbnailColor: 'from-blue-500 to-sky-600',
    summary: 'Covers classical search heuristics (A*, Minimax, Alpha-Beta pruning) and modern ontology-based knowledge representation formats (RDF, OWL, Semantic Web, description logics).',
    notes: [
      'A heuristic function h(n) is admissible if it never overestimates the actual cost to reach the goal state.',
      'Alpha-beta pruning reduces the number of evaluated states in a game tree by discarding branches that are verified as worse than existing choices.',
      'Ontology enables shared conceptualizations across heterogeneous software systems using logical rulesets.'
    ]
  },
  {
    id: 'doc-4',
    title: 'Introduction to Quantum Computation',
    subject: 'Physics & Engineering',
    pages: 32,
    uploadedAt: 'May 08, 2026',
    size: '6.2 MB',
    tags: ['Physics', 'Quantum', 'Information Theory'],
    thumbnailColor: 'from-pink-500 to-rose-600',
    summary: 'A foundational introduction to qubits, quantum superposition properties, entanglement, quantum logic gates (Hadamard, CNOT), and Shor\'s prime factorization algorithm.',
    notes: [
      'A qubit differs from a classical bit by existing in a linear superposition of state alpha|0> + beta|1>.',
      'The No-Cloning Theorem proves it is physically impossible to create an identical copy of an arbitrary unknown quantum state.',
      'Quantum entanglement allows correlated state measuring across arbitrary physical distances.'
    ]
  }
];

export const INITIAL_VOCABULARY: VocabTerm[] = [
  {
    id: 'v-1',
    term: 'Mitochondria',
    definition: 'Double-membrane-bound organelles responsible for generating adenosine triphosphate (ATP), the primary biochemical energy coin of cellular operations.',
    pronunciation: '/ˌmaɪ.təˈkɒn.dri.ə/',
    context: 'The outer membrane is smooth, but the inner membrane has folds called cristae that maximize space for electron transport chain protein complexes.',
    subject: 'Biology & Biochemistry',
    mastery: 4,
    lastReviewed: 'Yesterday',
    sourceDoc: 'Cellular Respiration & Krebs Cycle'
  },
  {
    id: 'v-2',
    term: 'Backpropagation',
    definition: 'An algorithmic procedure used in training artificial neural networks to calculate the gradient of a loss function with respect to all architectural weights in the model.',
    pronunciation: '/ˌbæk.prɒp.əˈɡeɪ.ʃən/',
    context: 'Gradients are calculated layer-by-layer backwards from the loss node using multi-variable chain rules, updating parameters via gradient descent.',
    subject: 'Artificial Intelligence',
    mastery: 3,
    lastReviewed: '2 days ago',
    sourceDoc: 'Advanced Neural Networks & Deep Learning'
  },
  {
    id: 'v-3',
    term: 'Heuristic',
    definition: 'A practical problem-solving technique or shortcut that is not guaranteed to find the absolute mathematically optimal solution but is sufficient for immediate, short-term goals.',
    pronunciation: '/hjuːˈrɪs.tɪk/',
    context: 'In A* search, adding an admissible heuristic keeps the pathway calculation optimal while significantly curtailing state node exploration rates.',
    subject: 'Computer Science',
    mastery: 5,
    lastReviewed: 'Today',
    sourceDoc: 'Heuristics and Knowledge Representation in AI'
  },
  {
    id: 'v-4',
    term: 'Admissible Heuristic',
    definition: 'A heuristic function that never overestimates the actual cost to reach the target goal state from any node in a state-space graph.',
    pronunciation: '/ədˈmɪs.ə.bəl hjuːˈrɪs.tɪk/',
    context: 'If a search heuristic is admissible (and consistent), the A* algorithm is guaranteed to return a shortest path solution.',
    subject: 'Computer Science',
    mastery: 2,
    lastReviewed: 'May 20, 2026',
    sourceDoc: 'Heuristics and Knowledge Representation in AI'
  },
  {
    id: 'v-5',
    term: 'Ontology',
    definition: 'A formal, explicit specification of a shared conceptualization, representing domains of knowledge using schemas, classes, attributes, relations, and strict axioms.',
    pronunciation: '/ɒnˈtɒl.ə.dʒi/',
    context: 'Enterprise systems model medical diagnostics using OWL ontology schemas to enable automatic AI relational logic inferencing.',
    subject: 'Computer Science',
    mastery: 4,
    lastReviewed: 'May 18, 2026',
    sourceDoc: 'Heuristics and Knowledge Representation in AI'
  },
  {
    id: 'v-6',
    term: 'ATP Synthase',
    definition: 'A multi-subunit rotary catalytic protein complex embedded in inner mitochondrial membranes that uses a trans-membrane proton gradient to power the synthesis of ATP.',
    pronunciation: '/ˌeɪ.tiːˈpiː ˈsɪn.θeɪs/',
    context: 'The mechanical rotation of the gamma stalk inside the catalytic alpha-3 beta-3 ring triggers conformation shifts that bind ADP and inorganic phosphate.',
    subject: 'Biology & Biochemistry',
    mastery: 3,
    lastReviewed: 'Just now',
    sourceDoc: 'Cellular Respiration & Krebs Cycle'
  },
  {
    id: 'v-7',
    term: 'Gradient Descent',
    definition: 'A first-order iterative optimization algorithm for finding the local minimum of a differentiable function by taking steps proportional to the negative of the gradient.',
    pronunciation: '/ˈɡreɪ.di.ənt dɪˈsent/',
    context: 'Stochastic gradient descent (SGD) estimates gradients using small mini-batches of data, helping escape shallow local saddles.',
    subject: 'Artificial Intelligence',
    mastery: 5,
    lastReviewed: 'Yesterday',
    sourceDoc: 'Advanced Neural Networks & Deep Learning'
  }
];

export const INITIAL_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'f-1',
    front: 'What is the net ATP yield from one glucose molecule entering Glycolysis?',
    back: 'The net yield is 2 ATP molecules (4 are produced, but 2 are consumed in the initial preparatory phase). Additionally, 2 NADH molecules are generated.',
    subject: 'Biology & Biochemistry',
    difficulty: 'easy',
    sourceDoc: 'Cellular Respiration & Krebs Cycle'
  },
  {
    id: 'f-2',
    front: 'Why is h(n) = 0 always a valid and admissible heuristic for search algorithms?',
    back: 'Because it never overestimates the actual cost to the goal (cost is always >= 0). This turns A* search back into standard Dijkstra\'s algorithm, ensuring optimality but losing search acceleration.',
    subject: 'Computer Science',
    difficulty: 'medium',
    sourceDoc: 'Heuristics and Knowledge Representation in AI'
  },
  {
    id: 'f-3',
    front: 'Explain the difference between L1 and L2 weight regularization.',
    back: 'L1 (Lasso) regularization adds a penalty proportional to absolute weight weights (|w|). This drives weights exactly to 0, producing sparse models. L2 (Ridge) regularization penalty is proportional to squared weights (w²), shrinking weight magnitudes without forcing them completely to zero.',
    subject: 'Artificial Intelligence',
    difficulty: 'hard',
    sourceDoc: 'Advanced Neural Networks & Deep Learning'
  },
  {
    id: 'f-4',
    front: 'What enzyme catalyzes the conversion of pyruvate into Acetyl-CoA?',
    back: 'The Pyruvate Dehydrogenase Complex (PDC), located inside the mitochondrial matrix, which links glycolysis outputs to the Citric Acid Cycle.',
    subject: 'Biology & Biochemistry',
    difficulty: 'medium',
    sourceDoc: 'Cellular Respiration & Krebs Cycle'
  },
  {
    id: 'f-5',
    front: 'What are the three core layers of standard Feedforward Neural Networks?',
    back: '1. Input Layer (receives raw features)\n2. Hidden Layers (performs non-linear feature maps using activation functions)\n3. Output Layer (produces regression estimates or class log probabilities)',
    subject: 'Artificial Intelligence',
    difficulty: 'easy',
    sourceDoc: 'Advanced Neural Networks & Deep Learning'
  }
];

export const MOCK_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    question: 'Which organelle is primarily responsible for performing Oxidative Phosphorylation to synthesize bulk ATP?',
    options: [
      'Golgipara Apparatus',
      'Lysosomal Vesicle',
      'Mitochondria inner membrane',
      'Endoplasmic Reticulum'
    ],
    correctIndex: 2,
    rationale: 'Mitochondria are the absolute "powerhouses" of somatic cells, housing the Electron Transport Chain and ATP Synthase protein complexes along their highly folded inner membranes or cristae.',
    hint: 'Think of the highly folded cristae and its biological tagline as the metabolic powerhouse of cells.'
  },
  {
    id: 'q-2',
    question: 'Strictly regarding state-space searches, what is the defining mathematical constraint for a heuristic h(n) to be classified as admissible?',
    options: [
      'h(n) must equal the exact optimal cost c*(n, goal) for all valid state branches.',
      'h(n) <= h*(n) for all nodes n, where h*(n) represents the true optimal cost to reach the goal.',
      'h(n) >= cost(n, local_parent) + h(parent) for any child state progression.',
      'h(n) must be strictly monotonic and scale logarithmically with respect to branching depth.'
    ],
    correctIndex: 1,
    rationale: 'Adequacy and admissibility dictate that a heuristic function h(n) remains optimistic; it must never overestimate the actual remaining travel cost h*(n) to complete state-space searches.',
    hint: 'An admissible heuristic remains optimistic and never overshoots the true mathematical cost to finish.'
  },
  {
    id: 'q-3',
    question: 'In deep feedforward architectures, what critical engineering issue does the rectified linear unit (ReLU) activation function primarily mitigate compared to the Sigmoid function?',
    options: [
      'Explicit catastrophic forgetting of older weights',
      'Overfitting on tiny sparse input databases',
      'Vanishing gradients in deep layers during derivative backpropagation',
      'Floating-point model quantization inaccuracies'
    ],
    correctIndex: 2,
    rationale: 'Sigmoid saturates on large raw activations, shrinking derivatives of active channels to near zero. ReLU provides a constant gradient of 1 for any positive stimulus, helping propagate errors far into deep network hierarchies.',
    hint: 'Saturation at extreme inputs is a fatal weakness of Sigsigmoid. ReLU has a constant derivative of 1 for x > 0.'
  },
  {
    id: 'q-4',
    question: 'How many net NADH molecules are directly generated inside the cell cytoplasm during Glycolysis of a single glucose unit?',
    options: [
      '2 NADH',
      '6 NADH',
      '4 NADH',
      '10 NADH'
    ],
    correctIndex: 0,
    rationale: 'A single glucose molecule is cleaved into two glyceraldehyde 3-phosphate (G3P) molecules, each oxidized to generate 1 cytoplasmic NADH (yielding 2 net NADH), as well as 2 Net ATP.',
    hint: 'This cytoplasmic metabolic pathway splits glucose into two G3P, each yielding one carrier NADH.'
  },
  {
    id: 'q-5',
    question: 'Which of the following techniques is specifically designed to enforce architectural parameter sparsity during deep learning weight optimization?',
    options: [
      'L2 Decent / Weight Decay',
      'Batch Normalization layers',
      'L1 Regularization (absolute values penalty)',
      'Gradient clipping'
    ],
    correctIndex: 2,
    rationale: 'L1 optimization penalizes the absolute magnitude of the weights. Since its derivative has a constant step magnitude (|w|\' = sign(w)), it actively drives unimportant parameters entirely to zero, facilitating sparsity.',
    hint: 'Sparsity requires driving weights to exactly 0, which is the key feature of absolute deviation penalties (L1 Lasso).'
  }
];

export const INITIAL_CALENDAR: DailySchedule[] = [
  {
    dayName: 'Mon',
    dateStr: 'May 23',
    focusTopic: 'Cell Biology Foundation',
    tasks: [
      { id: 't-1', title: 'Watch Intro to Cellular Respiration video lecture', durationMinutes: 20, completed: true, timeSlot: '09:00 AM', category: 'video' },
      { id: 't-2', title: 'Review Mitochondria and Glycolysis vocabulary lists', durationMinutes: 15, completed: true, timeSlot: '11:30 AM', category: 'review' }
    ]
  },
  {
    dayName: 'Tue',
    dateStr: 'May 24',
    focusTopic: 'Mathematical Neural Networks',
    tasks: [
      { id: 't-3', title: 'Analyse Deep Learning Chapter 4 PDF notes', durationMinutes: 45, completed: true, timeSlot: '02:00 PM', category: 'reading' },
      { id: 't-4', title: 'Solve intermediate Backpropagation self-quiz', durationMinutes: 15, completed: true, timeSlot: '04:15 PM', category: 'quiz' },
      { id: 't-5', title: 'Export and revise AI optimization flashcards', durationMinutes: 20, completed: false, timeSlot: '08:30 PM', category: 'review' }
    ]
  },
  {
    dayName: 'Wed',
    dateStr: 'May 25', // Today!
    focusTopic: 'State Space Algorithms',
    tasks: [
      { id: 't-6', title: 'Study admissible search heuristics textbook pages', durationMinutes: 30, completed: false, timeSlot: '10:00 AM', category: 'reading' },
      { id: 't-7', title: 'Take comprehensive AI & Biology weekly quiz session', durationMinutes: 25, completed: false, timeSlot: '01:30 PM', category: 'quiz' },
      { id: 't-8', title: 'Analyse cellular metabolic pathway diagram loops', durationMinutes: 15, completed: false, timeSlot: '03:45 PM', category: 'video' }
    ]
  },
  {
    dayName: 'Thu',
    dateStr: 'May 26',
    focusTopic: 'Advanced Quantum Intro',
    tasks: [
      { id: 't-9', title: 'Read introductory mechanics on Qubits & Superposition', durationMinutes: 40, completed: false, timeSlot: '11:00 AM', category: 'reading' },
      { id: 't-10', title: 'Complete quantum logic gates matching questions', durationMinutes: 20, completed: false, timeSlot: '02:30 PM', category: 'quiz' }
    ]
  },
  {
    dayName: 'Fri',
    dateStr: 'May 27',
    focusTopic: 'FInal Weekly Project Review',
    tasks: [
      { id: 't-11', title: 'Consolidate entire week\'s core vocabulary mastery levels', durationMinutes: 30, completed: false, timeSlot: '10:30 AM', category: 'review' },
      { id: 't-12', title: 'Generate ultimate summary report in analytics dashboard', durationMinutes: 15, completed: false, timeSlot: '04:00 PM', category: 'reading' }
    ]
  }
];

// Helper images matching mock topics
export const MOCK_IMAGES = {
  universityLibrary: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop',
  cellularBiologyLecture: 'https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?q=80&w=600&auto=format&fit=crop', // Bio lab Beakers visual
  neuralNetworkDiagram: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?q=80&w=600&auto=format&fit=crop', // Math/Cyber abstraction
  userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop', // Alex's avatar
};
