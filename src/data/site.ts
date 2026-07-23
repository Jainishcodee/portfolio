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
    "I'm a Computer Science undergrad at Charusat University who spends most of his time shipping rather than theorising. Right now I write Flutter for a living — production modules for a B2B sales platform used by real field teams.",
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
/* Stats strip                                                         */
/* ------------------------------------------------------------------ */

export const stats = [
  { value: '2', label: 'Engineering internships' },
  { value: '15+', label: 'Repos shipped' },
  { value: '5', label: 'Languages in rotation' },
  { value: '9.33', label: 'Diploma GPA / 10' },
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
      'Shipping production modules for Salesgaatha, a field-sales platform for distributors and their outlet reps.',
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
  slug: string
  title: string
  blurb: string
  description: string
  year: string
  category: 'Web' | 'Mobile' | 'AI / Data' | 'Desktop'
  stack: string[]
  repo?: string
  live?: string
  featured?: boolean
  /** Short highlights shown when the row is expanded. */
  highlights: string[]
}

/** Offset-shadow colour behind each project card, keyed by category. */
export const categoryColor: Record<Project['category'], string> = {
  Web: 'bg-peri',
  Mobile: 'bg-lime',
  'AI / Data': 'bg-pink',
  Desktop: 'bg-blue',
}

