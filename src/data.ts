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
    slug: "risk-register",
    title: "Risk Register + Heat Map",
    status: "live",
    oneLiner:
      "A cyber risk register for the same fintech: every risk scored before and after controls, priced in dollars, and held to the board's risk appetite.",
    tags: ["GRC", "Risk management", "NIST CSF 2.0"],
    proof: "Controls cut expected loss from $17.6M to $5.9M a year, yet five risks still sit above appetite, and one has no decision.",
    shots: [
      {
        src: "img/rr-top.webp",
        alt: "Risk Register: a 5×5 heat map with red-pencil arrows from each risk's score before controls to its score now, beside the risks above appetite",
      },
      {
        src: "img/rr-editor.webp",
        alt: "Risk Register: a risk's likelihood and impact before controls, now and at target, with its expected loss per year in dollars",
      },
      {
        src: "img/rr-report.webp",
        alt: "Risk Register: the one-page risk committee report",
      },
    ],
    live: "https://grevaansingh12.github.io/Risk-Register-Heat-Map/",
    repo: "https://github.com/grevaansingh12/Risk-Register-Heat-Map",
  },
  {
    slug: "kev-patch-prioritizer",
    title: "KEV Patch Prioritizer",
    status: "live",
    oneLiner:
      "Which vulnerabilities to patch first, combining CISA's list of flaws attackers are actively exploiting (KEV) with FIRST.org's odds of exploitation (EPSS).",
    tags: ["Vulnerability management", "SOC", "Live data"],
    proof: "357 of CISA's 1,810 exploited flaws rank Critical. Each score breaks down into the points behind it, ready to paste into a remediation ticket.",
    shots: [
      {
        src: "img/kev-top.webp",
        alt: "KEV Patch Prioritizer: CISA's 1,810 actively exploited vulnerabilities, each with a 0 to 100 priority score and tier, above search and filters",
      },
      {
        src: "img/kev-drawer.webp",
        alt: "KEV Patch Prioritizer: the Log4j vulnerability's detail drawer, breaking its score of 80 into exploit likelihood and ransomware points",
      },
      {
        src: "img/kev-about.webp",
        alt: "KEV Patch Prioritizer: the methodology page, with the scoring formula and a live worked example for the top-ranked vulnerability",
      },
    ],
    live: "https://kev-patch-prioritizer.lovable.app",
    repo: "https://github.com/grevaansingh12/KEV-Patch-Prioritizer",
  },
];

export type Logo = { src: string; w: number; h: number };

// Organisation logos, backgrounds removed, shown small beside the organisation's name.
export const logos = {
  alteryx: { src: "img/logos/alteryx.webp", w: 118, h: 120 },
  bae: { src: "img/logos/bae.webp", w: 773, h: 120 },
  bcc: { src: "img/logos/bcc.webp", w: 124, h: 120 },
  bentley: { src: "img/logos/bentley.webp", w: 82, h: 120 },
  bloomberg: { src: "img/logos/bloomberg.webp", w: 120, h: 120 },
  cisco: { src: "img/logos/cisco.webp", w: 227, h: 120 },
  comptia: { src: "img/logos/comptia-secplus.webp", w: 144, h: 120 },
  deloitte: { src: "img/logos/deloitte.webp", w: 632, h: 120 },
  dsp: { src: "img/logos/dsp.webp", w: 120, h: 120 },
  ecCouncil: { src: "img/logos/ec-council.webp", w: 538, h: 107 },
  ey: { src: "img/logos/ey.webp", w: 118, h: 120 },
  github: { src: "img/logos/github.webp", w: 123, h: 120 },
  goldman: { src: "img/logos/goldman-sachs.webp", w: 286, h: 120 },
  grantThornton: { src: "img/logos/grant-thornton.webp", w: 122, h: 120 },
  hacienda: { src: "img/logos/hacienda.webp", w: 187, h: 120 },
  jrba: { src: "img/logos/jrba.webp", w: 120, h: 120 },
  linkedin: { src: "img/logos/linkedin.webp", w: 119, h: 120 },
} satisfies Record<string, Logo>;

