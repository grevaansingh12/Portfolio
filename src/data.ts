// Every fact on the site lives here, taken from Grevaan's résumé, LinkedIn and project notes.

export const person = {
  name: "Grevaan Singh",
  email: "singhgrevaan@yahoo.com",
  linkedin: "https://www.linkedin.com/in/grevaansingh",
  github: "https://github.com/grevaansingh12",
  resume: "Grevaan-Singh-Resume.pdf",
};

export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  status: "live" | "in-progress";
  oneLiner: string;
  tags: string[];
  shots: Shot[];
  proof?: string;
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "breach-cost-forecast",
    title: "Breach Cost Forecast",
    status: "live",
    oneLiner:
      "What a breach could cost a regional fintech this year, and which security controls pay for themselves.",
    tags: ["Cyber risk", "Finance", "Monte Carlo"],
    proof: "Five of the six controls pay for themselves. The $700K AI tool doesn't, and the model says so.",
    shots: [
      {
        src: "img/bcc-top.webp",
        alt: "Breach Cost Forecast: a plain-English summary of breach odds and losses above a loss-exceedance chart",
      },
      {
        src: "img/bcc-0.webp",
        alt: "Breach Cost Forecast: security controls ranked by net benefit and return on security investment",
      },
      {
        src: "img/bcc-brief.webp",
        alt: "Breach Cost Forecast: the one-page CFO brief",
      },
    ],
    live: "https://grevaansingh12.github.io/Breach-Cost-Calculator/",
    repo: "https://github.com/grevaansingh12/Breach-Cost-Calculator",
  },
  {
    slug: "kev-patch-prioritizer",
    title: "KEV Patch Prioritizer",
    status: "in-progress",
    oneLiner:
      "Which vulnerabilities to patch first, combining CISA's list of flaws attackers are actively exploiting (KEV) with FIRST.org's odds of exploitation (EPSS).",
    tags: ["Vulnerability management", "SOC"],
    shots: [],
  },
];

export const experience = [
  {
    org: "BAE Systems",
    role: "Finance Intern, Independent Cost Evaluation team",
    when: "Jun – Aug 2026",
    where: "Nashua, NH",
    detail:
      "Cost-estimate and basis-of-estimate reviews, risk assessments, and analysis of historical program data in Deltek Cobra. Reworked 5+ team templates and processes.",
  },
  {
    org: "La Hacienda Del Rio",
    role: "Financial Analyst",
    when: "2022 – present",
    where: "Nashua, NH",
    detail:
      "Reconciliations, monthly and quarterly tax filings, QuickBooks reporting, and payroll for 20+ staff.",
  },
  {
    org: "JRBA Services",
    role: "Assistant Financial Analyst",
    when: "May – Sep 2024",
    where: "Remote",
    detail: "Cash flow statements and projections, liquidity flags, and budget-to-actual variance analysis.",
  },
];

export type Role = {
  title: string;
  org: string;
  when: string;
  points: string[];
  initials: string;
};

export const leadership: Role[] = [
  {
    title: "President",
    org: "Bentley Cybersecurity Club",
    when: "Sep 2025 – Aug 2026",
    initials: "CC",
    points: [
      "Led 60+ members and the executive board, working with faculty to set the club's direction.",
      "Ran CTFs, the analyst program and 3+ industry speaker events.",
      "Connected members with internships and 5+ certifications.",
    ],
  },
  {
    title: "Cyber Analyst",
    org: "Bentley Cybersecurity Club",
    when: "Jan – Aug 2025",
    initials: "CA",
    points: [
      "Tracked emerging threats and breach reports for members.",
      "Wrote threat and news articles for the club and LinkedIn, explaining incidents for general readers.",
      "Peer-reviewed 10+ fellow analysts' papers.",
    ],
  },
  {
    title: "Senior Vice President",
    org: "Delta Sigma Pi, Lambda Tau chapter",
    when: "Apr – Nov 2025",
    initials: "ΔΣΠ",
    points: [
      "Led 8 chapter recruitment initiatives.",
      "Ran logistics for events serving 150+ attendees, including the banquet and professional workshops.",
      "Advised on long-term policy as a member of the executive committee.",
    ],
  },
  {
    title: "Empower Program Mentee",
    org: "Grant Thornton",
    when: "May – Jun 2025",
    initials: "GT",
    points: [
      "Presented insights to 260+ participants, including senior associates and managers.",
      "Explored audit, consulting and advisory paths through workshops and one-on-one mentoring.",
    ],
  },
];

export type Cert = {
  name: string;
  issuer: string;
  when: string;
  mark: string;
  inProgress?: boolean;
  kind: "cert" | "course" | "program";
};

export const certs: Cert[] = [
  { kind: "cert", name: "Security+ (SY0-701)", issuer: "CompTIA", when: "In progress", mark: "S+", inProgress: true },
  { kind: "cert", name: "Designer Core", issuer: "Alteryx", when: "Oct 2025", mark: "AX" },
  { kind: "course", name: "Introduction to Cybersecurity", issuer: "Cisco", when: "May 2025", mark: "CI" },
  { kind: "course", name: "Cybersecurity for Business", issuer: "EC-Council", when: "Oct 2024", mark: "EC" },
  { kind: "course", name: "Market Concepts, Finance Fundamentals & ESG", issuer: "Bloomberg", when: "Jan 2025", mark: "BMC" },
  { kind: "program", name: "Cyber Job Simulation", issuer: "Deloitte Australia · Forage", when: "Jun 2025", mark: "DL" },
  { kind: "program", name: "Internal Audit Job Simulation", issuer: "Goldman Sachs · Forage", when: "Jun 2025", mark: "IA" },
  { kind: "program", name: "Expedition EY, Advanced", issuer: "EY", when: "Feb – May 2025", mark: "EY" },
];
