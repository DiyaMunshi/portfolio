export const projects = [
  {
    slug: 'agrosense',
    name: 'AgroSense',
    title: 'Smart Agriculture System',
    category: 'AI / ML',
    description:
      'A smart agriculture system that combines machine learning and web technologies to provide data-driven insights for crop management, including plant disease detection and intelligent irrigation decision-making.',
    technologies: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'TensorFlow', 'Keras', 'MobileNetV2', 'Transfer Learning', 'SQLite', 'CSV', 'PlantVillage Dataset'],
    features: [
      'Plant disease detection',
      'Image-based analysis',
      'MobileNetV2 transfer learning',
      'Disease identification',
      'Disease information and recommendations',
      'Smart irrigation support',
      'Environmental parameter analysis',
      'Predictive irrigation support',
      'Web-based interface',
    ],
    highlight: 'AI-powered agriculture for smarter crop and water management.',
    github: 'https://github.com/DiyaMunshi/AgroSense-A-Smart-Agriculture-System',
    demo: 'https://agrosense-a-smart-agriculture-system.onrender.com',
    image: '/images/cases/agrosense.jpg',
    screenshots: [],
    role: ['AI/ML & Full-Stack Development'],
    contribution: [
      'Developed the plant disease detection component using deep learning.',
      'Implemented transfer learning using MobileNetV2.',
      'Integrated the ML model with the Flask backend.',
      'Developed the web interface for image upload and prediction results.',
      'Worked on the smart irrigation module using environmental and predictive data.',
      'Integrated data-driven recommendations for crop health and irrigation decisions.',
      'Worked with the PlantVillage dataset for disease detection.',
    ],
    caseStudy: {
      overview:
        'A smart agriculture system that combines machine learning and web technologies to provide data-driven insights for crop management, including plant disease detection and intelligent irrigation decision-making.',
      problem:
        'The system is designed to support better crop management by making disease detection and irrigation decisions more accessible through technology and data analysis.',
      approach:
        'The project combines deep learning, transfer learning, Flask integration, and web-based interaction to support crop health diagnosis and irrigation decisions.',
      implementation:
        'The system processes image inputs with MobileNetV2 transfer learning and uses environmental and predictive data to support irrigation recommendations.',
      results:
        'The project demonstrates AI-powered agriculture support for smarter crop and water management.',
    },
    status: 'Completed / Deployed',
  },
  {
    slug: 'symptomai',
    name: 'SymptomAI',
    title: 'AI Symptom Checker & Healthcare Companion',
    category: 'AI / Full Stack / Healthcare',
    description:
      'An enterprise-grade full-stack healthcare web application that combines AI-assisted symptom analysis, patient risk evaluation, medical records management, emergency guidance, geolocation-based hospital discovery, appointment management, and backend file-system operations.',
    technologies: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST API', 'JWT', 'CORS', 'Helmet', 'express-validator', 'Node.js fs / fs.promises', 'Gemini API'],
    features: [
      'AI-assisted symptom analysis',
      'Patient risk evaluation',
      'Medical records management',
      'Emergency guidance',
      'Hospital discovery',
      'Geolocation',
      'Appointment management',
      'REST API',
      'MongoDB persistence',
      'Node.js File System operations',
      'Input validation',
      'JWT authentication',
    ],
    highlight: '',
    github: 'https://github.com/DiyaMunshi/ai-symptom-checker',
    demo: 'https://ai-symptom-checker-rde3.onrender.com',
    image: '/images/cases/symptomai.svg',
    screenshots: [],
    role: ['Full-Stack Development & Backend Integration'],
    contribution: [
      'Built the React-based healthcare interface and frontend API communication.',
      'Implemented the Express/Node.js REST API architecture.',
      'Integrated MongoDB using Mongoose schemas for users, assessments, medical records, appointments and hospitals.',
      'Implemented CRUD operations and query/path parameter filtering.',
      'Added request validation using express-validator.',
      'Implemented Node.js File System operations including create, read, write, append, rename and delete.',
      'Integrated AI-assisted symptom analysis with Gemini and a rule-based fallback.',
      'Implemented hospital discovery and geolocation-based healthcare functionality.',
    ],
    caseStudy: {
      overview:
        'An enterprise-grade full-stack healthcare web application that combines AI-assisted symptom analysis, patient risk evaluation, medical records management, emergency guidance, geolocation-based hospital discovery, appointment management, and backend file-system operations.',
      problem:
        'The project is designed to support healthcare workflows by combining symptom analysis, risk evaluation, patient records, appointment management, and hospital discovery in one system.',
      approach:
        'The application uses a React frontend, Express/Node.js backend, MongoDB persistence, and Gemini-based AI analysis with rule-based fallback logic for healthcare support.',
      implementation:
        'The system integrates validated REST APIs, JWT authentication, geolocation-based hospital discovery, and file-system operations to support healthcare data handling and service workflows.',
      results:
        'The project demonstrates a full-stack healthcare platform with AI assistance, persistent data management, and structured clinical workflow support.',
    },
    status: 'Current MCA Project / Deployed',
  },
  {
    slug: 'deadlock-detection',
    name: 'Deadlock Detection & Recovery Simulator',
    title: 'Interactive Operating Systems Deadlock Simulator',
    category: 'Systems',
    description:
      'An interactive web-based operating systems simulator that helps users visualize and understand deadlocks using Wait-For Graphs and DFS-based cycle detection, with interactive process termination for deadlock recovery.',
    technologies: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'NetworkX', 'Matplotlib'],
    features: [
      'Dynamic allocation and request matrices',
      'Wait-For Graph generation',
      'DFS-based cycle detection',
      'Deadlock identification',
      'Process termination',
      'Deadlock recovery',
      'Updated execution order',
      'Real-time graph visualization',
    ],
    highlight: '',
    github: 'https://github.com/DiyaMunshi/deadlock-detection-and-recovery-simulator',
    demo: 'https://deadlock-detection-and-recovery-simulator.onrender.com',
    image: '/images/cases/deadlock.jpg',
    screenshots: [],
    role: ['Backend Development & DFS Logic'],
    contribution: [
      'Developed the Flask backend.',
      'Implemented DFS-based cycle detection for identifying deadlocks.',
      'Worked with the Wait-For Graph model.',
      'Implemented backend logic for deadlock detection and recovery.',
      'Integrated graph generation and visualization using NetworkX and Matplotlib.',
      'Supported process termination and generation of updated execution order.',
    ],
    team: 'Team CodeNomads — GEU',
    teamContribution: 'Diya Munshi — Backend & DFS Logic',
    caseStudy: {
      overview:
        'An interactive web-based operating systems simulator that helps users visualize and understand deadlocks using Wait-For Graphs and DFS-based cycle detection, with interactive process termination for deadlock recovery.',
      problem:
        'The simulator is designed to make deadlock concepts easier to understand by mapping operating-system resource relationships into a visual and interactive model.',
      approach:
        'The application models process-resource interactions and uses DFS-based cycle detection to identify deadlock states and recovery paths.',
      implementation:
        'The Flask backend generates graph states and supports process termination with updated execution order, while visualization tools help present the results clearly.',
      results:
        'The project provides an interactive way to study deadlock detection and recovery using a Wait-For Graph and cycle analysis workflow.',
    },
    status: 'Completed / Deployed',
  },
  {
    slug: 'pawsshelter',
    name: 'PawsShelter',
    title: 'Full-Stack Pet Adoption & Care System',
    category: 'Full Stack',
    description:
      'A full-stack pet adoption and care platform that uses React, Node.js, Express and SQLite to manage pet listings, profiles and adoption workflows through a persistent REST API.',
    technologies: ['React', 'Vite', 'Axios', 'React Router', 'Tailwind CSS', 'Node.js', 'Express.js', 'SQLite', 'Vercel', 'Render'],
    features: [
      'Pet listings',
      'Pet profiles',
      'Adoption applications',
      'Pet CRUD',
      'SQLite persistence',
      'REST API',
      'Frontend validation',
      'Backend validation',
      'Loading states',
      'Empty states',
      'Success notifications',
      'Responsive UI',
    ],
    highlight: 'Full-stack pet adoption & care platform',
    github: 'https://github.com/ShivamA31/PetCare',
    demo: 'https://pawsshelter.onrender.com',
    image: '/images/cases/pawsshelter.svg',
    screenshots: [],
    role: ['Backend Development & Project Ideation'],
    contribution: [
      'Contributed to the initial brainstorming and ideation of the PawsShelter project.',
      'Worked on the backend implementation using Node.js and Express.js.',
      'Worked with the SQLite database for persistent pet data management.',
      'Contributed to the REST API and backend CRUD functionality for pet records.',
      'Worked on backend-side validation for pet data and API requests.',
    ],
    caseStudy: {
      overview:
        'A full-stack pet adoption and care platform that uses React, Node.js, Express and SQLite to manage pet listings, profiles and adoption workflows through a persistent REST API.',
      problem:
        'The system is designed to support pet adoption workflows and pet management through a persistent web application with structured listings and profiles.',
      approach:
        'The project combines a React frontend, Express API, and SQLite database to provide a responsive pet adoption and care experience.',
      implementation:
        'The application uses Axios-based frontend integration, CRUD operations, validation, and deployment configuration for Vercel and Render.',
      results:
        'The project demonstrates a complete full-stack pet adoption platform with persistent storage, structured workflows, and responsive UI behavior.',
    },
    status: 'Completed / Deployed',
  },
  {
    slug: 'caloriecoach',
    name: 'CalorieCoach',
    title: 'Personalized Food & Calorie Tracker',
    category: 'ML / Full Stack',
    description:
      'A personalized food and calorie tracking application that uses user information and fitness goals to calculate daily calorie requirements and provide personalized meal recommendations.',
    technologies: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript', 'Machine Learning'],
    features: [
      'User information handling',
      'Calorie calculation',
      'Food tracking',
      'Fitness goal support',
      'Personalized meal suggestions',
      'Data storage',
      'Backend processing',
      'ML-based recommendations',
    ],
    highlight: '',
    github: 'https://github.com/anikagoell/CalorieCoach',
    demo: '',
    image: '/images/cases/caloriecoach.svg',
    screenshots: [],
    role: ['Full-Stack & Machine Learning Development'],
    contribution: [
      'Developed calorie calculation logic based on user information and fitness goals.',
      'Implemented backend functionality using Flask.',
      'Integrated SQLite for persistent data storage.',
      'Developed the frontend interface for tracking food and calorie information.',
      'Worked on personalized meal recommendation functionality.',
      'Integrated basic machine learning logic into the application.',
    ],
    caseStudy: {
      overview:
        'A personalized food and calorie tracking application that uses user information and fitness goals to calculate daily calorie requirements and provide personalized meal recommendations.',
      problem:
        'The project addresses personalized health tracking by combining user information, calorie calculation, and meal recommendations within a single application.',
      approach:
        'The app combines user input processing, backend logic, SQLite storage, and machine-learning-inspired recommendations to build a tailored health-tracking experience.',
      implementation:
        'The application uses Flask for backend processing, SQLite for persistence, and a frontend interface for food tracking and personalized suggestions.',
      results:
        'The project demonstrates a full-stack health-tracking workflow aimed at personalized calorie management and meal guidance.',
    },
    status: 'Completed',
  },
];

export async function getProjects() {
  return projects;
}

export async function fetchProjectsFromApi() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/projects';
    const response = await fetch(baseUrl, { cache: 'no-store' });
    if (!response.ok) throw new Error('Failed');
    const data = await response.json();
    return Array.isArray(data.projects) ? data.projects : projects;
  } catch (error) {
    return projects;
  }
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}

export function getProjectIndex(slug) {
  return projects.findIndex((project) => project.slug === slug);
}