export const experience = [
  {
    org: "BAE Systems",
    logo: logos.bae,
    role: "Finance Intern, Independent Cost Evaluation team",
    when: "Jun – Aug 2026",
    where: "Nashua, NH",
    detail:
      "Cost-estimate and basis-of-estimate reviews, risk assessments, and analysis of historical program data in Deltek Cobra. Reworked 5+ team templates and processes.",
  },
  {
    org: "La Hacienda Del Rio",
    logo: logos.hacienda,
    role: "Financial Analyst",
    when: "2022 – present",
    where: "Nashua, NH",
    detail:
      "Reconciliations, monthly and quarterly tax filings, QuickBooks reporting, and payroll for 20+ staff.",
  },
  {
    org: "JRBA Services",
    logo: logos.jrba,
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
  logo: Logo;
  /** Event photo. pos frames Grevaan in the tall desktop slot, posMobile in the short phone strip. */
  photo?: { src: string; w: number; h: number; alt: string; pos: string; posMobile: string };
};

export const leadership: Role[] = [
  {
    title: "President",
    org: "Bentley Cybersecurity Club",
    logo: logos.bcc,
    photo: {
      src: "img/leadership/president.webp",
      w: 1100,
      h: 733,
      alt: "Grevaan presenting the Bentley Cybersecurity Club's mission to members",
      pos: "60% 50%",
      posMobile: "50% 28%",
    },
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
    logo: logos.bcc,
    photo: {
      src: "img/leadership/cyber-analyst.webp",
      w: 825,
      h: 1100,
      alt: "Grevaan with fellow Bentley Cybersecurity Club members beside a Cynomi banner",
      pos: "15% 50%",
      posMobile: "50% 29%",
    },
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
    logo: logos.dsp,
    photo: {
      src: "img/leadership/dsp-svp.webp",
      w: 1100,
      h: 733,
      alt: "Grevaan speaking to a crowd of students at Delta Sigma Pi's info session",
      pos: "76% 50%",
      posMobile: "50% 0%",
    },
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
    logo: logos.grantThornton,
    photo: {
      src: "img/leadership/gt-empower.webp",
      w: 733,
      h: 568,
      alt: "Grevaan, in a red tie, with other students at a networking event",
      pos: "63% 50%",
      posMobile: "50% 0%",
    },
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
  logo: Logo;
  inProgress?: boolean;
  kind: "cert" | "course" | "program";
};

export const certs: Cert[] = [
  { kind: "cert", name: "Security+ (SY0-701)", issuer: "CompTIA", when: "In progress", mark: "S+", logo: logos.comptia, inProgress: true },
  { kind: "cert", name: "Designer Core", issuer: "Alteryx", when: "Oct 2025", mark: "AX", logo: logos.alteryx },
  { kind: "course", name: "Introduction to Cybersecurity", issuer: "Cisco", when: "May 2025", mark: "CI", logo: logos.cisco },
  { kind: "course", name: "Cybersecurity for Business", issuer: "EC-Council", when: "Oct 2024", mark: "EC", logo: logos.ecCouncil },
  { kind: "course", name: "Market Concepts, Finance Fundamentals & ESG", issuer: "Bloomberg", when: "Jan 2025", mark: "BMC", logo: logos.bloomberg },
  { kind: "program", name: "Cyber Job Simulation", issuer: "Deloitte Australia · Forage", when: "Jun 2025", mark: "DL", logo: logos.deloitte },
  { kind: "program", name: "Internal Audit Job Simulation", issuer: "Goldman Sachs · Forage", when: "Jun 2025", mark: "IA", logo: logos.goldman },
  { kind: "program", name: "Expedition EY, Advanced", issuer: "EY", when: "Feb – May 2025", mark: "EY", logo: logos.ey },
];
