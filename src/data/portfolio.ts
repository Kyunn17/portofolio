/**
 * Single source of truth for site content.
 *
 * Text is taken verbatim from the Stitch "Editorial Developer Portfolio"
 * design. Items marked `// TODO(confirm)` have NOT been confirmed by Khairul —
 * replace or confirm them before publishing.
 */
import type { ComponentType } from 'react'
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiLaravel,
  SiPhp,
  SiPostgresql,
  SiGit,
  SiDatabricks,
  SiPython,
} from 'react-icons/si'

/* ------------------------------------------------------------------ */
/* Site / navigation                                                    */
/* ------------------------------------------------------------------ */

export const site = {
  name: 'Khairul Faridz',
  monogram: 'KF',
  availability: 'Open for work',
  email: 'arulxxds@gmail.com', // TODO(confirm) — placeholder address
  footer: {
    credit: 'Designed & built by Khairul Faridz.',
    meta: 'Single-page React oriented',
    year: 2026,
  },
} as const

/** Section order follows the project brief (Social before Certificates). */
export const sections = [
  { id: 'hero', label: 'Home', mobileLabel: 'Home' },
  { id: 'about', label: 'About', mobileLabel: 'About' },
  { id: 'projects', label: 'Works', mobileLabel: 'Works' },
  { id: 'stack', label: 'Stack', mobileLabel: 'Stack' },
  { id: 'gym', label: 'Beyond', mobileLabel: 'Beyond The Code' },
  { id: 'certificates', label: 'Certs', mobileLabel: 'Certifications' },
  { id: 'contact', label: 'Connect', mobileLabel: 'Connect' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const sectionIds = sections.map((s) => s.id)

/** "01", "02", … based on position in `sections`. */
export function sectionIndex(id: SectionId) {
  return String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0')
}

/* ------------------------------------------------------------------ */
/* Social                                                               */
/* ------------------------------------------------------------------ */

export type SocialKey = 'github' | 'linkedin' | 'instagram'

export const socials: { key: SocialKey; label: string; short: string; handle: string; href: string }[] = [
  { key: 'github', label: 'GitHub', short: 'GH', handle: '@kyunn17', href: 'https://github.com/Kyunn17' }, // TODO(confirm)
  { key: 'linkedin', label: 'LinkedIn', short: 'LN', handle: 'in/khairul-faridz', href: 'https://www.linkedin.com/in/khairul-faridz-7a59333a5/' }, // TODO(confirm)
  { key: 'instagram', label: 'Instagram', short: 'IG', handle: '@rullfridz', href: 'https://www.instagram.com/rullfridz/' }, // TODO(confirm)
]

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */

export const hero = {
  edition: 'Edition 2026',
  location: 'Est. Indonesia West Java',
  coordinates: "06°55'S 107°36'E",
  discipline: 'Creative Tech & Architecture',
  kicker: '[ Portfolio Archive / Index 01 ]',
  tagline: 'I build digital experiences.',
  intro:
    'A software engineer and creative technologist operating at the crossroads of robust architecture, modern design aesthetics, and interactive experimental frontends. Driven by precision, code craft, and expressive interfaces.',
  ticker: 'React / Next.js / Laravel / TS',
  style: 'Editorial minimalism',
}

/* ------------------------------------------------------------------ */
/* About                                                                */
/* ------------------------------------------------------------------ */

export const about = {
  role: 'Role: Full-stack & Creative Dev', // TODO(confirm)
  portrait: '/images/selfie.jpg',
  portraitCaption: 'Software Engineer & Creative Builder',
  quote:
    '"Building software isn\'t just writing syntax; it\'s sculpting frictionless utility into memorable human experiences."',
  paragraphs: [
    'I am Khairul Faridz, a software developer passionate about building reliable web systems, intuitive user interfaces, and engaging digital interactions. My foundation combines disciplined engineering with high design sensitivity.',
    'From architecting backend databases and API pipelines using Laravel, PostgreSQL, and Databricks to developing reactive, micro-animated client-side frontends in Next.js and TypeScript, I seek to eliminate the boundary between raw functionality and editorial aesthetics.',
  ],
  facts: [
    { label: 'Current focus', value: 'React, Next.js & Full-stack Architecture' },
    { label: 'Philosophy', value: 'Simplicity, High Performance, Intentional Design' },
  ],
  // TODO(confirm) — years and descriptions come from the Stitch mockup
  timeline: [
    {
      period: '2026 — Present',
      title: 'Full-Stack & Cloud Architecture',
      body: 'Expanding modern engineering with Next.js, TypeScript, scalable PostgreSQL, and data lake pipelines with Databricks.',
    },
    {
      period: '2022 — 2025',
      title: 'Backend Systems & Enterprise Web',
      body: 'Developing comprehensive web applications with PHP, Laravel frameworks, relational schema design, and modular REST APIs.',
    },
    {
      period: 'Genesis',
      title: 'First Line of Code',
      body: 'Started building interactive sites and programmatic scripts with HTML, CSS, JavaScript, and Python algorithms.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Projects                                                             */
/* ------------------------------------------------------------------ */

export type Project = {
  category: string
  title: string
  description: string
  features: string[]
  /** Render features in two columns (Stitch: projects 01 & 02). */
  featureColumns: 1 | 2
  stack: string
  contribution: string
  github: string
  live: string
  image: string
}

// Descriptions and contributions from confirmed project context
export const projects: Project[] = [
  {
    category: 'Web Development / Data Engineering',
    title: 'CSV Template Validation',
    description:
      'A configurable CSV validation platform that allows users to import templates, define validation rules, validate uploaded CSV files, and transfer valid data into Databricks.',
    features: [
      'Configurable CSV templates',
      'Column type, regex & null checks',
      'Cell & structure format auditor',
      'Databricks Volumes upload',
      'Row-by-row error indicators',
      'Real-time upload history logs',
    ],
    featureColumns: 2,
    stack: 'Next.js, TypeScript, Tailwind CSS, Databricks, REST API',
    contribution:
      'Architecture, dynamic schema validation engine, Databricks Volume ingestion pipeline, and batch status analytics.',
    github: 'https://github.com/Kyunn17/csv-template-validation',
    live: 'https://csv-template-validation.vercel.app/',
    image: '/images/csv-template.png',
  },
  {
    category: 'Full-Stack Development / Digital Health',
    title: 'LifeSync',
    description:
      'A digital health platform designed to help users organize health information and manage personal wellness activities through a unified interface.',
    features: [
      'Health dashboard & daily summary',
      'Wellness overview & schedule',
      'Biometric tracking interface',
      'Trend & rhythm visualization',
    ],
    featureColumns: 2,
    stack: 'React, Next.js, Tailwind CSS, REST API',
    contribution:
      'End-to-end full stack development, biometric visualization components, responsive wellness dashboard, and structured record storage.',
    github: 'https://github.com/Kyunn17/LifeSync',
    live: '#',
    image: '/images/LifeSync.png',
  },
  {
    category: 'Web Development',
    title: 'CritiPlay',
    description:
      'A web application built with Laravel and React, focusing on an interactive and structured user experience.',
    features: [
      'Interactive structured application workflow',
      'Laravel API endpoints & secure session handling',
      'Dynamic modular React UI components & state',
    ],
    featureColumns: 1,
    stack: 'Laravel, React, Tailwind CSS, PHP',
    contribution:
      'Early-stage frontend development, such as integrating endpoints into the frontend interface using data fetching.',
    github: 'https://github.com/SaktiArifDwiPutra/CritiPlay',
    live: 'https://critiplay.my.id',
    image: '/images/critiplay.png',
  },
  {
    category: 'Fullstack Development',
    title: 'Trainsmart-Tracker',
    description: ' gym training guide for beginners: from choosing the right split and building a weekly schedule to logging and reviewing progress TrainSmart started as a learning project to understand how a frontend and a backend talk to each other. The first version was a simple Push/Pull/Legs workout logger. After a full rebuild, it became an app that helps people who dont know how to plan their gym routine.',
    features: [
      'Smart split onboarding (Full Body, Upper/Lower, PPL)',
      'Drag-and-drop weekly schedule builder & auto-recommend',
      'Daily dashboard with Done & Skip session tracking',
      'Workout logger for weight, reps, RIR & rest timer',
      'Weekly volume, consistency & RIR evaluation',
      'Role-based access (User, Trainer, Admin)',
    ],
    featureColumns: 2,
    stack: 'Laravel, Next, Tailwind CSS',
    contribution: 'Full-stack implementation integrating Laravel REST backend with reactive modern React frontend and state management.',
    github: 'https://github.com/kyunn17/TrainSmart-Tracker',
    live: 'https://trainsmart-tracker.vercel.app/',
    image: '/images/trainsmart.png',
  }
]

/* ------------------------------------------------------------------ */
/* Tech stack & architectural tiers                                     */
/* ------------------------------------------------------------------ */

export type TechCluster = {
  tier: string
  tagline: string
  items: { name: string; note: string; icon: ComponentType<{ className?: string }> }[]
}

export const techClusters: TechCluster[] = [
  {
    tier: 'Frontend Architecture & Creative UI',
    tagline: 'Modern client-side layers with reactive state, strict typing, and fluid interaction.',
    items: [
      { name: 'React', note: 'Reactive component states', icon: SiReact },
      { name: 'Next.js', note: 'SSR & App Router framework', icon: SiNextdotjs },
      { name: 'TypeScript', note: 'Type-safe maintainability', icon: SiTypescript },
      { name: 'JavaScript', note: 'ESNext modern scripting', icon: SiJavascript },
      { name: 'CSS3 / Tailwind', note: 'Editorial layouts & design tokens', icon: SiTailwindcss },
      { name: 'HTML5', note: 'Semantic & accessible structure', icon: SiHtml5 },
    ],
  },
  {
    tier: 'Backend Architecture & Modular APIs',
    tagline: 'Robust MVC services, secured REST endpoints, and relational databases.',
    items: [
      { name: 'Laravel', note: 'Robust MVC backend platform', icon: SiLaravel },
      { name: 'PHP', note: 'Object-oriented server runtime', icon: SiPhp },
      { name: 'PostgreSQL', note: 'Relational data storage', icon: SiPostgresql },
      { name: 'Git', note: 'Branching & version control', icon: SiGit },
    ],
  },
  {
    tier: 'Data Systems & Lakehouse Pipelines',
    tagline: 'Automated ingestion pipelines, schema validation, and cloud analytics.',
    items: [
      { name: 'Databricks', note: 'Lakehouse analytics & ETL', icon: SiDatabricks },
      { name: 'Python', note: 'Scripting & automated pipelines', icon: SiPython },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Gym / Beyond the code                                                */
/* ------------------------------------------------------------------ */

export type BeyondModeKey = 'gym' | 'superman'

export type BeyondModeData = {
  key: BeyondModeKey
  buttonLabel: string
  lensTag: string
  quote: string
  baseImage: string
  revealImage: string
  revealAlt: string
  badge: string
  title: string
  subtitle: string
  paragraphs: string[]
  stats: { label: string; value: string; detail: string }[]
  tags: string[]
  pillars: { title: string; body: string }[]
}

export const gym = {
  quote: '"Discipline doesn\'t stop at the keyboard."',
  baseImage: '/images/portrait.jpg',
  revealImage: '/images/gym-reveal.jpg',
  badge: 'Physical Resilience & Code',
  title: 'Consistency as an Engineering Principle.',
  paragraphs: [
    'Writing resilient software and building physical conditioning stem from the exact same discipline: showing up every day, breaking complex goals into repeatable sets, and iterating under resistance.',
    'The gym is not a separate hobby; it is the cognitive reset that fuels clarity during demanding programming sprints, debugging sessions, and architectural design.',
  ],
  pillars: [
    {
      title: 'Progressive Overload',
      body: 'Continuously taking on tougher challenges, whether heavier sets or more intricate backend loads.',
    },
    { title: 'Form Over Ego', body: 'Clean structure and fundamentals always triumph over rushed, brittle execution.' },
    { title: 'Sustained Momentum', body: 'Results compound silently through unwavering daily execution.' },
  ],
  modes: {
    gym: {
      key: 'gym',
      buttonLabel: 'Gym Reveal',
      lensTag: 'FORM REVEAL',
      quote: '"Discipline doesn\'t stop at the keyboard."',
      baseImage: '/images/portrait.jpg',
      revealImage: '/images/gym-reveal.jpg',
      revealAlt: 'Khairul Faridz - Athletic Conditioning',
      badge: 'Physical Resilience & Code',
      title: 'Consistency as an Engineering Principle.',
      subtitle: 'Discipline forged through iron, applied to production software.',
      paragraphs: [
        'Writing resilient software and building physical conditioning stem from the exact same discipline: showing up every day, breaking complex goals into repeatable sets, and iterating under resistance.',
        'The gym is not a separate hobby; it is the cognitive reset that fuels clarity during demanding programming sprints, debugging sessions, and architectural design.',
      ],
      stats: [
        { label: 'EXECUTION CADENCE', value: '5 DAYS / WK', detail: 'Consistent resistance cycles' },
        { label: 'DISCIPLINE INDEX', value: '99.4%', detail: 'Daily unbroken regimen' },
        { label: 'FOCUS COEFFICIENT', value: '1.0 MAX', detail: 'Zero drift during sprints' },
      ],
      tags: ['Progressive Overload', 'Form Over Ego', 'Active Recovery', 'Cognitive Reset'],
      pillars: [
        {
          title: 'Progressive Overload',
          body: 'Continuously taking on tougher challenges, whether heavier sets or more intricate backend loads.',
        },
        {
          title: 'Form Over Ego',
          body: 'Clean structure and fundamentals always triumph over rushed, brittle execution.',
        },
        {
          title: 'Sustained Momentum',
          body: 'Results compound silently through unwavering daily execution.',
        },
      ],
    },
    superman: {
      key: 'superman',
      buttonLabel: 'Superman',
      lensTag: 'ALTER EGO',
      quote: '"Mild-mannered engineer by day—unstoppable builder after hours."',
      baseImage: '/images/portrait.jpg',
      revealImage: '/images/superman.jpg',
      revealAlt: 'Khairul Faridz - Superman Alter Ego',
      badge: 'Alter Ego & Creative Energy',
      title: 'Every Developer Needs an Alter Ego.',
      subtitle: 'Channeling superhero resolve to debug, build, and ship fearlessly.',
      paragraphs: [
        'Behind the clean architecture, strict TypeScript interfaces, and quiet focus lies a playful alter ego: taking the craft seriously without ever losing the spark of fun and curiosity.',
        'Suiting up is a reminder that building ambitious software requires boldness, relentless energy, and the willingness to leap into complex problems headfirst.',
      ],
      stats: [
        { label: 'PROBLEM RESOLUTION', value: 'SUPERHUMAN', detail: 'Decisive architectural fixes' },
        { label: 'RUNTIME STAMINA', value: 'PEAK OVERCLOCK', detail: 'End-to-end sprint shipping' },
        { label: 'BUG ELIMINATION', value: 'X-RAY PRECISION', detail: 'Zero tolerance for brittle bugs' },
      ],
      tags: ['Alter Ego Protocol', 'Cape & Momentum', 'Fearless Builds', 'Heroic Stamina'],
      pillars: [
        {
          title: 'Heroic Debugging',
          body: 'Stepping up under pressure when complex systems demand decisive problem-solving and clean fixes.',
        },
        {
          title: 'Dual Identity',
          body: 'Balancing disciplined analytical engineering with fearless creative experimentation.',
        },
        {
          title: 'Unbreakable Stamina',
          body: 'Channeling physical conditioning and high-spirited momentum straight into late-night shipping.',
        },
      ],
    },
  } satisfies Record<BeyondModeKey, BeyondModeData>,
}

/* ------------------------------------------------------------------ */
/* Contact                                                              */
/* ------------------------------------------------------------------ */

export const contact = {
  intro:
    'Interested in starting a project, discussing software engineering roles, or exploring creative digital collaborations? Reach out anytime.',
  availability: 'Available for Freelance & Full-time', // TODO(confirm)
  availabilityWindow: 'Q1 / Q2 2026', // TODO(confirm)
}

/* ------------------------------------------------------------------ */
/* Certificates                                                         */
/* ------------------------------------------------------------------ */

export type CertificateModule = {
  title: string
  duration: string
  summary: string
}

export type Certificate = {
  id: string
  credentialId: string
  title: string
  subtitle: string
  issuer: string
  partnerBadge: string
  issuedDate: string
  validUntil: string
  totalHours: string
  pageCount: number
  signatory: string
  pdfUrl: string
  verifyUrl: string
  description: string
  competencies: string[]
  modules: CertificateModule[]
}

export const certificates: Certificate[] = [
  {
    id: 'dicoding-js-basic',
    credentialId: '53XEMDKM9PRN',
    title: 'Belajar Dasar Pemrograman JavaScript',
    subtitle: 'Sertifikat Kompetensi Kelulusan — JavaScript Programming Fundamentals',
    issuer: 'Dicoding Indonesia',
    partnerBadge: 'AWS Validated Industry Standard',
    issuedDate: '18 November 2026',
    validUntil: '18 November 2029',
    totalHours: '46 Hours',
    pageCount: 3,
    signatory: 'Narenda Wicaksono (CEO, Dicoding Indonesia)',
    pdfUrl: '/pdf/certificate2.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/53XEMDKM9PRN',
    description:
      'Industry-standard competency certification validated by AWS for mastering JavaScript fundamentals for web and Node.js back-end development—covering ES modules, OOP, functional programming, asynchronous workflows, and tested code quality.',
    competencies: [
      'JavaScript & Node.js',
      'Data Structures (Map/Set)',
      'ECMAScript Modules',
      'OOP & Functional Paradigm',
      'Async / Promises / Await',
      'Code Quality & Testing',
    ],
    modules: [
      {
        title: '01. Persiapan Belajar',
        duration: '45m',
        summary: 'Course introduction, learning roadmap, and development setup.',
      },
      {
        title: '02. Gerbang Dunia JavaScript',
        duration: '1h 05m',
        summary: 'Running JavaScript locally across Browser, Node.js, Bun, and Deno runtimes.',
      },
      {
        title: '03. Mengarungi Lautan Sintaksis',
        duration: '2h 45m',
        summary: 'Variables, primitive/composite data types, operators, and clean code comments.',
      },
      {
        title: '04. Bermain dengan Function',
        duration: '2h 40m',
        summary: 'Abstracting reusable application logic with JavaScript functions.',
      },
      {
        title: '05. Bukan Sembarang Data',
        duration: '3h 05m',
        summary: 'Managing structured program state using Object, Array, Map, and Set.',
      },
      {
        title: '06. Sang Pengatur Program',
        duration: '2h 55m',
        summary: 'Conditionals, looping constructs, and structured error handling.',
      },
      {
        title: '07. Modularisasi Harmonis',
        duration: '2h 30m',
        summary: 'Splitting applications into maintainable files via ECMAScript Modules.',
      },
      {
        title: '08. Menyelami Dunia OOP',
        duration: '3h 40m',
        summary: 'Modeling real-world software problems with Object-Oriented Programming.',
      },
      {
        title: '09. Functional Programming',
        duration: '3h 40m',
        summary: 'Composing pure, predictable logic using Functional Programming paradigms.',
      },
      {
        title: '10. Asynchronous Process',
        duration: '3h 45m',
        summary: 'Handling asynchronous workflows with callbacks, Promises, and async-await.',
      },
      {
        title: '11. Code Quality',
        duration: '7h 25m',
        summary: 'Writing consistent, safe, and thoroughly tested production JavaScript.',
      },
    ],
  },
  {
    id: 'dicoding-data-viz',
    credentialId: 'RVZKMW19EXD5',
    title: 'Belajar Dasar Visualisasi Data',
    subtitle: 'Sertifikat Kompetensi Kelulusan — Data Visualization Fundamentals',
    issuer: 'Dicoding Indonesia',
    partnerBadge: 'Google Developers Authorized Training Partner',
    issuedDate: '10 November 2026',
    validUntil: '10 November 2029',
    totalHours: '16 Hours',
    pageCount: 2,
    signatory: 'Narenda Wicaksono (CEO, Dicoding Indonesia)',
    pdfUrl: '/pdf/certificate1.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/RVZKMW19EXD5',
    description:
      'Industry-standard competency certification in data processing and effective visual communication—covering spreadsheet data engineering, Gestalt design principles, preattentive attributes, and data storytelling for software developers.',
    competencies: [
      'Data Visualization',
      'Pre-Visualization Data Prep',
      'Gestalt Design Principles',
      'Preattentive Attributes',
      'Data Storytelling',
    ],
    modules: [
      {
        title: '01. Pendahuluan Visualisasi Data',
        duration: '1h 39m',
        summary: 'Core definitions, visualization media, analytical tooling, and data context.',
      },
      {
        title: '02. Persiapan Data Pra-Visualisasi',
        duration: '8h 14m',
        summary: 'Spreadsheet navigation, structured data cleansing, and analytical functions.',
      },
      {
        title: '03. Transformasi Data ke Visual',
        duration: '4h 29m',
        summary: 'Chart transformation, error prevention, documentation, Gestalt principles, and preattentive attributes.',
      },
      {
        title: '04. Implementasi & Evaluasi Akhir',
        duration: '1h 07m',
        summary: 'Data visualization in software engineering workflows and final competency examination.',
      },
    ],
  },
  {
    id: 'brin-industry-visit',
    credentialId: '519D4D132C',
    title: 'Kunjungan Industri — BRIN',
    subtitle: 'Sertifikat Implementasi Kurikulum Merdeka (Predikat: SANGAT BAIK)',
    issuer: 'SMK Negeri 4 Padalarang',
    partnerBadge: 'BSrE BSSN Electronic Signature',
    issuedDate: '12 Desember 2024',
    validUntil: 'Lifetime',
    totalHours: 'Industry Visit',
    pageCount: 1,
    signatory: 'Engkus Kusnadi (Kepala Sekolah) & Sendi Setia Permadie, S.Pd.',
    pdfUrl: '/pdf/certificate3.pdf',
    verifyUrl: 'https://sidebar.jabarprov.go.id/v/519D4D132C',
    description:
      'Official industrial visit certification to Badan Riset dan Inovasi Nasional (BRIN) as part of the Kurikulum Merdeka P5 Kebekerjaan program, awarded with a "SANGAT BAIK" (Very Good) predicate and digitally signed via BSrE BSSN.',
    competencies: [
      'Industry Exposure (BRIN)',
      'Kurikulum Merdeka (P5 Kebekerjaan)',
      'Workforce Readiness',
      'Research & Innovation Culture',
    ],
    modules: [
      {
        title: '01. Kunjungan Industri ke BRIN',
        duration: 'Field Visit',
        summary:
          'Direct industrial exposure to Badan Riset dan Inovasi Nasional (BRIN) research and innovation environments.',
      },
      {
        title: '02. Projek Penguatan Profil Pelajar Pancasila',
        duration: 'P5 Kebekerjaan',
        summary:
          'Implementation of Kurikulum Merdeka workforce readiness and professional character standards.',
      },
      {
        title: '03. Evaluasi & Sertifikasi Elektronik',
        duration: 'Sangat Baik',
        summary:
          'Completed with Predikat SANGAT BAIK; digitally signed via BSrE BSSN (No. 421.5/670/SMKN4-CADISDIKWIL.VI/X/2024).',
      },
    ],
  },
]

export const certificatesEmptyState = {
  title: 'More to come.',
  subtitle: 'Currently learning, building, and working towards new milestones.',
  body: 'This section is deliberately unpadded. As verified certifications and industry recognitions are completed, they will populate here.',
  inProgress: 'Next milestone in progress: Cloud Architecture & Data Systems',
}

/* ------------------------------------------------------------------ */
/* Spotify / Personal Soundtrack                                        */
/* ------------------------------------------------------------------ */

export const SPOTIFY_PLAYLIST_EMBED_URL =
  'https://open.spotify.com/embed/playlist/6gbM90LSYkIw28OmVBpHPE?utm_source=generator&si=abc179f8bea441f0'

export const spotifySection = {
  label: 'PERSONAL SOUNDTRACK / 001',
  title: 'ON REPEAT.',
  subtitle: 'A little collection of sounds that accompany my days.',
  note: 'Curated rotation for deep focus, late-night debugging, and architectural sprints.',
} as const
