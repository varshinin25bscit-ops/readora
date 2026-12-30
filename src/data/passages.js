export const PASSAGES = [
  {
    id: 'deep-sea-bioluminescence',
    title: 'The Living Light of the Abyss',
    category: 'Science',
    topic: 'Marine Biology',
    level: 'Intermediate',
    readTime: '4 min read',
    accent: '#0ea5e9',
    summary:
      'Explore how deep-sea organisms manufacture their own light in total darkness—and why bioluminescence is one of evolution’s most versatile survival tools.',
    learningObjectives: [
      'Explain the chemical reaction behind marine bioluminescence.',
      'Compare hunting, camouflage, and defense strategies using light.'
    ],
    keyTakeaways: [
      'Bioluminescence converts nearly 100% of its energy into cool blue or green light.',
      'Deep-sea species use light as a lure, counter-illumination camouflage, or a predator-attracting alarm.'
    ],
    paragraphs: [
      'Below two hundred meters, sunlight fades into a perpetual twilight, and by one thousand meters, the ocean becomes a realm of absolute darkness. Yet this abyssal world is far from lifeless. Roughly three-quarters of all marine creatures living in the open water column produce their own light through a chemical reaction known as bioluminescence.',
      'Unlike incandescent bulbs, which waste most of their energy as heat, bioluminescence is remarkably efficient. Inside specialized cells called photocytes, an enzyme called luciferase catalyzes the oxidation of a light-emitting compound known as luciferin. Nearly one hundred percent of the energy released emerges as cool, visible light—most often in shades of blue or green, which travel farthest through seawater.',
      'Marine organisms deploy this living light for surprisingly diverse purposes. Some, like the anglerfish, dangle a glowing lure to attract unsuspecting prey. Others, such as the bobtail squid, use a technique called counter-illumination: they emit a soft downward glow that matches the faint sunlight above, erasing their silhouette from predators looking upward.',
      'Still other species use light as a burglar alarm. When threatened, certain deep-sea jellyfish release a burst of sparkling flashes designed not to frighten the attacker directly, but to attract larger predators that might eat the attacker instead. In the pitch-black ocean, light is simultaneously a language, a weapon, and a shield.'
    ],
    vocabulary: [
      {
        word: 'perpetual',
        pos: 'adjective',
        pronunciation: '/pərˈpetʃ.u.əl/',
        definition: 'Never ending or changing; occurring repeatedly without interruption.',
        synonyms: ['continuous', 'eternal', 'ceaseless'],
        antonyms: ['temporary', 'fleeting'],
        example: 'Below two hundred meters, sunlight fades into a perpetual twilight.'
      },
      {
        word: 'catalyzes',
        pos: 'verb',
        pronunciation: '/ˈkæt.əl.aɪz.ɪz/',
        definition: 'Causes or accelerates a chemical reaction without being consumed by it.',
        synonyms: ['accelerates', 'triggers', 'sparks'],
        antonyms: ['inhibits', 'halts'],
        example: 'An enzyme called luciferase catalyzes the oxidation of luciferin.'
      },
      {
        word: 'silhouette',
        pos: 'noun',
        pronunciation: '/ˌsɪl.uˈet/',
        definition: 'The dark shape and outline of someone or something visible against a lighter background.',
        synonyms: ['outline', 'contour', 'shadow'],
        antonyms: ['highlight', 'illumination'],
        example: 'They emit a soft downward glow, erasing their silhouette from predators.'
      },
      {
        word: 'versatile',
        pos: 'adjective',
        pronunciation: '/ˈvɜːr.sə.təl/',
        definition: 'Able to adapt or be adapted to many different functions or activities.',
        synonyms: ['adaptable', 'flexible', 'multipurpose'],
        antonyms: ['rigid', 'inflexible'],
        example: 'Bioluminescence is one of evolution’s most versatile survival tools.'
      }
    ],
    concepts: [
      {
        title: 'Cold Light Efficiency',
        explanation: 'Bioluminescence converts chemical energy directly into light with minimal heat loss, unlike incandescent bulbs.',
        realWorldExample: 'Fireflies and deep-sea anglerfish both use luciferin-luciferase reactions to glow without overheating.'
      },
      {
        title: 'Counter-Illumination',
        explanation: 'Emitting downward light that matches ambient light from above hides an animal’s silhouette from predators below.',
        realWorldExample: 'The Hawaiian bobtail squid hosts glowing bacteria in a light organ to camouflage itself at night.'
      }
    ],
    trueFalse: [
      {
        statement: 'Roughly three-quarters of open-water marine creatures produce their own light.',
        answer: true,
        explanation: 'The passage states that roughly three-quarters of marine creatures in the open water column are bioluminescent.'
      },
      {
        statement: 'Bioluminescence wastes most of its energy as heat, just like incandescent bulbs.',
        answer: false,
        explanation: 'Unlike incandescent bulbs, bioluminescence converts nearly 100% of its energy into cool visible light.'
      }
    ],
    fillBlanks: [
      {
        sentence: 'An enzyme called luciferase _____ the oxidation of luciferin.',
        answer: 'catalyzes',
        hint: 'Verb meaning "causes or accelerates a chemical reaction".'
      },
      {
        sentence: 'Counter-illumination erases the squid’s _____ from predators looking upward.',
        answer: 'silhouette',
        hint: 'Noun meaning "dark shape or outline".'
      }
    ],
    questions: [
      {
        question: 'Why is bioluminescent light most often blue or green in marine organisms?',
        options: [
          'Blue and green wavelengths travel farthest through seawater.',
          'Luciferin can only produce blue and green pigments.',
          'Predators are unable to see red or yellow light.',
          'Blue light generates more heat than other colors.'
        ],
        correctIndex: 0,
        explanation:
          'The passage notes that blue and green light travel farthest through seawater, making them ideal for communication and hunting in the deep ocean.'
      },
      {
        question: 'How does "counter-illumination" help the bobtail squid survive?',
        options: [
          'It blinds approaching predators with a sudden bright flash.',
          'It lures smaller fish directly into the squid’s tentacles.',
          'It matches faint sunlight from above to hide the squid’s silhouette.',
          'It warms the surrounding water to deter cold-water predators.'
        ],
        correctIndex: 2,
        explanation:
          'Counter-illumination emits a downward glow that matches the faint sunlight above, erasing the squid’s silhouette from predators looking up.'
      },
      {
        question: 'What is the "burglar alarm" strategy used by certain deep-sea jellyfish?',
        options: [
          'Releasing ink to block the predator’s vision.',
          'Flashing light to attract larger predators that may eat the attacker.',
          'Turning completely transparent when touched.',
          'Emitting ultrasonic clicks to warn nearby jellyfish.'
        ],
        correctIndex: 1,
        explanation:
          'The jellyfish release sparkling flashes to attract larger predators that might eat their attacker.'
      }
    ]
  },
  {
    id: 'architecture-of-memory',
    title: 'The Architecture of Memory',
    category: 'Psychology',
    topic: 'Cognitive Neuroscience',
    level: 'Advanced',
    readTime: '5 min read',
    accent: '#8b5cf6',
    summary:
      'Why human memory works less like a video camera and more like a reconstructive storyteller—and how active recall strengthens neural pathways.',
    learningObjectives: [
      'Contrast reconstructive memory with passive playback metaphors.',
      'Apply active recall and spaced repetition to improve retention.'
    ],
    keyTakeaways: [
      'Recalling a memory actively reconstructs scattered brain fragments.',
      'Spaced repetition strengthens synapses far more effectively than passive rereading.'
    ],
    paragraphs: [
      'For centuries, people imagined memory as a kind of mental library or wax tablet where experiences are recorded intact and retrieved unchanged. Modern neuroscience has overturned that metaphor. Remembering is not a passive act of playback; it is an active, creative process of reconstruction.',
      'When you experience an event, different aspects—sights, sounds, emotions, and spatial context—are processed in distinct regions of the brain. Later, when you recall that event, the hippocampus coordinates these scattered fragments, weaving them back together into a coherent narrative. Because the brain fills in missing details using expectations and prior knowledge, memories subtly evolve each time they are retrieved.',
      'This reconstructive nature also explains why passive rereading is a surprisingly weak study strategy. When you simply read a passage twice, your brain recognizes the words and mistakes familiarity for mastery. By contrast, active recall—forcing yourself to retrieve an idea from scratch—signals to the brain that the information is worth reinforcing.',
      'Spaced repetition amplifies this effect. Reviewing a concept just as it begins to fade forces the neural network to work harder to reconstruct the memory, which strengthens synaptic connections far more effectively than cramming in a single sitting.'
    ],
    vocabulary: [
      {
        word: 'coherent',
        pos: 'adjective',
        pronunciation: '/koʊˈhɪr.ənt/',
        definition: 'Logical, consistent, and forming a unified whole.',
        synonyms: ['logical', 'unified', 'clear'],
        antonyms: ['chaotic', 'fragmented'],
        example: 'The hippocampus weaves scattered fragments into a coherent narrative.'
      },
      {
        word: 'subtly',
        pos: 'adverb',
        pronunciation: '/ˈsʌt.əl.i/',
        definition: 'In a delicate, understated, or not immediately obvious way.',
        synonyms: ['delicately', 'faintly', 'gradually'],
        antonyms: ['obviously', 'blatantly'],
        example: 'Memories subtly evolve each time they are retrieved.'
      },
      {
        word: 'synaptic',
        pos: 'adjective',
        pronunciation: '/sɪˈnæp.tɪk/',
        definition: 'Relating to the junctions (synapses) across which nerve impulses pass between neurons.',
        synonyms: ['neural', 'interneuronal'],
        antonyms: ['non-neural'],
        example: 'It strengthens synaptic connections far more effectively than cramming.'
      }
    ],
    concepts: [
      {
        title: 'Reconstructive Memory',
        explanation: 'Memories are not played back like video; the brain reassembles fragments each time you recall them.',
        realWorldExample: 'Eyewitnesses often remember slightly different details of the same event after discussing it with others.'
      },
      {
        title: 'Active Recall & Spaced Repetition',
        explanation: 'Testing yourself at increasing intervals forces deeper neural reconstruction than passive rereading.',
        realWorldExample: 'Using flashcards with spaced intervals (e.g., 1 day, 3 days, 7 days) dramatically improves exam retention.'
      }
    ],
    trueFalse: [
      {
        statement: 'Memories are played back unchanged like a video recording.',
        answer: false,
        explanation: 'Remembering is an active, creative process of reconstruction.'
      },
      {
        statement: 'Active recall strengthens neural pathways more than passive rereading.',
        answer: true,
        explanation: 'Forcing yourself to retrieve an idea signals to the brain that it is worth reinforcing.'
      }
    ],
    fillBlanks: [
      {
        sentence: 'The hippocampus weaves scattered fragments into a _____ narrative.',
        answer: 'coherent',
        hint: 'Adjective meaning "logical and unified".'
      }
    ],
    questions: [
      {
        question: 'According to modern neuroscience, how does human memory actually work?',
        options: [
          'Like a video camera that records every detail permanently.',
          'As an active process of reconstructing scattered fragments.',
          'By storing complete memories inside a single neuron.',
          'Through passive playback of unchanged mental recordings.'
        ],
        correctIndex: 1,
        explanation:
          'The passage explains that remembering is an active, creative process of reconstruction coordinated by the hippocampus.'
      },
      {
        question: 'Why is passive rereading often ineffective for long-term learning?',
        options: [
          'It causes the hippocampus to shut down during study.',
          'It makes the brain mistake familiarity for true mastery.',
          'It erases older memories to make room for new ones.',
          'It only works for visual learners.'
        ],
        correctIndex: 1,
        explanation:
          'Passive rereading creates a sense of familiarity that the brain mistakes for mastery, without forcing active retrieval.'
      },
      {
        question: 'Why does spaced repetition strengthen memory more than cramming?',
        options: [
          'Reviewing just as a memory fades forces harder reconstruction, strengthening synapses.',
          'Cramming prevents the brain from entering deep sleep.',
          'Spaced repetition requires less total time than reading once.',
          'It stores information in short-term memory permanently.'
        ],
        correctIndex: 0,
        explanation:
          'Reviewing a concept as it begins to fade makes the neural network work harder to reconstruct it, strengthening synaptic connections.'
      }
    ]
  },
  {
    id: 'silk-road-networks',
    title: 'Threads Across Continents',
    category: 'History',
    topic: 'Ancient Trade',
    level: 'Beginner',
    readTime: '3 min read',
    accent: '#f59e0b',
    summary:
      'Discover how the ancient Silk Road connected East and West not just through trade, but through ideas, technology, and culture.',
    learningObjectives: [
      'Describe the geographic and relay structure of the Silk Road.',
      'Identify non-material ideas and technologies exchanged along the route.'
    ],
    keyTakeaways: [
      'The Silk Road was a vast network of land and sea routes, not a single road.',
      'Goods and innovations like papermaking traveled through regional relay traders.'
    ],
    paragraphs: [
      'The Silk Road was never a single paved highway. Instead, it was a vast, shifting web of caravan trails, mountain passes, and maritime routes stretching from China to the Mediterranean Sea. For more than fifteen hundred years, merchants, scholars, and travelers carried goods across deserts and empires along these interconnected paths.',
      'While Chinese silk was the most famous commodity, it was far from the only one. Caravans transported spices, glassware, paper, horses, and precious metals. Equally important were the invisible cargoes: mathematical concepts, medical knowledge, architectural styles, and artistic traditions that blended as travelers met in bustling oasis cities like Samarkand and Kashgar.',
      'Most merchants did not travel the entire route themselves. Instead, goods passed through a relay system of local traders, each specializing in a particular stretch of terrain. Through this network of exchange, technologies such as papermaking and the magnetic compass eventually reached Europe, reshaping global history.'
    ],
    vocabulary: [
      {
        word: 'commodity',
        pos: 'noun',
        definition: 'A raw material or primary agricultural/manufactured product that can be bought and sold.',
        example: 'While Chinese silk was the most famous commodity, it was far from the only one.'
      },
      {
        word: 'oasis',
        pos: 'noun',
        definition: 'A fertile spot in a desert where water is found.',
        example: 'Travelers met in bustling oasis cities like Samarkand and Kashgar.'
      },
      {
        word: 'relay',
        pos: 'noun',
        definition: 'A system in which something is passed from one person or group to the next.',
        example: 'Goods passed through a relay system of local traders.'
      }
    ],
    concepts: [
      {
        title: 'Relay Trade Networks',
        explanation: 'Goods and ideas traveled across continents through chains of regional merchants rather than single travelers.',
        realWorldExample: 'Modern global supply chains work similarly, with specialized ports, carriers, and distributors handling each leg.'
      }
    ],
    trueFalse: [
      {
        statement: 'The Silk Road was a single paved highway built by one empire.',
        answer: false,
        explanation: 'It was a vast, shifting web of caravan trails, mountain passes, and maritime routes.'
      },
      {
        statement: 'Papermaking and the magnetic compass spread along the Silk Road.',
        answer: true,
        explanation: 'Technologies such as papermaking and the magnetic compass reached Europe through this network.'
      }
    ],
    fillBlanks: [
      {
        sentence: 'Goods passed through a _____ system of local traders.',
        answer: 'relay',
        hint: 'Noun meaning "a system where something is passed from one group to the next".'
      }
    ],
    questions: [
      {
        question: 'What was the Silk Road actually like?',
        options: [
          'A single paved stone highway built by one empire.',
          'A vast network of land and sea routes connecting East and West.',
          'A secret underground tunnel system for silk merchants.',
          'A short trade route limited to northern China.'
        ],
        correctIndex: 1,
        explanation:
          'The Silk Road was a vast, shifting web of caravan trails, mountain passes, and maritime routes.'
      },
      {
        question: 'How did goods typically travel from China to the Mediterranean?',
        options: [
          'One merchant carried them the entire distance.',
          'They were shipped exclusively by air.',
          'They passed through a relay system of local traders.',
          'They were traded only during winter months.'
        ],
        correctIndex: 2,
        explanation:
          'Most merchants did not travel the entire route; goods passed through a relay system of local traders.'
      }
    ]
  },
  {
    id: 'quantum-computing-basics',
    title: 'Beyond Zeros and Ones',
    category: 'Technology',
    topic: 'Quantum Computing',
    level: 'Advanced',
    readTime: '4 min read',
    accent: '#06b6d4',
    summary:
      'Understand how qubits, superposition, and entanglement enable quantum computers to tackle problems classical machines cannot.',
    learningObjectives: [
      'Distinguish between classical bits and quantum qubits.',
      'Identify real-world domains suited for quantum computing.'
    ],
    keyTakeaways: [
      'Superposition lets qubits represent combinations of 0 and 1 simultaneously.',
      'Quantum processors excel at molecular simulation and complex optimization.'
    ],
    paragraphs: [
      'Classical computers process information using bits—tiny switches that exist strictly as either 0 or 1. Quantum computers, by contrast, use quantum bits, or qubits. Thanks to a principle called superposition, a qubit can represent a combination of both 0 and 1 simultaneously until it is measured.',
      'When multiple qubits are linked through entanglement, changing the state of one instantly influences its partner, no matter how far apart they are. This allows a quantum processor to explore vast numbers of possible solutions in parallel rather than checking them one by one.',
      'While quantum computers will not replace everyday laptops, they promise breakthroughs in simulating molecules for new medicines, optimizing global logistics, and advancing materials science.'
    ],
    vocabulary: [
      {
        word: 'superposition',
        pos: 'noun',
        definition: 'The ability of a quantum system to be in multiple states at the same time until measured.',
        example: 'Thanks to superposition, a qubit can represent a combination of 0 and 1.'
      },
      {
        word: 'entanglement',
        pos: 'noun',
        definition: 'A quantum phenomenon where particles become interconnected so the state of one affects the other.',
        example: 'When multiple qubits are linked through entanglement, they act as a unified system.'
      }
    ],
    concepts: [
      {
        title: 'Superposition',
        explanation: 'A qubit can exist in a linear combination of 0 and 1 until a measurement collapses it.',
        realWorldExample: 'Researchers use superposition to model complex molecular interactions for drug discovery.'
      }
    ],
    trueFalse: [
      {
        statement: 'A qubit can represent a combination of 0 and 1 simultaneously until measured.',
        answer: true,
        explanation: 'This is the principle of superposition.'
      },
      {
        statement: 'Quantum computers are designed to replace everyday laptops for web browsing.',
        answer: false,
        explanation: 'They are specialized for problems like molecular simulation and optimization, not everyday computing.'
      }
    ],
    fillBlanks: [
      {
        sentence: 'Thanks to _____, a qubit can represent 0 and 1 simultaneously.',
        answer: 'superposition',
        hint: 'Quantum principle of existing in multiple states at once.'
      }
    ],
    questions: [
      {
        question: 'How does a qubit differ from a classical bit?',
        options: [
          'A qubit can exist in a superposition of 0 and 1 simultaneously.',
          'A qubit is physically larger than a classical transistor.',
          'A qubit only stores text data.',
          'A qubit cannot be measured.'
        ],
        correctIndex: 0,
        explanation:
          'Superposition allows a qubit to represent a combination of 0 and 1 at the same time until measured.'
      }
    ]
  },
  {
    id: 'power-of-metaphor',
    title: 'The Quiet Power of Metaphor',
    category: 'Literature',
    topic: 'Figurative Language',
    level: 'Beginner',
    readTime: '3 min read',
    accent: '#ec4899',
    summary:
      'See how writers use metaphors to turn abstract emotions into vivid, unforgettable images.',
    learningObjectives: [
      'Differentiate between metaphors and similes.',
      'Analyze how concrete imagery makes abstract ideas memorable.'
    ],
    keyTakeaways: [
      'A metaphor directly states that one thing is another without "like" or "as".',
      'Concrete imagery helps readers remember abstract concepts longer.'
    ],
    paragraphs: [
      'A metaphor does more than decorate a sentence; it builds a bridge between the unfamiliar and the known. When a poet writes that "hope is the thing with feathers," an abstract feeling suddenly gains wings, weight, and warmth.',
      'Unlike a simile, which compares two things using "like" or "as," a metaphor states that one thing is another. That direct leap invites the reader’s imagination to fill in the shared qualities, making the idea stick in memory far longer than a literal explanation.'
    ],
    vocabulary: [
      {
        word: 'abstract',
        pos: 'adjective',
        definition: 'Existing in thought or as an idea rather than having a physical, concrete existence.',
        example: 'An abstract feeling suddenly gains wings, weight, and warmth.'
      },
      {
        word: 'literal',
        pos: 'adjective',
        definition: 'Taking words in their usual or most basic sense without metaphor or exaggeration.',
        example: 'Making the idea stick in memory far longer than a literal explanation.'
      }
    ],
    concepts: [
      {
        title: 'Conceptual Metaphor',
        explanation: 'Metaphors map concrete physical experiences onto abstract emotions or ideas.',
        realWorldExample: 'Phrases like "time is money" or "a warm welcome" help us reason about abstract concepts.'
      }
    ],
    trueFalse: [
      {
        statement: 'A metaphor compares two things using the words "like" or "as".',
        answer: false,
        explanation: 'A simile uses "like" or "as"; a metaphor directly states that one thing is another.'
      },
      {
        statement: 'Metaphors help readers remember abstract ideas longer than literal explanations.',
        answer: true,
        explanation: 'Concrete imagery invites the reader’s imagination to fill in shared qualities.'
      }
    ],
    fillBlanks: [
      {
        sentence: 'A metaphor turns an _____ feeling into a vivid image.',
        answer: 'abstract',
        hint: 'Adjective meaning "existing in thought rather than concrete form".'
      }
    ],
    questions: [
      {
        question: 'How does a metaphor differ from a simile?',
        options: [
          'A metaphor states one thing is another without using "like" or "as".',
          'A metaphor can only be used in poetry.',
          'A simile is always longer than a metaphor.',
          'A metaphor avoids imagery.'
        ],
        correctIndex: 0,
        explanation:
          'Unlike a simile (which uses "like" or "as"), a metaphor directly states that one thing is another.'
      }
    ]
  },
  {
    id: 'urban-heat-islands',
    title: 'Cooling the Concrete Jungle',
    category: 'Science',
    topic: 'Environmental Science',
    level: 'Intermediate',
    readTime: '4 min read',
    accent: '#10b981',
    summary:
      'Learn why cities run several degrees warmer than nearby countryside—and how urban forests and reflective roofs cool them down.',
    learningObjectives: [
      'Explain how dark surfaces and loss of vegetation create urban heat islands.',
      'Evaluate green infrastructure solutions that lower city temperatures.'
    ],
    keyTakeaways: [
      'Asphalt and concrete absorb solar heat during the day and release it slowly at night.',
      'Street trees, rooftop gardens, and reflective coatings measurably cool neighborhoods.'
    ],
    paragraphs: [
      'On a sunny summer afternoon, a dense city center can be three to five degrees Celsius warmer than surrounding rural areas. Scientists call this phenomenon the urban heat island effect. Dark asphalt roads, concrete sidewalks, and brick buildings absorb solar radiation throughout the day and release it slowly after sunset.',
      'In contrast, rural landscapes are covered with vegetation and moist soil. Plants cool the air naturally through evapotranspiration, releasing water vapor that absorbs heat as it evaporates. When cities replace trees with pavement, they lose this built-in air conditioning.',
      'Urban planners are now reversing the trend using green infrastructure. Planting street trees, installing rooftop gardens, and coating roads with reflective materials can measurably lower neighborhood temperatures and reduce peak electricity demand for air conditioning.'
    ],
    vocabulary: [
      {
        word: 'evapotranspiration',
        pos: 'noun',
        definition: 'The process by which water is transferred from the land to the atmosphere by evaporation from soil and transpiration from plants.',
        example: 'Plants cool the air naturally through evapotranspiration.'
      },
      {
        word: 'infrastructure',
        pos: 'noun',
        definition: 'The basic physical systems and structures needed for the operation of a society or city.',
        example: 'Urban planners are now reversing the trend using green infrastructure.'
      }
    ],
    concepts: [
      {
        title: 'Thermal Mass & Albedo',
        explanation: 'Dark, dense materials (low albedo) absorb more sunlight and store heat longer than light-colored or vegetated surfaces.',
        realWorldExample: 'Cities like Los Angeles have coated miles of asphalt with light-gray reflective sealant, dropping street surface temperatures by over 5°C.'
      }
    ],
    trueFalse: [
      {
        statement: 'Plants cool the air naturally through evapotranspiration.',
        answer: true,
        explanation: 'Plants release water vapor that absorbs heat as it evaporates.'
      },
      {
        statement: 'Dark asphalt reflects more sunlight than green rooftops.',
        answer: false,
        explanation: 'Dark asphalt absorbs solar radiation and releases it slowly, heating the city.'
      }
    ],
    fillBlanks: [
      {
        sentence: 'Urban planners are cooling cities using green _____.',
        answer: 'infrastructure',
        hint: 'Noun meaning "basic physical systems and structures".'
      }
    ],
    questions: [
      {
        question: 'What primarily causes the urban heat island effect?',
        options: [
          'Dark pavement and buildings absorbing and slowly releasing solar heat.',
          'Rural areas having more wind turbines than cities.',
          'Trees trapping warm air near the ground.',
          'Lakes and rivers heating up faster than concrete.'
        ],
        correctIndex: 0,
        explanation:
          'Dark asphalt, concrete, and buildings absorb solar radiation during the day and release it slowly, raising urban temperatures.'
      }
    ]
  }
];