export const projects: Project[] = [
  {
    slug: 'quickcourt',
    title: 'QuickCourt',
    blurb: 'Sports facility booking platform with three roles and a real money trail.',
    description:
      'A full-stack booking platform for local sports venues — badminton courts, turf grounds, tables. Players find and reserve slots, facility owners run their venues, admins approve what goes live. Built for the Odoo hackathon.',
    year: '2025',
    category: 'Web',
    stack: [
      'Next.js 15',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'NextAuth v5',
      'React Query',
      'Tailwind',
    ],
    repo: 'https://github.com/Jainishcodee/quickcourt',
    featured: true,
    highlights: [
      'Role-based access across users, facility owners and admins, enforced server-side.',
      'Court reservation with time-slot availability, blocking and booking history.',
      'Owner dashboard with earnings KPIs and booking trends; admin facility-approval workflow.',
      'Relational schema modelled in Prisma; auth via NextAuth v5.',
    ],
  },
  {
    slug: 'chakravyuh',
    title: 'Chakravyuh',
    blurb: 'Production Flutter app for running multi-phase team competitions.',
    description:
      'A competition management app with three distinct user roles and live score sync. Teams watch their standing update in real time, judges enter and verify scores, admins configure phases, games and advantages.',
    year: '2026',
    category: 'Mobile',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Firebase Auth', 'Cloud Firestore', 'Material 3'],
    repo: 'https://github.com/Jainishcodee/chakravyu-1.0',
    featured: true,
    highlights: [
      'Role-based auth — team, judge and admin — enforced through Firestore security rules.',
      'Real-time score sync via Firestore so standings update the moment a judge submits.',
      'Clean architecture: feature-based folders split into data, domain and presentation layers with a repository pattern.',
      'Dark Material 3 theme with a saffron accent and a reusable component set.',
    ],
  },
  {
    slug: 'gearguard',
    title: 'GearGuard',
    blurb: 'Asset & maintenance management system for companies with things that break.',
    description:
      'A maintenance management system that tracks a company’s assets — machines, vehicles, computers — and runs the maintenance requests raised against them, from ticket to resolution.',
    year: '2025',
    category: 'Web',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'shadcn/ui', 'Recharts', 'Tailwind'],
    repo: 'https://github.com/Jainishcodee/Gearguard',
    featured: true,
    highlights: [
      'Asset registry covering machines, vehicles and IT equipment with ownership and status.',
      'Maintenance request lifecycle with assignment and resolution tracking.',
      'Supabase auth and Postgres with SSR-safe session handling.',
      'Analytics views built on Recharts over the maintenance history.',
    ],
  },
  {
    slug: 'face-attendance',
    title: 'Face Recognition Attendance',
    blurb: 'Computer-vision attendance that removed the register entirely.',
    description:
      'An automated attendance system built during my SimpleMinds internship and taken further as a personal project. Faces in, timestamped records out — no roll call.',
    year: '2023',
    category: 'AI / Data',
    stack: ['Python', 'OpenCV', 'NumPy', 'Pandas', 'Machine Learning'],
    repo: 'https://github.com/Jainishcodee/face-detection-attendance-system',
    featured: true,
    highlights: [
      'Face encoding and matching pipeline in OpenCV supporting multi-user registration and live recognition.',
      'Attendance logs structured as timestamped Pandas DataFrames for reliable downstream reporting.',
      'Image preprocessing and feature extraction tuned to hold accuracy under varied lighting.',
    ],
  },
  {
    slug: 'ai-agents',
    title: 'AI Agents Lab',
    blurb: 'A personal workshop of voice assistants and autonomous helpers.',
    description:
      'An ongoing sandbox of Python agents. Jarvis is a voice-driven desktop assistant with an NLU layer and an orchestrator routing intents to sub-agents; Mingo is a lighter voice + reminders bot; plus smaller utilities for transcript analysis and media organisation.',
    year: '2026',
    category: 'AI / Data',
    stack: ['Python', 'NLU', 'Speech-to-text', 'Flutter (HUD)', 'CustomTkinter'],
    repo: 'https://github.com/Jainishcodee/AI-AGENTS',
    featured: true,
    highlights: [
      'Jarvis: intent classification (nlu.py) feeding an orchestrator that dispatches to specialised agents.',
      'Two front-ends — a CustomTkinter control panel and a heads-up display overlay.',
      'Mingo: voice loop with reminders and a scheduled task runner.',
      'Side utilities for audio transcript analysis and rule-based media renaming.',
    ],
  },
  {
    slug: 'leads-pipeline',
    title: 'Leads Pipeline',
    blurb: 'Kanban lead management with drag-and-drop stage progression.',
    description:
      'A lead management dashboard where sales stages are columns and leads are cards you drag between them. Built as a study in modular TypeScript architecture and tested component design.',
    year: '2025',
    category: 'Web',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'shadcn/ui', 'React Query', 'Vitest'],
    repo: 'https://github.com/Jainishcodee/Leads_pipeline',
    highlights: [
      'Drag-and-drop lead progression across pipeline stages with live status tracking.',
      'Modular TypeScript architecture with reusable shadcn/ui primitives.',
      'Unit-tested with Vitest; charts and reporting via Recharts.',
    ],
  },
  {
    slug: 'craftnest',
    title: 'CraftNest',
    blurb: 'Handmade goods marketplace with customer, vendor and admin roles.',
    description:
      'An online marketplace for artisanal products. Vendors list and manage their own catalog, customers browse and order, admins moderate — all on Supabase auth, database and storage.',
    year: '2025',
    category: 'Web',
    stack: ['TypeScript', 'React', 'Supabase', 'Postgres', 'Tailwind'],
    repo: 'https://github.com/Jainishcodee/CraftNest',
    highlights: [
      'Three-role model (customer, vendor, admin) enforced by Postgres row-level policies.',
      'Product catalog across categories with image storage on Supabase buckets.',
      'Full auth, database and object storage handled through a single Supabase backend.',
    ],
  },
  {
    slug: 'clinic-reports',
    title: 'Clinic Report Manager',
    blurb: 'Offline desktop app a diagnostic centre can actually run on one PC.',
    description:
      'A single-machine desktop app for clinics: pick a patient, choose a report type (MRI, CT, X-Ray, CBC, Lipid Profile), paste the findings, get a finished report you can preview, export to PDF or print. No server, no LAN database, no cloud.',
    year: '2026',
    category: 'Desktop',
    stack: ['Python', 'PySide6', 'SQLite', 'PDF export'],
    repo: 'https://github.com/Jainishcodee/NAHAR_REPORTS',
    highlights: [
      'Local SQLite store — patient records and reports never leave the machine.',
      'Configurable report types seeded on first launch.',
      'On-screen preview with PDF export and direct printing.',
    ],
  },
  {
    slug: 'vroomly',
    title: 'Vroomly',
    blurb: 'Minimalist car rental booking front-end on Supabase.',
    description:
      'A clean car rental site — browse the fleet, check availability, book. Deliberately small dependency surface: React, Supabase and not much else.',
    year: '2026',
    category: 'Web',
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'Tailwind'],
    repo: 'https://github.com/Jainishcodee/Vroomly_Car_Rental',
    highlights: [
      'Fleet browsing with availability and booking flow.',
      'Supabase for auth and persistence, no heavyweight state library.',
      'Minimalist UI focused on the shortest path to a booking.',
    ],
  },
  {
    slug: 'spotify-clone',
    title: 'Spotify Clone',
    blurb: 'A Flutter build of the Spotify experience, animations included.',
    description:
      'A full-featured music app UI in Flutter — home recommendations, genre search, library with tabs, premium comparison and a working player with controls, progress and album art.',
    year: '2026',
    category: 'Mobile',
    stack: ['Flutter', 'Dart', 'Material 3'],
    repo: 'https://github.com/Jainishcodee/Spotify-clone',
    highlights: [
      'Five screens: home, search, library, premium and the full-screen player.',
      'Material 3 dark theme tuned to Spotify’s brand palette.',
      'Fluid transitions and micro-interactions throughout.',
    ],
  },
  {
    slug: 'sm-mall',
    title: 'SM Mall',
    blurb: 'Flutter shopping app exploring catalog and cart patterns.',
    description:
      'A Flutter commerce app used as a testbed for catalog layout, cart state and checkout flow — the same patterns I later shipped in production at Ibamma.',
    year: '2026',
    category: 'Mobile',
    stack: ['Flutter', 'Dart'],
    repo: 'https://github.com/Jainishcodee/sm_mall',
    highlights: [
      'Product catalog with category browsing and detail views.',
      'Cart state management and checkout flow.',
    ],
  },
  {
    slug: 'weather-app',
    title: 'Weather App',
    blurb: 'Java desktop weather client — the one that started it.',
    description:
      'A Java desktop weather application with condition-based backgrounds, humidity and wind readouts. Early work, kept because it is where the habit began.',
    year: '2024',
    category: 'Desktop',
    stack: ['Java', 'Swing', 'REST API'],
    repo: 'https://github.com/Jainishcodee/Weather-app',
    highlights: [
      'Live weather via a public REST API.',
      'Condition-driven artwork — clear, clouds, rain, snow, haze, mist.',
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
