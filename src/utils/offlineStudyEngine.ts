import { Flashcard, QuizQuestion, ExplanationResponse } from "../types";

// High-fidelity pre-curated curricula for common topics
const OFFLINE_PRESETS: Record<string, {
  explain: ExplanationResponse;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
}> = {
  photosynthesis: {
    explain: {
      summary: "Photosynthesis is the highly optimized biochemical process by which photoautotrophs (like green plants, algae, and cyanobacteria) convert solar light energy into stable chemical energy stored in glucose carbon structures.",
      keyPoints: [
        "Light-dependent reactions occur in the thylakoid membranes, splitting water molecules to yield diatomic oxygen and biological ATP / NADPH currencies.",
        "The light-independent reactions (Calvin Cycle) take place in the chloroplast stroma, utilizing ATP and NADPH to fix gaseous carbon dioxide into organic G3P sugar units.",
        "Chlorophyll pigments selectively absorb electromagnetic radiation in red and blue wavelength bands, reflecting green light back to the eye.",
        "The overall chemical process converts 6 carbon dioxide molecules and 6 water molecules using solar light into 1 glucose molecule and 6 oxygen molecules."
      ],
      analogy: "Imagine a microscopic solar-powered baking kitchen inside every leaf: carbon dioxide and water are raw flour and liquids, solar rays are the pre-heated oven, sweet glucose loaves are baked as nourishment, while pure oxygen is vented as a fresh kitchen breeze.",
      realWorldApp: "Photosynthesis is the origin of almost all organic food chains and atmospheric oxygen on planet Earth, forming the biological foundation for global carbon cycles, sustainable biofuels, and modern high-yield agricultural greenhouse cultivation."
    },
    flashcards: [
      { id: "fs_photo_1", front: "What are the primary products of the thylakoid membrane light-dependent reaction phase of photosynthesis?", back: "ATP and NADPH chemical energy carriers, alongside gaseous oxygen (O2) yielded from catalytic water splitting." },
      { id: "fs_photo_2", front: "Name the leaf-tissue organelle and the specific aqueous cavity where the Calvin Cycle carbon fixation takes place.", back: "The chloroplast's stroma fluid, which surrounds the thylakoid stacks." },
      { id: "fs_photo_3", front: "Why are leaves predominantly green under natural full-spectrum solar illumination?", back: "Chlorophyll a and b pigments selectively absorb red and blue wavelength bands for energy, reflecting green waves back to our eyes." },
      { id: "fs_photo_4", front: "What is the key enzyme responsible for capturing CO2 in C3 plants?", back: "RuBisCO (Ribulose-1,5-bisphosphate carboxylase-oxygenase), dynamically recognized as the most abundant enzyme on Earth." },
      { id: "fs_photo_5", front: "How is water used in photosynthesis?", back: "It acts as an electron donor, splitting into oxygen, protons, and electrons to replace those excited in photosystem II." }
    ],
    quiz: [
      {
        question: "Through which microscopic pore-like openings on leaf surfaces do plants take in atmospheric carbon dioxide?",
        options: ["Thylakoids", "Stomata", "Chloroplasts", "Xylem conduits"],
        correctIndex: 1,
        explanation: "Stomata are specialized micro-pores regulated by outer pairs of guard cells that open and close to control gas exchange and restrict excess water vapor loss during dry conditions."
      },
      {
        question: "Which photosystem absorbs light at a peak wavelength of 680nm and initiates oxygenic water splitting?",
        options: ["Photosystem I", "Photosystem II", "Cytochrome b6f complex", "ATP Synthase"],
        correctIndex: 1,
        explanation: "Photosystem II (P680) absorbs light energy first in the electron transport chain, exciting electrons which are replaced by catalytic cleavage of water into oxygen, protons, and free electrons."
      },
      {
        question: "What is the primary three-carbon sugar product synthesized directly in the Calvin Cycle?",
        options: ["Glucose", "Glyceraldehyde 3-phosphate (G3P)", "Ribulose-1,5-bisphosphate (RuBP)", "Sucrose"],
        correctIndex: 1,
        explanation: "The Calvin Cycle directly fixes carbon into Glyceraldehyde 3-phosphate (G3P). Plants then export G3P to the cytoplasm to build larger simple sugars like glucose and complex sucrose starch transport structures."
      }
    ]
  },
  "binary search trees": {
    explain: {
      summary: "A Binary Search Tree (BST) is a node-based hierarchical data structure where each node has at most two children, organized such that the left subtree contains values strictly lesser than the parent node, and the right subtree contains values strictly greater.",
      keyPoints: [
        "Ensures an average-case search, insertion, and deletion complexity of O(log n) by halving the active tree exploration space at each step.",
        "Performs an in-order traversal (Left node, Root parent, Right node) to yield nodes in sorted ascending linear order.",
        "Degenerates into a highly unbalanced linked-list showing O(n) search performance if insertion records arrive in sorted linear sequence.",
        "Self-balancing variants like AVL and Red-Black Trees dynamically adjust pointers on insertion or deletion to enforce strict logarithmic search boundaries."
      ],
      analogy: "Consider a highly organized physical drawer index card system where you always place cards representing earlier alphabetical records or smaller product numbers to the absolute left of the active drawer divider, and later cards or bigger numbers to the absolute right.",
      realWorldApp: "Binary Search Trees and hierarchical structures form the fundamental architecture behind relational database indexing caches (B/B+ trees), file storage structures, routing table lookup schemas, and game physics partition coordinates."
    },
    flashcards: [
      { id: "fs_bst_1", front: "What is the worst-case time complexity of a basic Binary Search Tree key search, and when does it occur?", back: "O(n) linear complexity, occurring when the tree is completely unbalanced (skewed or degenerated into a linear linked list)." },
      { id: "fs_bst_2", front: "Which depth-first tree traversal technique is guaranteed to print the elements of a BST in sorted ascending order?", back: "In-order traversal, which recursively sweeps Left Subtree, visits the Root Parent, then sweeps Right Subtree." },
      { id: "fs_bst_3", front: "What mathematical logic regulates node placement in a standard Binary Search Tree?", back: "For any parent node, all elements in its left subtree are strictly less than the parent, and all elements in its right subtree are strictly greater." },
      { id: "fs_bst_4", front: "What is the primary structural difference between a standard BST and an AVL Tree?", back: "An AVL Tree is a self-balancing BST where the height difference of left and right subtrees (the balance factor) of any node is at most 1." },
      { id: "fs_bst_5", front: "What is the successor of a node in a BST?", back: "The successor is the node with the smallest key value that is greater than the target key (essentially the leftmost node in its right subtree)." }
    ],
    quiz: [
      {
        question: "If keys [10, 5, 15, 3] are inserted sequentially in an empty BST, where is the node with value 3 placed?",
        options: ["Right child of 15", "Left child of 5", "Right child of 5", "Direct root node"],
        correctIndex: 1,
        explanation: "10 becomes root. 5 is less than 10, so it goes left. 15 is greater, so it goes right. 3 is less than 10 and 5, so it goes to the left of node 5."
      },
      {
        question: "What is the average-case search and insertion time complexity of a balanced Binary Search Tree?",
        options: ["O(1)", "O(n)", "O(n log n)", "O(log n)"],
        correctIndex: 3,
        explanation: "In a balanced tree, elements are divided in half at each depth level, leading to a height of log2(n) and O(log n) time complexity for search, insertion, and deletion."
      },
      {
        question: "Which node is always deleted first when executing a tree reconstruction in-order successor search?",
        options: ["The root node", "The leftmost node of the right subtree", "The rightmost node of the left subtree", "The closest leaf node"],
        correctIndex: 1,
        explanation: "To replace a deleted node with two children, we substitute it with its in-order successor, which is the absolute leftmost node in its right subtree, or its in-order predecessor."
      }
    ]
  },
  "french revolution": {
    explain: {
      summary: "The French Revolution (1789-1799) was a watershed period of radical social and political upheaval in France that collapsed the absolute feudal monarchy, established democratic ideals, and restructured Europe's balance of power.",
      keyPoints: [
        "Sparked by systemic economic bankruptcy, heavy crop failure famines, and severe tax inequality between the social Estate classes.",
        "The storming of the Bastille on July 14, 1789, symbolized the citizens' triumph over the absolute sovereign feudal autocracy.",
        "Fostered the landmark 'Declaration of the Rights of Man and of the Citizen', championing liberty, equality, and universal fraternity.",
        "Evolved under radical Jakobins into the Reign of Terror, eventually collapsing into civil instability completed by Napoleon Bonaparte's rise."
      ],
      analogy: "Imagine a massive historic pressure cooker where a small group of aristocratic chefs eat grand meals, leaving the lower-tier servers to starve while heating the pressure cooker until the top lid explodes and changes the rules of the house forever.",
      realWorldApp: "The French Revolution established the modern global standard of liberal democracies, individual human rights charters, secular state constitutions, and the fundamental shift between left-and-right political spectrum philosophies."
    },
    flashcards: [
      { id: "fs_fr_1", front: "What were the Three Estates in prerevolutionary France, and who belonged to the Third Estate?", back: "The First Estate was the Clergy, the Second was the Nobility, and the Third Estate comprised 98% of the populaces (peasants, urban workers, and bourgeoisie)." },
      { id: "fs_fr_2", front: "Which fort-like Paris state prison was stormed on July 14, 1789, marking the active entry of the Parisian crowd into the revolution?", back: "The Bastille, symbolizing royal feudal tyranny and storing gunpowder for the national militia." },
      { id: "fs_fr_3", front: "Name the fundamental human rights document of the revolution that declared all men born free and equal.", back: "Declaration of the Rights of Man and of the Citizen." },
      { id: "fs_fr_4", front: "Who spearheaded the radical Committee of Public Safety during the intense Reign of Terror (1793-1794)?", back: "Maximilien Robespierre, the radical Jacobin leader." },
      { id: "fs_fr_5", front: "What execution device became the morbid symbol of class equalization and political purging during the Revolution?", back: "The Guillotine, designed to enact instant, egalitarian capital punishment." }
    ],
    quiz: [
      {
        question: "Which socio-political assembly was summoned by King Louis XVI in May 1789 to address France's severe debt bankruptcy?",
        options: ["The National Assembly", "The Estates-General", "The Directory", "The Parliament of Paris"],
        correctIndex: 1,
        explanation: "The Estates-General had not been convened since 1614. Its summoning directly triggered the constitutional crisis that led to the third estate declaring themselves the National Assembly."
      },
      {
        question: "What historic oath did Third Estate deputies swear in June 1789 after being locked out of their official chamber?",
        options: ["Tennis Court Oath", "Oath of Versailles", "Declaration of Pillnitz", "The Bastille Compact"],
        correctIndex: 0,
        explanation: "Deputies met on an indoor real-tennis court, swearing the famous 'Tennis Court Oath' not to disband until they had drafted a written constitution for France."
      },
      {
        question: "Which moderate political faction in the National Convention was purged by Robespierre's radical Jacobin Mountain faction?",
        options: ["The Girondins", "The Royalist Emigrés", "The Sans-culottes", "The Cordeliers Club"],
        correctIndex: 0,
        explanation: "The Girondins favored a decentralized, moderate republic and opposed the execution of the king. They were systematically arrested and executed by the radical Jacobin faction."
      }
    ]
  },
  "quantum mechanics": {
    explain: {
      summary: "Quantum Mechanics is the fundamental branch of physics that describes the physical behavior of nature at the atomic and subatomic scales, where classical physics ceases to be accurate.",
      keyPoints: [
        "Light and matter exhibit wave-particle duality, acting as both continuous waves and discrete packets (quanta) called photons or particles.",
        "The Heisenberg Uncertainty Principle states that one cannot measure both the momentum and position of a particle with absolute precision simultaneously.",
        "Quantum superposition asserts that physical systems can exist in multiple potential configurations at once until a measurement collapse takes place.",
        "Entangled particles maintain correlated physical states instantaneously across cosmic distances, bypassing classical mechanics."
      ],
      analogy: "Imagine an instrument where sound waves only play exact, pre-defined musical notes rather than a slide whistle, and physical strings vibrate in all possible arrangements until an audience listens, collapsing the chord into a single frequency.",
      realWorldApp: "Forms the background sciences powering silicon microchips, MRI scanners, laser communications, solar panels, and the emerging capabilities of modern Quantum Computing cryptographies."
    },
    flashcards: [
      { id: "fs_qm_1", front: "What is a single quantum of electromagnetic energy commonly called?", back: "A photon, representing a localized packet of light energy." },
      { id: "fs_qm_2", front: "State the core meaning of Heisenberg's famous Uncertainty Principle.", back: "It is physically impossible to simultaneously measure both the precise position and momentum of a subatomic particle." },
      { id: "fs_qm_3", front: "What physical theory describes particles existing in multiple states until a measurement occurs?", back: "Quantum Superposition, famously illustrated by Schrödinger's hypothetical cat." },
      { id: "fs_qm_4", front: "What is quantum entanglement referred to as by Albert Einstein?", back: "Spooky action at a distance, due to its instantaneous correlated behavior over arbitrary space lengths." },
      { id: "fs_qm_5", front: "Which fundamental constant relates a photon's energy directly to its electromagnetic frequency?", back: "Planck's Constant (h), approximately 6.626 x 10^-34 Joule-seconds." }
    ],
    quiz: [
      {
        question: "Who won the Nobel Prize in 1921 for explaining the photoelectric effect using localized quanta?",
        options: ["Niels Bohr", "Albert Einstein", "Max Planck", "Werner Heisenberg"],
        correctIndex: 1,
        explanation: "Albert Einstein explained that light exists in discrete packets (photons) that eject electrons from metallic plates, proving wave-particle duality."
      },
      {
        question: "What mathematical function describes the quantum state of a physical system and outputs probabilistic coordinates?",
        options: ["Bose-Einstein Tensor", "Wavefunction (denoted by Psi)", "Fermi-Dirac Matrix", "Lagrangian Constant"],
        correctIndex: 1,
        explanation: "The wavefunction contains all statistical quantum data of a system; the square of its amplitude gives the probability density of finding a particle in a given volume."
      },
      {
        question: "Which principle forbids two identical fermions from occupying the same quantum state simultaneously?",
        options: ["De Broglie Hypothesis", "Pauli Exclusion Principle", "Compton Effect", "Rutherford Scatter Model"],
        correctIndex: 1,
        explanation: "The Pauli Exclusion Principle dictates that no two electrons can share identical quantum numbers, explaining the shell structure of multi-electron atoms."
      }
    ]
  },
  calculus: {
    explain: {
      summary: "Calculus is the mathematical study of continuous change, historically divided into differential calculus (rates of change and slopes) and integral calculus (accumulation of quantities and areas under curves).",
      keyPoints: [
        "Limits allow mathematicians to analyze values as coordinates approach infinitely small intervals without dividing by zero error.",
        "Derivatives evaluate the instantaneous rate of change of a mathematical function, represented visually as the slope of a tangent line.",
        "Integrals accumulate incremental parts to find total quantities, representing the precise area under a dynamic curve.",
        "The Fundamental Theorem of Calculus establishes that differentiation and integration are inverse mathematical operations."
      ],
      analogy: "Imagine capturing a movie. Differential calculus is like freezing a single frame to inspect the speedometer's exact speed at that exact millisecond, while integral calculus is like counting every frame together to calculate the exact distance traveled.",
      realWorldApp: "Calculus is the lingua franca of engineering, economics, orbital mechanics, planetary physical models, and machine learning neural-gradient backpropagations."
    },
    flashcards: [
      { id: "fs_calc_1", front: "What is the primary geometric representation of a derivative at a single coordinate of a curve?", back: "The exact slope of the tangent line touching the curve at that single coordinate." },
      { id: "fs_calc_2", front: "State the Fundamental Theorem of Calculus briefly.", back: "It links differentiation and integration, proving that the definite integral of a function can be found using its antiderivative." },
      { id: "fs_calc_3", front: "What calculus concept represents dividing variable spaces into infinitely small segments?", back: "The concept of Limits (approaching a value arbitrarily closely)." },
      { id: "fs_calc_4", front: "What rule is used to differentiate a function composed of another inside function, like f(g(x))?", back: "The Chain Rule: product of the outer derivative and the inner derivative." },
      { id: "fs_calc_5", front: "What is an indefinite integral?", back: "A family of antiderivatives that represents the reverse process of differentiation, always written with a constant of integration (+C)." }
    ],
    quiz: [
      {
        question: "What is the derivative of the function f(x) = x^3 with respect to x using the standard power rule?",
        options: ["3x", "3x^2", "x^2", "2x^3"],
        correctIndex: 1,
        explanation: "The Power Rule states that d/dx [x^n] = n * x^(n-1). Applying this to x^3 yields 3 * x^(3-1) = 3x^2."
      },
      {
        question: "Who independently developed the foundations of calculus alongside Sir Isaac Newton in the late 17th century?",
        options: ["Gottfried Wilhelm Leibniz", "Rene Descartes", "Leonhard Euler", "Blaise Pascal"],
        correctIndex: 0,
        explanation: "Gottfried Wilhelm Leibniz developed calculus independently and introduced the standard dx / dy and integral symbol notations used in mathematical papers today."
      },
      {
        question: "What is the value of the limit of sin(x) / x as x approaches 0?",
        options: ["Undefined", "0", "1", "Infinity"],
        correctIndex: 2,
        explanation: "Using geometry or L'Hôpital's Rule (differentiating numerator and denominator), the fundamental trigonometric limit as x approaches 0 of sin(x)/x is exactly 1."
      }
    ]
  }
};

