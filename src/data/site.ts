/**
 * Everything about you. Edit this file to update the site — no component
 * changes needed.
 */

export const profile = {
  name: 'Jainish Shah',
  firstName: 'Jainish',
  role: 'Software Engineer',
  location: 'Surendranagar, Gujarat, India',
  timezone: 'IST · UTC+5:30',
  email: 'jainishshah796@gmail.com',
  phone: '+91 94083 62739',
  resumeUrl: '/Jainish-Shah-Resume.pdf',

  intro: [
    'I’m Jainish Shah, a Computer Science student at Charusat University in Gujarat. At Ibamma, I built Flutter features that field sales teams use to record visits, take orders and check their targets.',
    'My projects start with the work someone needs to do. For an event planner, that might mean showing a client how a venue will look and what the decorations will cost, all in the same conversation.',
    'I work across interface design, mobile and web development, databases and applied AI. I’m also open to internships and graduate engineering roles.',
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
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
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

export type Project = {
  title: string
  category: 'Web' | 'Mobile' | 'AI & Data' | 'Tools'
  blurb: string
  description?: string
  stack: string[]
  repo?: string
  live?: string
  image?: string
}

export const projects: Project[] = [
  {
    title: 'VRcam',
    category: 'Web',
    blurb: 'Plan event décor in 3D and price the materials as you go.',
    description:
      'Turn venue photos into a 3D space, arrange decorations and show clients a walkthrough with an itemized quote.',
    stack: ['Three.js', 'TypeScript', 'Computer vision'],
    repo: 'https://github.com/Jainishcodee/AI-Architectural-Reconstruction',
    image: 'vrcam',
    live: 'https://ai-architectural-reconstruction.pages.dev/',
  },
  {
    title: 'Jain Temples Abroad',
    category: 'Web',
    blurb: 'Explore Jain temples around the world in Gujarati.',
    description:
      'A photo gallery and interactive map connect each temple to its city and history. Visitors can browse by location or step through the collection.',
    stack: ['JavaScript', 'SVG', 'Gujarati'],
    repo: 'https://github.com/Jainishcodee/foreign-temples',
    image: 'temples',
    live: 'https://foreign-temples.jainish.workers.dev/',
  },
  {
    title: 'A Road’s Story',
    category: 'Web',
    blurb: 'An illustrated Gujarati story told in seven scenes.',
    description:
      'Scrolling takes readers along a road to the Uvvasaghara Parshwanath temple. Animated illustrations and Gujarati typography guide the story.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/Jainishcodee/Uvvasaghara-pasrhwa-nath',
    image: 'story',
    live: 'https://uvvasaghara-pasrhwa-nath.jainish.workers.dev/',
  },
  {
    title: 'Olympia 2K26',
    category: 'Web',
    blurb: 'Follow tournament schedules and live sports scores.',
    description:
      'An arena dashboard brings fixtures, match status and results together so spectators can follow multiple sports during a tournament.',
    stack: ['React', 'TypeScript', 'Firebase'],
    repo: 'https://github.com/Jainishcodee/Olympia-2k26',
    image: 'olympia-2k26',
  },
  {
    title: 'Mocha Pipeline',
    category: 'Web',
    blurb: 'See which sales leads need a follow-up today.',
    description:
      'The dashboard groups leads, overdue tasks and team workload in one view. Sales managers can move from an overview to individual lead details.',
    stack: ['React', 'TypeScript', 'Tailwind'],
    repo: 'https://github.com/Jainishcodee/mocha-pipeline',
    image: 'mocha',
  },
  {
    title: 'Pharos',
    category: 'AI & Data',
    blurb: 'Investigate drug safety signals across 20.7 million FDA reports.',
    description:
      'Our team built a tool for reviewing adverse event patterns, examining supporting evidence and checking regulatory submissions for missing sections.',
    stack: ['Python', 'FAERS', 'IBM Bob'],
    repo: 'https://github.com/Jainishcodee/Pharos',
    image: 'pharos-ai',
  },
  {
    title: 'Chakravyuh',
    category: 'Mobile',
    blurb: 'Run multi-round team competitions from a phone.',
    description:
      'Organizers can manage teams and rounds across activities including treasure hunts and escape rooms. The artwork here comes from the app’s game covers.',
    stack: ['Flutter', 'Dart'],
    repo: 'https://github.com/Jainishcodee/chakravyu-1.0',
    image: 'treasure-hunt',
  },
  {
    title: 'IndiaKart',
    category: 'AI & Data',
    blurb: 'Track online orders, returns and revenue over two years.',
    description:
      'Compare monthly sales across years, investigate why orders are returned and see how often customer groups come back.',
    stack: ['SQL', 'Analytics'],
    repo: 'https://github.com/Jainishcodee/India-E-kart-analysis',
    image: 'indiakart',
  },
  {
    title: 'NexaTel',
    category: 'AI & Data',
    blurb: 'Find where a telecom provider loses customers.',
    description:
      'Explore customer churn by tenure, region and network quality, then compare how different customer groups respond to retention campaigns.',
    stack: ['SQL', 'Analytics'],
    repo: 'https://github.com/Jainishcodee/NexaTel-analysis',
    image: 'nexatel',
  },
  {
    title: 'QuickCourt',
    category: 'Web',
    blurb: 'Find sports facilities and reserve court time.',
    stack: ['Next.js', 'PostgreSQL'],
    repo: 'https://github.com/Jainishcodee/quickcourt',
  },
  {
    title: 'Leads Pipeline',
    category: 'Web',
    blurb: 'Track potential customers through the sales process.',
    stack: ['React', 'Firebase'],
    repo: 'https://github.com/Jainishcodee/Leads_pipeline',
  },
  {
    title: 'GearGuard',
    category: 'Web',
    blurb: 'Connect equipment records with maintenance requests and technicians.',
    stack: ['TypeScript'],
    repo: 'https://github.com/Jainishcodee/Gearguard',
  },
  {
    title: 'CraftNest',
    category: 'Web',
    blurb: 'A handmade goods marketplace for shoppers and independent sellers.',
    stack: ['React', 'Supabase'],
    repo: 'https://github.com/Jainishcodee/CraftNest',
  },
  {
    title: 'Vroomly',
    category: 'Web',
    blurb: 'Browse rental cars and manage reservations.',
    stack: ['React', 'Supabase'],
    repo: 'https://github.com/Jainishcodee/Vroomly_Car_Rental',
  },
  {
    title: 'Paryushan Taskboard',
    category: 'Web',
    blurb: 'Organize preparation tasks for a community event.',
    stack: ['React', 'Vite'],
    repo: 'https://github.com/Jainishcodee/to-do-list',
  },
  {
    title: 'SM Mall',
    category: 'Mobile',
    blurb: 'Browse products and manage a shopping cart on mobile.',
    stack: ['Flutter'],
    repo: 'https://github.com/Jainishcodee/sm_mall',
  },
  {
    title: 'Spotify Mobile Clone',
    category: 'Mobile',
    blurb: 'A music app interface built in Flutter.',
    stack: ['Flutter'],
    repo: 'https://github.com/Jainishcodee/Spotify-clone',
  },
  {
    title: 'Salesgaatha Field Force',
    category: 'Mobile',
    blurb: 'Production work at Ibamma covering outlet visits, orders and sales targets.',
    stack: ['Flutter', 'Riverpod', 'Hive'],
  },
  {
    title: 'Concall Pulse',
    category: 'AI & Data',
    blurb: 'Monitor earnings calls from companies listed on the NSE and BSE.',
    stack: ['Python'],
    repo: 'https://github.com/Jainishcodee/concall-pulse',
  },
  {
    title: 'Government Scheme Assistant',
    category: 'AI & Data',
    blurb: 'Match eligibility criteria with government schemes.',
    stack: ['Python', 'NLP'],
    repo: 'https://github.com/Jainishcodee/Govscheme-Bot',
  },
  {
    title: 'Meta Ads Performance',
    category: 'AI & Data',
    blurb: 'Compare advertising performance across Instagram and Facebook.',
    stack: ['Power BI'],
    repo: 'https://github.com/Jainishcodee/MetaAdsPerformanceAnalysisDashboard',
  },
  {
    title: 'StreamFlix',
    category: 'AI & Data',
    blurb: 'Analyze streaming platform data from cleaning through reporting.',
    stack: ['SQL', 'Power BI'],
    repo: 'https://github.com/Jainishcodee/streamflixanalysis',
  },
  {
    title: 'Job Board Analysis',
    category: 'AI & Data',
    blurb: 'Compare recruiting sources by the hires they generate.',
    stack: ['Analytics'],
    repo: 'https://github.com/Jainishcodee/Job-board-application--Analysis',
  },
  {
    title: 'PrepBot',
    category: 'AI & Data',
    blurb: 'Ask questions about interview notes and see citations for the answers.',
    stack: ['Python', 'RAG'],
    repo: 'https://github.com/Jainishcodee/prepbot',
  },
  {
    title: 'Face Recognition Attendance',
    category: 'AI & Data',
    blurb: 'Log attendance with camera-based face recognition.',
    stack: ['Python', 'OpenCV'],
    repo: 'https://github.com/Jainishcodee/face-detection-attendance-system',
  },
  {
    title: 'Hospital Stay Prediction',
    category: 'AI & Data',
    blurb: 'Estimate the length of a hospital stay using regression models.',
    stack: ['Python', 'Machine learning'],
    repo: 'https://github.com/Jainishcodee/Hospital-length-of-stay-prediction',
  },
  {
    title: 'Energy Consumption Prediction',
    category: 'AI & Data',
    blurb: 'Forecast household appliance energy use.',
    stack: ['Deep learning'],
    repo: 'https://github.com/Jainishcodee/Energy-consumption-prediction',
  },
  {
    title: 'Machine Learning Coursework',
    category: 'AI & Data',
    blurb: 'A collection of machine learning exercises.',
    stack: ['Machine learning'],
    repo: 'https://github.com/Jainishcodee/ML',
  },
  {
    title: 'Clinic Report Manager',
    category: 'Tools',
    blurb: 'Create and manage diagnostic reports on a clinic computer.',
    stack: ['Python', 'PySide6'],
    repo: 'https://github.com/Jainishcodee/NAHAR_REPORTS',
  },
  {
    title: 'Weather App',
    category: 'Tools',
    blurb: 'Check current conditions in a Java desktop app.',
    stack: ['Java'],
    repo: 'https://github.com/Jainishcodee/Weather-app',
  },
  {
    title: 'CI/CD Practice',
    category: 'Tools',
    blurb: 'A small continuous integration and delivery exercise.',
    stack: ['CI/CD'],
    repo: 'https://github.com/Jainishcodee/simple-cicd-project',
  },
]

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
  {
    name: 'AWS Academy Graduate — Cloud Developing',
    issuer: 'AWS Training & Certification',
    year: '2025',
  },
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'Coursera · AWS', year: '2025' },
  {
    name: 'Building RESTful APIs Using Node.js and Express',
    issuer: 'Coursera · NIIT',
    year: '2025',
  },
  { name: 'Deep Learning and Reinforcement Learning', issuer: 'Coursera · IBM', year: '2025' },
  {
    name: 'Exploratory Data Analysis for Machine Learning',
    issuer: 'Coursera · IBM',
    year: '2025',
  },
]
