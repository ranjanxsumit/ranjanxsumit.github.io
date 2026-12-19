export const profile = {
  name: 'Sumit Ranjan',
  role: 'AI/ML Engineer 1',
  company: 'AMD',
  location: 'Hyderabad, India',
  email: 'ranjanxsumit@gmail.com',
  github: 'https://github.com/ranjanxsumit',
  linkedin: 'https://www.linkedin.com/in/ranjanxsumit/',
  x: 'https://x.com/ranjanxsumit',
  photo: 'sumit.jpg',
  resume: 'Sumit_Ranjan_Resume.pdf',
  headline: 'I work alongside enterprise teams, understand what slows them down, and build software that gives them their time back.',
  intro:
    "I'm an AI/ML Engineer at AMD. I collaborate with enterprise network, security and operations teams, observe the challenges each domain faces day to day, and focus on one problem at a time where software can make the biggest difference to their day. Then I address it through software engineering: structured data, reliable services and jobs, ML models and AI agents that remove the manual work instead of just reporting on it.",
  flow: [
    { label: 'Observe', hint: 'Collect telemetry, logs and the toil teams live with' },
    { label: 'Analyse', hint: 'Anomaly detection, forecasting and health scoring' },
    { label: 'Act', hint: 'Evidence-backed fixes with a human in the loop' },
    { label: 'Automate with agents', hint: 'AI agents that keep it fixed, safely' },
  ],
  focus: ['Agentic AI', 'LLMs & tool calling', 'Anomaly detection', 'Time-series forecasting', 'Predictive analytics', 'Human-in-the-loop AI'],
}

export const stats = [
  { value: '1,100+', label: 'commits in a year on one platform' },
  { value: '350K+', label: 'lines of code merged' },
  { value: '250+', label: 'pull requests merged' },
  { value: '4', label: 'product areas taken from idea to production' },
]

export const workProcess = [
  {
    step: 'Observe the domain',
    body: 'I work alongside the teams doing the job, from network and security to operations, and study their incidents, tickets, morning checklists and side spreadsheets. Wherever someone compensates by hand for missing software, there is a problem to engineer away.',
  },
  {
    step: 'Focus on one problem at a time',
    body: 'Together with the team, I weigh each problem by the hours it costs, the operational risk and whether trustworthy data exists, then focus on the one where software can help most. We agree what \u201csolved\u201d means before any code is written.',
  },
  {
    step: 'Architect the solution',
    body: 'I write the design doc first: data model, job topology, failure modes, the safety model, and where ML models or LLM agents add value versus deterministic rules, with vendor-neutral seams so one design covers the whole fleet.',
  },
  {
    step: 'Ship it and own it',
    body: 'I build every layer end to end, roll out behind feature flags, and watch it in production. Monitoring the feature is part of the feature.',
  },
]

export const principles = [
  { title: 'Read freely, change with consent', body: 'Agents gather evidence on their own. Every change to the network waits for an explicit human Yes.' },
  { title: 'Evidence over guesses', body: 'Stored data is a lead. Live reads from the device are the evidence an answer rests on.' },
  { title: 'Systems should report on themselves', body: 'Jobs, pipelines and data quality get the same monitoring as the network they describe.' },
  { title: 'Design once, cover every vendor', body: 'Abstractions over vendor CLIs and data sources mean one workflow covers a mixed fleet.' },
]

export const mentoring = {
  title: 'Learning together with colleagues and interns',
  body: "I'm always happy to pair with colleagues and interns, and I learn as much from those conversations as they do. One idea we keep coming back to: a dashboard earns its place only when it helps someone fix the problem. What matters is taking the manual work off people\u2019s plates with a structured solution.",
  points: [
    'Start from the work a team does by hand every day.',
    'Agree together on what \u201csolved\u201d looks like before writing code.',
    'Build the foundations first: clean data, reliable jobs and safe automation. Add a view where it helps someone act.',
    'Check afterwards that the manual work actually went away.',
  ],
}

export type Feature = { title: string; body: string; tags: string[] }

export type Pillar = {
  title: string
  gap: string
  useCase: string
  features: Feature[]
}

