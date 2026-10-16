/**
 * Everything about you. Edit this file to update the site — no component
 * changes needed.
 */

export const profile = {
  name: 'Jainish Shah',
  firstName: 'Jainish',
  role: 'Software Engineer',
  tagline: 'I build things people actually ship.',
  location: 'Surendranagar, Gujarat, India',
  timezone: 'IST · UTC+5:30',
  email: 'jainishshah796@gmail.com',
  phone: '+91 94083 62739',
  available: true,
  availableLabel: 'Open to internships & new grad roles',
  resumeUrl: '/Jainish-Shah-Resume.pdf',

  /** Hero sub-headline, under the name. */
  heroStatement:
    'Computer Science undergraduate and Flutter & full-stack developer building production mobile apps, web platforms and applied AI tooling.',

  intro: [
    "I'm a Computer Science undergrad at Charusat University who spends most of his time shipping rather than theorising. Most recently I wrote Flutter for a living — production modules for a B2B sales platform used by real field teams.",
    'Before that I spent a diploma and a lot of late nights on Python, computer vision and full-stack web. That mix is the point: I like being the person who can take an idea from a database schema to a screen someone taps.',
    "I care about clean architecture, honest interfaces and code the next person can read. I'm still early, still learning fast, and I'd rather build the thing than talk about building the thing.",
  ],
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Jainishcodee', handle: '@Jainishcodee' },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/jainish-shah-0b7aa2243',
    handle: 'jainish-shah',
  },
  { label: 'Email', href: 'mailto:jainishshah796@gmail.com', handle: 'jainishshah796@gmail.com' },
]

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
]

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  summary: string
  points: string[]
  stack: string[]
}

