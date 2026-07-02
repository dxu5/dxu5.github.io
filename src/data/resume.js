// All site content in one place. Source of truth: derek_xu_resume_updated_2026.pdf
// (team size and lead tenure updated per Derek: 8 engineers, 2+ years in role;
//  research experience intentionally omitted per Derek)

export const LINKS = {
  email: 'derek.j.xu@gmail.com',
  github: 'https://github.com/dxu5',
  linkedin: 'https://www.linkedin.com/in/derek-jinxiao-xu/',
  resume: 'DerekXu_Resume.pdf',
  dlack: 'https://github.com/dxu5/dlack',
  ectc: 'https://github.com/dxu5/ECTC2021-website',
}

export const SUMMARY = {
  eyebrow: 'Bloomberg LP · Market Monitors & Platform · New York',
  deck: 'Coaching engineers, driving cross-team delivery, and watching the markets in real time.',
  body: `Engineering team lead at Bloomberg LP — the manager of the 8-engineer Market
Monitors & Platform team for the past two years. I coach and grow engineers through
design, delivery, and ownership; drive large cross-team initiatives through technology
working groups; and translate complex technical strategy into reliable execution on
systems the markets watch all day.`,
}

export const STATS = [
  { label: 'Team size', value: 8, decimals: 0, suffix: '' },
  { label: 'Years as lead', value: 2, decimals: 0, suffix: '+' },
  { label: 'Years at Bloomberg', value: 5.5, decimals: 1, suffix: '' },
  { label: 'Engineers mentored', value: 50, decimals: 0, suffix: '+' },
]

export const TICKER = [
  { t: 'Team', v: '8 engineers' },
  { t: 'DES function', v: '2M+ hits a day' },
  { t: 'MOSB + WB monitors', v: '1M+ users a day' },
  { t: 'CRPR redesign', v: '+50% performance' },
  { t: 'Ticket bot', v: '1,000+ hours saved' },
  { t: 'Ticket bot', v: 'adopted by 50+ teams' },
  { t: 'FIUI testing', v: '100+ scheduled tests' },
  { t: 'Linux migration', v: '+50% processing speed' },
  { t: 'Mentees', v: '50+ engineers' },
]

// Career chapters (rendered as the "road so far" table of contents)
export const CHAPTERS = [
  { year: '2016', label: 'Brown University', detail: 'BSc with Honors — Biology / Biotechnology' },
  { year: '2019', label: 'Full-Stack @ Brown', detail: 'ECTC conference app; led a team of four' },
  { year: '2021', label: 'Bloomberg · Engineer', detail: 'DES & monitor screens — 2M+ hits a day' },
  { year: '2024', label: 'Bloomberg · Team lead', detail: 'Market Monitors & Platform' },
  { year: 'Now', label: 'Leading 8 engineers', detail: 'Coaching, delivery, cross-team initiatives' },
]

export const EXPERIENCE = [
  {
    code: 'BBG-LEAD',
    current: true,
    role: 'Software Engineer Team Lead',
    org: 'Bloomberg LP',
    loc: 'New York, NY',
    dates: 'May 2024 – Present',
    bullets: [
      'Lead the Market Monitors and Platform team of <m>8 engineers</m>, coaching them through design, delivery, and ownership of monitoring and platform systems.',
      'Drive large cross-team initiatives beyond direct team boundaries — aligning technical direction, milestones, and execution across partner teams.',
      'Mentor engineers through architecture reviews, project planning, and growth conversations — <m>50+ mentored to date</m> — while leading organization-wide technical initiatives through technology working groups.',
    ],
  },
  {
    code: 'BBG-SWE',
    role: 'Software Engineer',
    org: 'Bloomberg LP',
    loc: 'New York, NY',
    dates: 'Jan 2021 – May 2024',
    bullets: [
      'Created a Python ticket-managing bot automating re-bucketing, alarming, and consolidation — saving <m>1,000+ hours</m> of manual intervention and onboarded by <m>50+ teams</m>.',
      'Selected for the ENG Champions program as a Technical Representative — advocating, pioneering, and upholding the newest technologies available to all engineers.',
      'Redesigned the corporate ratings (CRPR) function used by thousands to view ratings on all bonds — <m>+30% visibility</m>, <m>+50% performance</m>.',
      'Implemented the Description (DES) function — a suite of screens with <m>2M+ hits per day</m>, the highest-hit pages on the terminal.',
      'Enhanced and implemented monitoring functions (MOSB & WB) serving <m>1M+ users per day</m>, using Spark, Cassandra, and Kafka to stream real-time bond purchasing data.',
      'Migrated multiple C++ and Python back-end services to Linux, increasing processing speed by <m>50%+</m>.',
      'Mentored <m>5+ engineers</m> with extensive training, project design, and career roadmaps to jumpstart their careers.',
      'Developed FIUI, an automated UI testing tool in TypeScript and Python, running <m>100+ scheduled tests</m> for the terminal across departments.',
    ],
  },
  {
    code: 'FSB-DEV',
    role: 'Full-Stack Software Engineer',
    org: 'Full-Stack @ Brown',
    loc: 'Providence, RI',
    dates: 'Mar 2019 – Jan 2021',
    link: { label: 'ECTC 2021 ↗', href: '__ECTC__' },
    bullets: [
      'Created the web application for the 2021 East Coast Taiko Conference using React, Redux, HTML, CSS, and JavaScript.',
      'Managed a team of four and reduced signup and operational overhead by <m>90%+</m> by adding specific libraries to reduce collision.',
      'Organized Hack @ Home, a virtual hackathon for students at Brown, increasing overall participation by <m>50%</m>.',
    ],
  },
]