export const amd = {
  company: 'AMD',
  role: 'AI/ML Engineer 1',
  period: 'Nov 2025 — Present',
  location: 'Hyderabad, India',
  summary:
    'On an enterprise network observability platform, a Python and React system with a fleet of background jobs and AI services, I own four product areas: I identified the gap, defined the use case, wrote the design and shipped each one to production.',
  contribution: {
    caption: 'My contribution to the platform and its deployment repository since December 2025',
    metrics: [
      { value: '1,100+', label: 'commits' },
      { value: '250+', label: 'merged PRs' },
      { value: '350K+', label: 'lines of code added' },
      { value: '2,100+', label: 'files touched' },
    ],
    languages: [
      { name: 'Python', share: 61, color: '#7cf5c4' },
      { name: 'JavaScript / React', share: 36, color: '#8b9cff' },
      { name: 'SQL', share: 2, color: '#f9c74f' },
      { name: 'YAML', share: 1, color: '#ff8fab' },
    ],
  },
  pillars: [
    {
      title: 'A platform that catches its own failures',
      gap: 'Dashboards were only as good as the jobs feeding them, yet a silent job failure or a slowly degrading circuit surfaced only when someone noticed stale numbers or a site went down.',
      useCase: 'Make the platform report on itself, and flag degrading trends while there is still time to act.',
      features: [
        {
          title: 'Live jobs health view',
          body: 'A per-domain pipeline status board that answers at a glance whether each producer ran as often as it should have today and, if not, which runs failed and why, with per-item error capture and a seven-day lookback.',
          tags: ['Observability', 'Pipelines', 'Error capture'],
        },
        {
          title: 'Platform health trends',
          body: 'A health view of the platform itself with scrollable 30- and 90-day trends, so regressions in data freshness or job reliability show up as a line going the wrong way, not a surprise.',
          tags: ['SRE', 'Time series', 'React'],
        },
        {
          title: 'Anomaly detection and forecasting',
          body: 'Hourly anomaly detection on firewall throughput against statistical baselines, with thresholds operators tune at runtime, plus time-series forecasting and live intraday health scores for circuits and interfaces built on p95 utilisation and outage penalties across 1-, 7- and 30-day windows.',
          tags: ['Anomaly detection', 'Forecasting', 'Python'],
        },
        {
          title: 'Data quality guardrails',
          body: 'Surfaces monitored devices the inventory sync cannot place, circuits missing interface mappings and every correction in an audit history, so bad inputs are fixed at the source instead of skewing every report downstream.',
          tags: ['Data quality', 'Auditing'],
        },
      ],
    },
    {
      title: 'Agentic AI for network engineers',
      gap: 'Troubleshooting meant many terminals, vendor-specific CLI syntax and copying output between tools, which locked out anyone who was not a CLI expert. A failover test needed several engineers on a bridge call.',
      useCase: 'Put an agent between the engineer and the network that understands plain English, gathers evidence across devices and sites, and proposes the fix, but never acts unsupervised.',
      features: [
        {
          title: 'Natural-language device CLI',
          body: 'Network users ask questions in plain English inside a browser SSH workspace. The assistant turns them into vendor-correct commands, runs show commands directly, asks before any change, blocks destructive commands, and works across many devices at once.',
          tags: ['LLM agents', 'NL → CLI', 'SSH'],
        },
        {
          title: 'Live troubleshooting across sites',
          body: 'One chat that investigates a single site or the whole fleet: it checks circuits on their mapped interfaces, reads device logs and configuration history, and finds firewalls by name or serial number, citing live evidence for every conclusion.',
          tags: ['Tool calling', 'Multi-site', 'Trust checks'],
        },
        {
          title: 'Agentic WAN failover',
          body: 'Plans and runs primary-to-backup failover across MPLS and Internet links with a Yes at every step, waits for routing to converge, verifies the result with a health check and files a report card in the audit history.',
          tags: ['Agentic workflows', 'Safety', 'Automation'],
        },
        {
          title: 'Guardrails and cost control',
          body: 'Conversations that survive dropped connections, stop-and-queue while the agent is busy, per-environment rate limits, and token usage shown per answer against an hourly budget.',
          tags: ['LLMOps', 'Rate limits', 'UX'],
        },
      ],
    },
    {
      title: 'Seeing the network as it really is',
      gap: 'Topology lived in people\u2019s heads and outdated diagrams, and WAN health was checked by logging into routers one site at a time, so problems hid between checks.',
      useCase: 'Draw the network from what devices report right now, and score every site continuously with one engine that understands every vendor.',
      features: [
        {
          title: 'Fleet-wide WAN health engine',
          body: 'Reads routers from five vendors in parallel, scores every circuit and point-to-point link, re-checks a site automatically when one of its circuits goes down, and writes an AI summary and comparison for each report.',
          tags: ['Python', 'Concurrency', 'Parsing'],
        },
        {
          title: 'Site topology',
          body: 'Site maps built from neighbour discovery and routing data: point-to-point link types per site, a zone-anchored firewall view and interface deep links that jump straight to utilisation.',
          tags: ['Graphs', 'LLDP', 'React'],
        },
        {
          title: 'Device topology and upgrade plans',
          body: 'Per-device topology views, patch plans and upgrade plans that the model drafts and the platform verifies with deterministic checks before an engineer sees them, plus a connected-devices tree under each diagram.',
          tags: ['LLM + rules', 'Verification', 'Diagrams'],
        },
      ],
    },
    {
      title: 'Network security and compliance',
      gap: 'Firewall rule reviews, configuration audits and quarter-end health reports were spreadsheet exercises that took days and went stale the moment they were finished.',
      useCase: 'Make security posture and compliance continuously visible, and turn findings straight into tickets instead of reports someone has to read.',
      features: [
        {
          title: 'Firewall visibility',
          body: 'Resource and interface utilisation by security zone, NAT policies with hit-count trends and change history, and neighbour data on every firewall page, synced from the central firewall manager on a schedule.',
          tags: ['Network security', 'NAT', 'Cron jobs'],
        },
        {
          title: 'Configuration compliance',
          body: 'Database-backed compliance templates for multiple vendors with admin editing, on-demand scans, a scheduled full-fleet scan, SSH fallback when the config backup is missing, and optional config signatures.',
          tags: ['Compliance', 'Multi-vendor', 'Scanning'],
        },
        {
          title: 'Automated health reporting',
          body: 'Quarter-end and daily network health reports emailed on schedule, which open incident tickets for unhealthy sites automatically and say so in the email.',
          tags: ['Reporting', 'ITSM', 'Automation'],
        },
      ],
    },
  ] as Pillar[],
  stack: ['Python', 'FastAPI', 'Flask', 'React', 'TypeScript', 'MySQL', 'Redis', 'Dremio', 'Kubernetes', 'LLMs'],
}