export const experience: Experience[] = [
  {
    company: 'Ibamma Pvt. Ltd.',
    role: 'Flutter Developer Intern',
    period: 'Jan — Jun 2026',
    location: 'Mumbai, India · Remote',
    summary:
      'Built and shipped production modules for Salesgaatha, a field-sales platform for distributors and their outlet reps.',
    points: [
      'Built catalog, cart & orders, outlet visits, attendance and sales-target tracking as independent feature modules using Flutter + Riverpod in a clean feature-folder architecture.',
      'Wired type-safe REST APIs with Dio + Retrofit, behind centralized error handling and token-refresh interceptors so the app recovers from expiry without dropping the user.',
      'Implemented Firebase Cloud Messaging, Google Maps geolocation for visit check-ins, offline-first Hive storage, and multi-language ARB localization.',
      'Delivered a reusable Material 3 design system mapped to brand guidelines and adopted across every screen.',
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Dio + Retrofit', 'Firebase', 'Hive', 'Google Maps'],
  },
  {
    company: 'SimpleMinds Technologies Pvt. Ltd.',
    role: 'Software Intern',
    period: 'Apr — May 2023',
    location: 'Ahmedabad, India',
    summary:
      'Owned a client-facing face-detection attendance module end to end — from the recognition pipeline to the logging layer.',
    points: [
      'Built a real-time face detection and recognition pipeline in Python and OpenCV, wired directly into attendance records.',
      'Designed the data flow between the recognition engine and the logging system so every session wrote reliably, once.',
      'Handled the debugging, optimisation and Git-based collaboration for the module myself.',
    ],
    stack: ['Python', 'OpenCV', 'NumPy', 'Pandas', 'Git'],
  },
]

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectCategory = 'Website' | 'Mobile App' | 'AI Related'

export type Project = {
  slug: string
  title: string
  blurb: string
  description: string
  year: string
  category: ProjectCategory | 'Web' | 'Mobile' | 'AI / Data' | 'Desktop'
  stack: string[]
  repo?: string
  live?: string
  featured?: boolean
  fileExtension?: string
  fileSize?: string
  image?: string
  highlights: string[]
}

/** Offset-shadow colour behind each project card, keyed by category. */
export const categoryColor: Record<string, string> = {
  Website: 'bg-peri',
  'Mobile App': 'bg-lime',
  'AI Related': 'bg-pink',
  Web: 'bg-peri',
  Mobile: 'bg-lime',
  'AI / Data': 'bg-pink',
  Desktop: 'bg-blue',
}

export const projectFolders = [
  {
    id: 'Website' as const,
    name: 'Website',
    path: '~/Projects/Website',
    badge: 'Web Platforms',
    description: 'Interactive web applications, live sports arenas, SaaS dashboards, and modern full-stack platforms.',
    color: 'peri',
    accentColor: '#7385e9',
  },
  {
    id: 'Mobile App' as const,
    name: 'Mobile App',
    path: '~/Projects/Mobile-App',
    badge: 'Flutter & Native',
    description: 'Production mobile applications built in Flutter, Riverpod state architecture, offline-first storage, and clean code.',
    color: 'lime',
    accentColor: '#a8c732',
  },
  {
    id: 'AI Related' as const,
    name: 'AI Related Projects',
    path: '~/Projects/AI-Related',
    badge: 'AI & Machine Learning',
    description: 'Autonomous AI agent workflows, strict RAG engines, 3D computer vision reconstruction, and predictive ML systems.',
    color: 'pink',
    accentColor: '#eea2f2',
  },
]

export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  /* Website Projects                                                   */
  /* ------------------------------------------------------------------ */
  {
    slug: 'olympia-2k26',
    title: 'Olympia 2K26',
    blurb: 'Interactive sports arena & live tournament scoring platform with real-time match tracking.',
    description:
      'A modern sports arena platform engineered for multi-sport tournaments, live match tracking, and interactive visual scoreboards. Built with React 19, TypeScript, Vite, and Tailwind CSS v4.',
    year: '2026',
    category: 'Website',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Lucide', 'WebSockets'],
    repo: 'https://github.com/Jainishcodee/Olympia-2k26',
    fileExtension: '.app',
    fileSize: '14.2 MB',
    featured: true,
    highlights: [
      'Real-time match scoring and tournament bracket visualization for live arenas.',
      'Interactive arena dashboard with live court schedule and match status management.',
      'Clean TypeScript architecture with responsive Tailwind CSS v4 styling.',
    ],
  },
  {
    slug: 'quickcourt',
    title: 'QuickCourt',
    blurb: 'Sports facility booking platform with court reservation and match matchmaking.',
    description:
      'A full-stack sports platform that enables sports enthusiasts to book local badminton courts, turf grounds, and tennis facilities, while creating and joining pickup matches with split payments.',
    year: '2025',
    category: 'Website',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    repo: 'https://github.com/Jainishcodee/quickcourt',
    fileExtension: '.app',
    fileSize: '16.7 MB',
    featured: true,
    highlights: [
      'Slot booking engine with automated conflict prevention and calendar sync.',
      'Community match matchmaking with team formation and instant notifications.',
      'Split billing module for hassle-free group court reservations.',
    ],
  },
  {
    slug: 'leads-pipeline',
    title: 'Leads Pipeline',
    blurb: 'Kanban lead management with drag-and-drop stage progression.',
    description:
      'A lead management dashboard where sales stages are columns and leads are cards you drag between them. Built as a study in modular TypeScript architecture and tested component design.',
    year: '2025',
    category: 'Website',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'shadcn/ui', 'React Query', 'Vitest'],
    repo: 'https://github.com/Jainishcodee/Leads_pipeline',
    fileExtension: '.tsx',
    fileSize: '9.5 MB',
    featured: true,
    highlights: [
      'Drag-and-drop lead progression across pipeline stages with live status tracking.',
      'Modular TypeScript architecture with reusable shadcn/ui primitives.',
      'Unit-tested with Vitest; charts and reporting via Recharts.',
    ],
  },
  {
    slug: 'gearguard',
    title: 'GearGuard CMMS',
    blurb: 'Enterprise maintenance management system connecting equipment, technicians, and work orders.',
    description:
      'A comprehensive maintenance management system allowing companies to track machinery, vehicle fleets, and computers, dispatch repair tickets to maintenance teams, and monitor resolution SLAs.',
    year: '2025',
    category: 'Website',
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    repo: 'https://github.com/Jainishcodee/Gearguard',
    fileExtension: '.ts',
    fileSize: '12.3 MB',
    featured: false,
    highlights: [
      'Triangular relational schema seamlessly connecting Equipment, Teams, and Work Requests.',
      'Preventative maintenance routines with automated SLA warning triggers.',
      'Detailed asset lifecycle auditing with downtime metrics and reporting.',
    ],
  },
  {
    slug: 'craftnest',
    title: 'CraftNest',
    blurb: 'Handmade goods marketplace with customer, vendor and admin roles.',
    description:
      'An online marketplace for artisanal products. Vendors list and manage their own catalog, customers browse and order, admins moderate — all on Supabase auth, database and storage.',
    year: '2025',
    category: 'Website',
    stack: ['TypeScript', 'React', 'Supabase', 'PostgreSQL RLS', 'Tailwind'],
    repo: 'https://github.com/Jainishcodee/CraftNest',
    fileExtension: '.tsx',
    fileSize: '11.8 MB',
    featured: false,
    highlights: [
      'Three-role model (customer, vendor, admin) enforced by Postgres row-level policies.',
      'Product catalog across categories with image storage on Supabase buckets.',
      'Full auth, database and object storage handled through a single Supabase backend.',
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Mobile App Projects                                                */
  /* ------------------------------------------------------------------ */
  {
    slug: 'chakravyuh',
    title: 'Chakravyuh',
    blurb: 'Production Flutter app for running multi-phase team competitions.',
    description:
      'A competition management app with three distinct user roles and live score sync. Teams watch their standing update in real time, judges enter and verify scores, admins configure phases, games and advantages.',
    year: '2026',
    category: 'Mobile App',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Firebase Auth', 'Cloud Firestore', 'Material 3'],
    repo: 'https://github.com/Jainishcodee/chakravyu-1.0',
    fileExtension: '.app',
    fileSize: '32.8 MB',
    featured: true,
    highlights: [
      'Role-based auth — team, judge and admin — enforced through Firestore security rules.',
      'Real-time score sync via Firestore so standings update the moment a judge submits.',
      'Clean architecture: feature-based folders split into data, domain and presentation layers with a repository pattern.',
      'Dark Material 3 theme with a saffron accent and a reusable component set.',
    ],
  },
  {
    slug: 'salesgaatha',
    title: 'Salesgaatha Field Force',
    blurb: 'Production B2B sales automation mobile app for field distribution teams.',
    description:
      'Production Flutter mobile platform built during Ibamma internship for distributors and outlet reps. Features catalog, cart, attendance check-in with GPS, and offline-first Hive storage.',
    year: '2026',
    category: 'Mobile App',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Dio + Retrofit', 'Hive', 'Google Maps'],
    fileExtension: '.apk',
    fileSize: '41.2 MB',
    featured: true,
    highlights: [
      'Offline-first Hive caching for uninterrupted operation in remote field zones.',
      'Geolocation-verified outlet check-ins and automated route tracking.',
      'Token-refresh REST interceptors ensuring zero session interruptions.',
    ],
  },
  {
    slug: 'spotify-clone',
    title: 'Spotify Mobile Clone',
    blurb: 'Feature-rich audio streaming mobile app with modern UI and smooth transitions.',
    description:
      'A faithful Flutter recreation of Spotify featuring personalized home feeds, playlist discovery, interactive media playback controls, and sleek dark-mode aesthetics.',
    year: '2025',
    category: 'Mobile App',
    stack: ['Flutter', 'Dart', 'Audio Player', 'State Management', 'Material Design'],
    repo: 'https://github.com/Jainishcodee/Spotify-clone',
    fileExtension: '.app',
    fileSize: '24.5 MB',
    featured: false,
    highlights: [
      'Custom audio playback controller with progress scrubbing and queue management.',
      'Smooth interactive animations and Cupertino-style bottom navigation.',
      'Dynamic playlist caching and high-fidelity Spotify-style UI recreation.',
    ],
  },
  {
    slug: 'sm-mall',
    title: 'SM Mall',
    blurb: 'E-commerce shopping mobile application with catalog filtering and responsive checkout.',
    description:
      'Mobile shopping experience crafted in Flutter with responsive product grids, category filtering, cart management, and seamless state transitions.',
    year: '2026',
    category: 'Mobile App',
    stack: ['Flutter', 'Dart', 'Riverpod', 'REST API', 'Material 3'],
    repo: 'https://github.com/Jainishcodee/sm_mall',
    fileExtension: '.dart',
    fileSize: '19.0 MB',
    featured: false,
    highlights: [
      'Optimized product catalog with instant search and category filtering.',
      'Persistent shopping cart and smooth Material 3 checkout workflow.',
    ],
  },

  /* ------------------------------------------------------------------ */
  /* AI Related Projects                                                */
  /* ------------------------------------------------------------------ */
  {
    slug: 'pharos-ai',
    title: 'Pharos — Drug Safety AI',
    blurb: 'Pharmacovigilance signal detector over 20.7M FDA reports with an AI regulatory dossier analyst.',
    description:
      'Developed for the Bank of Baroda AI Hackathon. Analyzes 20.7 million real FDA adverse-event reports, audits ICH M4 CTD regulatory submissions, and features an autonomous AI agent ("IBM Bob") synthesizing evidence and drug-interaction alerts.',
    year: '2026',
    category: 'AI Related',
    stack: ['Python', 'AI Agents', 'FastAPI', 'FDA FAERS', 'Pandas', 'Streamlit'],
    repo: 'https://github.com/Jainishcodee/bob-ai-hackathon-Sudo-Salingers',
    fileExtension: '.ai',
    fileSize: '28.6 MB',
    featured: true,
    highlights: [
      'Standard pharmacovigilance statistical algorithms over 20.7M+ real FDA FAERS records.',
      'Automated ICH M4 CTD dossier audit for regulatory submission readiness.',
      'Agentic LLM analyst synthesizing clinical evidence and drug interaction alerts.',
    ],
  },
  {
    slug: 'vrcam',
    title: 'VRcam — AI Architectural 3D',
    blurb: '3D venue reconstruction and automated decor visualizer with live bill-of-materials.',
    description:
      'Photograph an event venue on a phone, rough the space out in 3D, dress it with decorations (flowers, drapes, mandaps), and show clients the exact layout with real-time BOM pricing and quotations.',
    year: '2026',
    category: 'AI Related',
    stack: ['TypeScript', 'Three.js', 'Computer Vision', '3D Meshing', 'Vite', 'Tailwind'],
    repo: 'https://github.com/Jainishcodee/AI-Architectural-Reconstruction',
    fileExtension: '.3d',
    fileSize: '22.1 MB',
    featured: true,
    highlights: [
      'Phone-photo to 3D spatial room and venue reconstruction pipeline.',
      'Interactive 3D decor dressing with real-time bill-of-materials calculator.',
      'Instant client presentation mode with dynamic lighting and camera views.',
    ],
  },
  {
    slug: 'prepbot',
    title: 'PrepBot — Strict RAG Chatbot',
    blurb: 'Hallucination-free RAG assistant answering interview questions with source citations.',
    description:
      'A specialized RAG chatbot over curated technical interview notes. Answers queries strictly using verified indexed markdown chunks with source citations, explicitly refusing to hallucinate.',
    year: '2026',
    category: 'AI Related',
    stack: ['Python', 'FastAPI', 'Google Gemini Embeddings', 'Vector DB', 'RAG Pipeline'],
    repo: 'https://github.com/Jainishcodee/prepbot',
    fileExtension: '.py',
    fileSize: '6.4 MB',
    featured: false,
    highlights: [
      'Strict grounding refusing out-of-context answers with zero hallucination.',
      'Direct source passage attribution and similarity confidence scoring.',
      'Semantic retrieval pipeline powered by Gemini embeddings and FastAPI.',
    ],
  },
  {
    slug: 'face-attendance',
    title: 'Face Recognition Attendance',
    blurb: 'Computer-vision attendance that removed manual roll calls entirely.',
    description:
      'An automated biometric attendance system built during SimpleMinds internship. Uses facial feature encoding and OpenCV matching to log timestamped records in real time.',
    year: '2023',
    category: 'AI Related',
    stack: ['Python', 'OpenCV', 'NumPy', 'Pandas', 'Machine Learning'],
    repo: 'https://github.com/Jainishcodee/face-detection-attendance-system',
    fileExtension: '.py',
    fileSize: '15.0 MB',
    featured: false,
    highlights: [
      'Face encoding and matching pipeline in OpenCV supporting multi-user registration and live recognition.',
      'Attendance logs structured as timestamped Pandas DataFrames for reliable downstream reporting.',
      'Image preprocessing and feature extraction tuned to hold accuracy under varied lighting.',
    ],
  },
  {
    slug: 'hospital-los',
    title: 'Hospital Length of Stay Prediction',
    blurb: 'Clinical machine learning model predicting patient hospitalization duration.',
    description:
      'Predictive clinical analytics model estimating inpatient length of stay from admission diagnostics, enabling healthcare administrators to optimize bed occupancy and resource allocation.',
    year: '2026',
    category: 'AI Related',
    stack: ['Python', 'Jupyter Notebook', 'scikit-learn', 'XGBoost', 'Pandas', 'Seaborn'],
    repo: 'https://github.com/Jainishcodee/Hospital-length-of-stay-prediction',
    fileExtension: '.ipynb',
    fileSize: '8.2 MB',
    featured: false,
    highlights: [
      'Feature engineering over patient vitals, comorbidities, and demographic indicators.',
      'Comparative model evaluation across Random Forest, XGBoost, and LightGBM.',
      'Exploratory data analysis with interpretable feature importance visualizations.',
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'TypeScript', 'Dart', 'Java', 'C++', 'C', 'SQL'],
  },
  {
    title: 'Mobile',
    items: ['Flutter', 'Riverpod', 'Dio + Retrofit', 'Hive', 'Firebase', 'Android Studio'],
  },
  {
    title: 'Web & Backend',
    items: ['React', 'Next.js', 'Node.js', 'Angular', 'REST APIs', 'Prisma', 'Tailwind CSS'],
  },
  {
    title: 'Data & AI',
    items: ['NumPy', 'Pandas', 'OpenCV', 'scikit-learn', 'Machine Learning'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Supabase', 'Firestore'],
  },
  {
    title: 'Tooling',
    items: ['Git', 'GitHub', 'Vite', 'Vitest', 'Linux CLI', 'Agile / Scrum', 'AWS'],
  },
]

/** Words for the scrolling ticker. */
export const marqueeWords = [
  'Flutter',
  'React',
  'TypeScript',
  'Python',
  'Next.js',
  'Riverpod',
  'PostgreSQL',
  'Firebase',
  'OpenCV',
  'Supabase',
  'Prisma',
  'Dart',
  'Tailwind',
  'Node.js',
  'Pandas',
]

/* ------------------------------------------------------------------ */
/* Education & certifications                                          */
/* ------------------------------------------------------------------ */

export const education = [
  {
    school: 'Charusat University',
    qualification: 'B.Tech, Computer Science',
    period: '2024 — Present',
    detail: 'GPA 7.64 / 10.00',
  },
  {
    school: 'C. U. Shah Polytechnic',
    qualification: 'Diploma, Computer Science',
    period: '2021 — 2024',
    detail: 'GPA 9.33 / 10.00',
  },
]

export const certifications = [
  { name: 'Deloitte Australia — Data Analytics Job Simulation', issuer: 'Forage', year: '2026' },
  { name: 'AWS Academy Graduate — Cloud Developing', issuer: 'AWS Training & Certification', year: '2025' },
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'Coursera · AWS', year: '2025' },
  { name: 'Building RESTful APIs Using Node.js and Express', issuer: 'Coursera · NIIT', year: '2025' },
  { name: 'Deep Learning and Reinforcement Learning', issuer: 'Coursera · IBM', year: '2025' },
  { name: 'Exploratory Data Analysis for Machine Learning', issuer: 'Coursera · IBM', year: '2025' },
]