export const PROJECTS = [
  {
    code: '01',
    name: 'Dlack',
    sub: 'Slack, rebuilt in 10 days',
    href: '__DLACK__',
    linkLabel: 'GitHub ↗',
    bullets: [
      'React/Redux frontend with a Rails/PostgreSQL backend, modeled after Slack and built within 10 days.',
      'Rich text editing and WebSockets via React Quill and Action Cable for seamless real-time messaging.',
      'Backend optimized for scalability, with reusable modal components to process data efficiently.',
      'Secure user authentication and application-wide CRUD for channels and messages.',
    ],
    chips: ['React', 'Redux', 'Rails', 'PostgreSQL', 'Action Cable'],
  },
  {
    code: '02',
    name: 'Graph Algorithm Visualizer',
    sub: 'PageRank & Prim–Jarnik MST',
    href: '__GITHUB__',
    linkLabel: 'More on GitHub ↗',
    bullets: [
      'Visualizes Google’s PageRank algorithm and the Prim–Jarnik minimum spanning tree algorithm.',
      'Reformulated PageRank to parse nodes and rank pages containing misinformation lower.',
      'Added support for finding minimum spanning trees of unconnected graphs.',
    ],
    chips: ['PageRank', 'Prim–Jarnik', 'MST', 'Graph theory'],
  },
]

export const SKILLS = [
  {
    group: 'Languages',
    items: ['Python', 'C++', 'Java', 'SQL', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    group: 'Platform & data systems',
    items: ['Apache Spark', 'Apache Cassandra', 'Kafka', 'Node.js', 'Express', 'Comdb2', 'MongoDB', 'GitHub'],
  },
  {
    group: 'Data analysis',
    items: ['SQL', 'Excel', 'Python — processing, modeling, analysis'],
  },
  {
    group: 'Spoken',
    items: ['English — native', 'Mandarin — fluent', 'Spanish — conversational'],
  },
]

export const EDUCATION = [
  {
    school: 'Georgia Institute of Technology',
    loc: 'OMSCS · Online',
    dates: 'In progress',
    degree: 'MS in Computer Science · Artificial Intelligence specialization',
    note: 'Pursued part-time alongside full-time work at Bloomberg — graduate coursework in artificial intelligence, machine learning, and deep learning.',
    rows: [
      {
        label: 'Specialization coursework',
        chips: [
          'CS 6515 · Graduate Algorithms',
          'CS 6601 · Artificial Intelligence',
          'CS 7641 · Machine Learning',
          'CS 7643 · Deep Learning',
        ],
      },
    ],
  },
  {
    school: 'Brown University',
    loc: 'Providence, RI',
    dates: 'Aug 2016 – May 2020',
    degree: 'BSc with Honors · Biology / Biotechnology',
    rows: [
      {
        label: 'Honors & awards',
        accent: true,
        chips: ['Sigma Xi National Honors Association', 'Dean Marjorie Thompson Senior Prize'],
      },
      {
        label: 'Relevant coursework',
        chips: ['CSCI0160 · Algorithms & Data Structures', 'CSCI0020 · The Digital World'],
      },
    ],
  },
]

// resolve placeholder hrefs
for (const e of EXPERIENCE) {
  if (e.link) e.link.href = LINKS.ectc
}
PROJECTS[0].href = LINKS.dlack
PROJECTS[1].href = LINKS.github