export const earlier = [
  {
    company: 'CodeRoofs IT Solutions',
    role: 'Full Stack Developer Intern',
    period: 'Oct — Nov 2025',
    location: 'Kurukshetra, India',
    summary:
      'Built backend logic and responsive UIs, debugged across the stack, and applied sound API design, modular architecture and error handling to ship production-ready features.',
    stack: ['Node.js', 'Express', 'React', 'REST APIs'],
  },
]

export type Project = {
  name: string
  blurb: string
  points: string[]
  tags: string[]
  image: string
  repo: string
  live?: string
}

const gh = (repo: string) => `https://github.com/ranjanxsumit/${repo}`

export const projects: Project[] = [
  {
    name: 'AI Interview Assistant',
    blurb: 'A timed, full-stack interview simulator with AI-generated questions and an interviewer dashboard.',
    points: [
      'Parses PDF and DOCX resumes in the browser and fills in missing contact details conversationally',
      'Gemini generates graded questions; answers are scored and summarised with strengths and gaps',
      'Sessions persist locally, so a refresh or closed tab never loses progress',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Gemini'],
    image: 'projects/ai-interview-assistant.png',
    repo: gh('ai-interview-assistant'),
    live: 'https://ai-interview-assistant-867g.onrender.com',
  },
  {
    name: 'Samwaad',
    blurb: 'Real-time chat with presence and WebRTC audio and video calling.',
    points: [
      'One-to-one messaging and online presence over Socket.io',
      'WebRTC calls with signalling and ICE candidate handling',
      'Protected REST APIs for users and messages with Express and Mongoose',
    ],
    tags: ['React', 'Node.js', 'Socket.io', 'WebRTC', 'MongoDB'],
    image: 'projects/prod-samwaad.png',
    repo: gh('prod-samwaad'),
    live: 'https://prod-samwaad.onrender.com/',
  },
  {
    name: 'Collaborative Whiteboard',
    blurb: 'A shared canvas where everyone in a room draws together in real time.',
    points: [
      'Incremental stroke streaming and live cursor presence',
      'Room history persisted in MongoDB, with inactive rooms cleaned up after 24 hours',
    ],
    tags: ['MERN', 'Socket.io', 'Canvas'],
    image: 'projects/whiteboard-collab.png',
    repo: gh('whiteboard-collab'),
    live: 'https://whiteboard-collab-jzqq.onrender.com',
  },
  {
    name: 'Futures Order Bot',
    blurb: 'A command-line and Streamlit trading assistant for the Binance Futures testnet.',
    points: [
      'Validated market and limit orders plus a TWAP strategy that slices large orders',
      'Structured rotating logs and a dashboard with market sentiment and trade statistics',
    ],
    tags: ['Python', 'Streamlit', 'REST'],
    image: 'projects/sumit_ranjan-binance-bot.png',
    repo: gh('sumit_ranjan-binance-bot'),
  },
  {
    name: 'ClipTrim',
    blurb: 'Upload, preview, trim and download videos in the browser.',
    points: ['Drag-and-drop uploads with Multer', 'FFmpeg does the cutting on the server'],
    tags: ['React', 'Express', 'FFmpeg'],
    image: 'projects/cliptrim.png',
    repo: gh('cliptrim'),
    live: 'https://cliptrim-frontend.onrender.com',
  },
  {
    name: 'Real-Time Polling',
    blurb: 'A polling API where results update live for everyone viewing a poll.',
    points: ['Users, polls and votes modelled in PostgreSQL with Prisma', 'Clients join a poll room and receive results as votes land'],
    tags: ['TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Socket.io'],
    image: 'projects/pooling-vote.png',
    repo: gh('pooling-vote'),
  },
]

export const moreProjects = [
  { name: 'ChildMind Community Forum', note: 'Student community portal with tagged discussions', tags: ['React', 'Node.js', 'MongoDB'], repo: gh('community-forum'), live: 'https://childmind-monitor.netlify.app/' },
  { name: 'Make-Job', note: 'Admin app for creating and managing job postings', tags: ['React', 'TypeScript', 'Tailwind'], repo: gh('make-job'), live: 'https://make-job.onrender.com' },
  { name: 'MAUSAM', note: 'Weather lookup with a liquid-glass UI on Open-Meteo', tags: ['React', 'Tailwind'], repo: gh('weather-check'), live: 'https://weather-check-z2zh.onrender.com' },
  { name: 'Video Converter API', note: 'Flask API converting 20+ formats with FFmpeg', tags: ['Python', 'Flask', 'FFmpeg'], repo: gh('video-converter') },
  { name: 'School Directory', note: 'Add and browse schools with image uploads', tags: ['Next.js', 'MySQL'], repo: gh('SCHOOL-PROJECT'), live: 'https://school-project-chln.onrender.com/' },
  { name: 'Online Quiz', note: 'Full-stack timed trivia quiz', tags: ['JavaScript', 'Node.js'], repo: gh('online-quiz-application'), live: 'https://online-quiz-application-front.onrender.com' },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'C++', 'Java', 'SQL'] },
  { group: 'Backend & web', items: ['FastAPI', 'Flask', 'Node.js', 'Express', 'React', 'Next.js', 'Socket.io', 'WebRTC'] },
  { group: 'AI & ML', items: ['Agentic workflows', 'LLM tool calling', 'NL → CLI', 'Anomaly detection', 'Forecasting', 'Prompt design'] },
  { group: 'Networking & security', items: ['Multi-vendor CLI', 'SSH automation', 'BGP · VRF · HSRP', 'SD-WAN & failover', 'Firewall policy & NAT', 'Config compliance'] },
  { group: 'Data & observability', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Dremio', 'Health scoring', 'Job monitoring'] },
  { group: 'DevOps', items: ['Docker', 'Kubernetes', 'CronJobs', 'GitHub Actions', 'AWS', 'Google Cloud', 'Linux'] },
]

export const education = [
  {
    school: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya',
    degree: 'B.Tech, Computer Science Engineering',
    detail: 'CGPA 7.62 · Operating Systems, DSA, DBMS, Design and Analysis of Algorithms',
    period: '2021 — 2025',
    location: 'Bhopal',
  },
  {
    school: 'S.A.D.N Convent School',
    degree: 'Class XII, Mathematics',
    detail: '76%',
    period: '2019 — 2021',
    location: 'Sheikhpura',
  },
]

const fcc = (slug: string) => `https://www.freecodecamp.org/certification/ranjanxsumit/${slug}`

export const certificates = [
  { name: 'JavaScript Algorithms & Data Structures', url: fcc('javascript-algorithms-and-data-structures') },
  { name: 'Responsive Web Design', url: fcc('responsive-web-design') },
  { name: 'Front-End Development Libraries', url: fcc('front-end-development-libraries') },
  { name: 'Back-End Development & APIs', url: fcc('back-end-development-and-apis') },
  { name: 'Data Visualization', url: fcc('data-visualization') },
  { name: 'Machine Learning with Python', url: fcc('machine-learning-with-python-v7') },
]