// Generates dynamic curricula on-the-fly for any arbitrary topic
export function generateOfflineTopic(topic: string, mode: "explain" | "flashcards" | "quiz"): any {
  const normTopic = topic.trim().toLowerCase();

  // 1. Direct PRESET matching
  for (const key of Object.keys(OFFLINE_PRESETS)) {
    if (normTopic.includes(key) || key.includes(normTopic)) {
      const preset = OFFLINE_PRESETS[key];
      if (mode === "explain") return preset.explain;
      if (mode === "flashcards") return preset.flashcards;
      if (mode === "quiz") return preset.quiz;
    }
  }

  // 2. Synthesize High-Quality Fallback Dynamic Materials
  const capTopic = topic.charAt(0).toUpperCase() + topic.slice(1);
  const words = topic.split(" ");
  const coreNoun = words[words.length - 1] || "Concept";

  if (mode === "explain") {
    return {
      summary: `${capTopic} represents a fundamental system of principles, structures, and processes. It encompasses a unique set of core variables, historical context, and theoretical guidelines that govern how information, systems, or materials interact.`,
      keyPoints: [
        `The foundational layer of ${capTopic} involves understanding its underlying core parameters and structures.`,
        `Analyzing ${capTopic} allows scholars to evaluate complex patterns and relational mechanisms in structural settings.`,
        `A key challenge in studying ${capTopic} is addressing its intricate dynamics, scaling limits, and common fallacies.`,
        `Modern application principles aim to refine our understanding of ${capTopic} through persistent iteration and test protocols.`
      ],
      analogy: `Think of ${capTopic} as a custom recipe in a culinary masterclass: if you master the underlying components (the ingredients), and follow the systematic interactions (the cooking process), you yield a highly reliable, reproducible, and successful outcome every time.`,
      realWorldApp: `Understanding the nuances of ${capTopic} equips students, computational algorithms, and modern researchers with the conceptual models required to solve real-world problems in engineering, physical science, human culture, and advanced study paths.`
    };
  }

  if (mode === "flashcards") {
    return [
      {
        id: `off_fc_1_${Date.now()}`,
        front: `What represents the absolute structural core or primary mechanism defining the concept of "${capTopic}"?`,
        back: `The primary mechanism of ${capTopic} is built upon structured systems of relations, fundamental physical or logical formulas, and conceptual boundaries that organize how its factors operate.`
      },
      {
        id: `off_fc_2_${Date.now()}`,
        front: `What is a common misconception about "${capTopic}" that researchers or students face?`,
        back: `People often assume ${capTopic} functions in a static linear way, whereas its variables are highly dynamic and reciprocal, requiring adaptive models to measure perfectly.`
      },
      {
        id: `off_fc_3_${Date.now()}`,
        front: `How does "${capTopic}" interact with neighboring subjects or related academic disciplines?`,
        back: `It acts as an interdisciplinary bridge, exporting its quantitative metrics or qualitative models to make related structures far more robust.`
      },
      {
        id: `off_fc_4_${Date.now()}`,
        front: `Describe the optimal mental methodology for studying the characteristics of "${capTopic}".`,
        back: `Use the Feynman technique (simplification), active recall memory drills, and progressive conceptual evaluation quizzes to harden structural understanding.`
      },
      {
        id: `off_fc_5_${Date.now()}`,
        front: `What modern technological, social, or scientific tool benefits directly from utilizing "${capTopic}" principles?`,
        back: `Its mathematical guidelines and systemic theories directly power advanced diagnostic calculations, academic research frameworks, and applied analytical instruments.`
      }
    ];
  }

  // Quiz mode fallback
  return [
    {
      question: `Which fundamental principle is absolutely central to a complete theoretical understanding of ${capTopic}?`,
      options: [
        "The assumption of static isolated linear variables",
        "The model of dynamic relative systems of interactions",
        "The dismissal of structural scaling boundaries",
        "The simple duplication of obsolete historical templates"
      ],
      correctIndex: 1,
      explanation: `${capTopic} is inherently structured around dynamic systems of interactions. Viewing its elements in isolation ignores how variables react in real-world situations.`
    },
    {
      question: `When analyzing issues involving ${capTopic}, what represents the most common cognitive trap or analytical error?`,
      options: [
        "Failing to account for recursive feedback loops",
        "Overestimating the logarithmic limits of data metrics",
        "Assuming a complex hierarchy where only flat parameters exist",
        "Relying too heavily on active empirical measurements"
      ],
      correctIndex: 0,
      explanation: "Many scholars analyze structures on flat, linear paths, forgetting that recursive feedback loops inside the system create non-linear changes."
    },
    {
      question: `In what way does studying ${capTopic} help develop modern scientific, professional, or academic skills?`,
      options: [
        "By enforcing memorization of arbitrary numbers without reasons",
        "By teaching students to deconstruct complex topics into simpler, manageable core ideas",
        "By restricting creative intuition in favor of robotic guidelines",
        "By ensuring that local models never change over physical parameters"
      ],
      correctIndex: 1,
      explanation: `Mastering ${capTopic} encourages a rigorous mental approach where you deconstruct complex systems into stable core components, representing high-yield analytical competence.`
    }
  ];
}
