// All content below comes from "CV Radisav 2026.pdf". Keep it in sync with the CV.

export const personalInfo = {
  name: "Radisav Savkovic",
  role: "Senior Full-stack JavaScript Developer",
  location: "Aleksandrovac, Serbia",
  bio: "Full-stack JavaScript developer since 2017, building with React, Next.js and Node.js for enterprise clients like SAP, Neste and Tesco Bank — from design systems and system integrations to E2E test automation.",
  email: "rades12340@gmail.com",
  experienceSince: 2017,
};

export type SocialLink = { label: string; href: string };

/** Entries with an empty `href` are hidden on the site until filled in. */
export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/rades12340" },
  { label: "LinkedIn", href: "" }, // TODO: paste LinkedIn profile URL
  { label: "Upwork", href: "" }, // TODO: paste Upwork profile URL
];

export type SkillGroup = { category: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "HTML/CSS", "SCSS"],
  },
  {
    category: "Frontend & backend",
    items: [
      "React.js",
      "Next.js",
      "Vue.js",
      "Node.js",
      "Redux",
      "GraphQL",
      "REST",
      "AI",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS",
      "GCP",
      "DigitalOcean",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GitHub Actions",
      "GitHub Ops",
      "Terraform",
      "Ansible",
      "Jenkins",
    ],
  },
  {
    category: "Testing",
    items: ["Unit testing", "Integration testing", "Playwright"],
  },
  {
    category: "Data & platforms",
    items: [
      "SQL",
      "NoSQL",
      "Document DBs",
      "Vector DB",
      "Elasticsearch",
      "SAP BTP",
      "SAP services",
    ],
  },
  { category: "Ways of working", items: ["Agile/Scrum", "Kanban"] },
];

export const education = {
  school: "University of Belgrade, Faculty of Economics",
  years: "2009 – 2012",
};

export const languages = [
  { name: "Serbian", level: "C2 · Native" },
  { name: "English", level: "C1 · Advanced" },
];

export type Highlight = { title: string; body: string };

export type Role = {
  company: string;
  /** e.g. "Freelancer for RTECH" */
  context?: string;
  title: string;
  /** "YYYY-MM" */
  start: string;
  end: string;
  summary: string;
  tech: string[];
  highlights: Highlight[];
};

const rtechRealtimeHighlights: Highlight[] = [
  {
    title: "API modernization (REST → GraphQL)",
    body: "Refactored REST services into a GraphQL API for more efficient querying and less over-fetching.",
  },
  {
    title: "Database optimization (PostgreSQL)",
    body: "Improved performance and reliability through query optimization, indexing and schema improvements.",
  },
  {
    title: "Real-time geolocation & tracking",
    body: "Built continuous real-time tracking of users and buses for more accurate location-based services.",
  },
  {
    title: "Map integration & spatial visualization",
    body: "Integrated OpenMapTiles with React to show live bus locations, routes and users, with distance and arrival-time estimates to the nearest stations.",
  },
  {
    title: "Event streaming",
    body: "Used Apache Kafka to handle and persist streaming position data in scalable, fault-tolerant pipelines.",
  },
  {
    title: "Performance & scalability",
    body: "Kept the system responsive and consistent under high-frequency location updates.",
  },
  {
    title: "Cross-team collaboration",
    body: "Worked with backend engineers and B2B stakeholders to deliver real-time features within client constraints.",
  },
];

export const experience: Role[] = [
  {
    company: "SAP BTP",
    title: "Software Engineer · SAP BTP & Tooling Development",
    start: "2024-04",
    end: "2025-12",
    summary:
      "E2E automation, release safety and developer tooling across SAP BTP microservices.",
    tech: ["Node.js", "Playwright", "SAP BTP", "SAP BAS", "VS Code extensions"],
    highlights: [
      {
        title: "Production stability & QA",
        body: "Reduced production incidents by catching bottlenecks in critical user flows with automated E2E tests before release.",
      },
      {
        title: "Go/No-Go during code freeze",
        body: "Automation suites gave the team a reliable release signal, preventing costly reverts and keeping availability high.",
      },
      {
        title: "Staged rollouts & canary releases",
        body: "Verified integration stability for SaaS features rolled out to 10% of users first.",
      },
      {
        title: "Feature flags",
        body: "Implemented feature flags for safe A/B testing and gradual releases to specific user groups.",
      },
      {
        title: "Root cause analysis",
        body: "Investigated integration failures across Node.js/Playwright automation and the microservices themselves.",
      },
      {
        title: "Observability",
        body: "Added logging that simplified troubleshooting of inter-service communication in a distributed workflow system.",
      },
      {
        title: "Security & maintenance",
        body: "Patched vulnerable dependencies across multiple microservices by upgrading to stable, verified versions.",
      },
      {
        title: "VS Code extension for SAP BAS",
        body: "Worked with frontend, backend and DevOps teams to upgrade and extend a VS Code extension for SAP Business Application Studio across multiple repositories.",
      },
    ],
  },
  {
    company: "Neste SSP",
    title: "Full-Stack Developer · Web & Systems Integration",
    start: "2022-07",
    end: "2023-12",
    summary:
      "React frontends inside Drupal, plus a Node.js middle layer exchanging data with SAP.",
    tech: ["React", "Node.js", "Drupal", "SAP integration"],
    highlights: [
      {
        title: "Frontend & UI/UX",
        body: "Built responsive, high-performance React interfaces with designers across devices and screen sizes.",
      },
      {
        title: "CMS integration",
        body: "Integrated React components into the Drupal CMS with the Drupal team.",
      },
      {
        title: "Backend service architecture",
        body: "Developed Node.js services as a middle layer extending Drupal with custom logic and high-performance processing.",
      },
      {
        title: "Enterprise integration (SAP)",
        body: "Designed data exchange with SAP's technical team, keeping data consistent and synchronized in real time.",
      },
      {
        title: "Agile delivery",
        body: "Took part in sprint planning, stand-ups and retrospectives for timely delivery.",
      },
      {
        title: "Business alignment",
        body: "Acted as technical consultant to business stakeholders, translating needs into requirements and feasibility advice.",
      },
    ],
  },
  {
    company: "Tesco Bank",
    title: "Full-Stack Developer · React.js & Node.js",
    start: "2022-04",
    end: "2022-06",
    summary:
      "Internal insurance platform giving members discounted car, life, pet and travel insurance.",
    tech: ["React", "Node.js", "NGO framework", "PDF generation"],
    highlights: [
      {
        title: "Insurance platform",
        body: "Built personalized flows with a proprietary template-engine framework driven by customer data and product choice.",
      },
      {
        title: "Multi-product data modeling",
        body: "Extended the data model for car, life, pet and travel insurance, each with its own schema, validation and rules.",
      },
      {
        title: "Frontend customization",
        body: "Extended React view components where backend-driven configuration wasn't enough.",
      },
      {
        title: "Data integrity",
        body: "Validated end-to-end data flow so user and pre-populated data persisted correctly.",
      },
      {
        title: "Admin workflows",
        body: "Added system cues and structured outputs that helped operations teams process applications.",
      },
      {
        title: "PDF generation & design system",
        body: "Refactored the PDF module to match Tesco's unified design system across all product types.",
      },
      {
        title: "Dynamic workflows",
        body: "Worked in a configurable framework generating pages from user input and membership context.",
      },
      {
        title: "Agile & stakeholders",
        body: "Delivered in Scrum with analysts, DevOps and operations, translating product requirements into technical solutions.",
      },
    ],
  },
  {
    company: "Howdens Joinery",
    title: "Lead Frontend Developer · Angular Modernization & Design Systems",
    start: "2021-10",
    end: "2022-03",
    summary:
      "Led the Angular 4 → 13 rewrite of a kitchen-design platform and introduced its design system.",
    tech: ["Angular", "TypeScript", "Lerna", "Design systems"],
    highlights: [
      {
        title: "Frontend modernization",
        body: "Led the rewrite of a legacy Angular 4 app to Angular 13 with full feature parity, alongside the C# API modernization.",
      },
      {
        title: "Kitchen design platform",
        body: "Platform where designers create virtual layouts with precise measurements and trigger depot preparation and pickup.",
      },
      {
        title: "Design system",
        body: "Introduced a unified design system with designers, standardizing UI patterns and component reuse.",
      },
      {
        title: "Component architecture",
        body: "Refactored components to the new standards and modern Angular practices, cutting duplication.",
      },
      {
        title: "Monorepo & shared libraries",
        body: "Set up a Lerna monorepo so multiple projects could consume a versioned, shared UI library.",
      },
      {
        title: "Virtualized design engine",
        body: "Kept the frontend compatible with an internal engine generating virtual kitchens, accessed via secured jumpboxes.",
      },
      {
        title: "Notifications",
        body: "Integrated real-time notifications for order status, material availability and pickup readiness.",
      },
      {
        title: "Technical leadership",
        body: "Drove architecture decisions and coding standards as lead frontend engineer.",
      },
    ],
  },
  {
    company: "Xogito",
    context: "Freelancer for RTECH",
    title: "Frontend Developer · React.js & Scalable UI Systems",
    start: "2020-12",
    end: "2021-08",
    summary: "High-volume React product platform with 50,000+ products.",
    tech: ["React", "Context API", "MySQL", "i18n", "Bootstrap", "Swagger"],
    highlights: [
      {
        title: "High-volume product platform",
        body: "Built a React app displaying 50,000+ products from MySQL, focused on rendering performance and state management.",
      },
      {
        title: "State & components",
        body: "Modular components with React Context API for predictable data flow.",
      },
      {
        title: "Internationalization",
        body: "Added multi-language support and localization for users in different countries.",
      },
      {
        title: "Pixel-perfect UI",
        body: "Extended Bootstrap components to match a unified design system.",
      },
      {
        title: "API integration",
        body: "Integrated documented backend services using Swagger and Postman.",
      },
      {
        title: "Testing & CI/CD",
        body: "Contributed unit, functional and E2E tests within a gated CI/CD pipeline with code freezes and scheduled releases.",
      },
      {
        title: "Agile collaboration",
        body: "Presented work in sprint demos and aligned with backend and design on API contracts and UX.",
      },
    ],
  },
  {
    company: "GoldRush Money Transfer AS",
    context: "Freelancer for RTECH",
    title: "Frontend Developer · React.js & Scalable UI Systems",
    start: "2020-06",
    end: "2020-11",
    summary: "Payments, subscriptions and analytics dashboards.",
    tech: ["React", "Stripe", "PayPal", "D3.js"],
    highlights: [
      {
        title: "Payment gateways",
        body: "Integrated Stripe and PayPal for one-time payments and monthly/annual subscriptions.",
      },
      {
        title: "Subscription system",
        body: "Implemented multi-tier subscription logic with accurate entitlements and payment lifecycle handling.",
      },
      {
        title: "Payment notifications",
        body: "Real-time client notifications for payment success, failure, approval and rejection.",
      },
      {
        title: "UI/UX & motion",
        body: "Refined components and introduced motion design for smoother interactions.",
      },
      {
        title: "Admin dashboards",
        body: "Built D3.js dashboards for demographics, service usage and behavioral insights.",
      },
      {
        title: "Performance",
        body: "Optimized rendering of complex components with large datasets.",
      },
    ],
  },
  {
    company: "RTECH AS",
    context: "Freelancer",
    title: "Frontend Developer · React.js & Scalable UI Systems",
    start: "2019-09",
    end: "2020-04",
    summary: "Real-time bus and user tracking on live maps.",
    tech: ["React", "GraphQL", "PostgreSQL", "Apache Kafka", "OpenMapTiles"],
    highlights: rtechRealtimeHighlights,
  },
  {
    company: "RTECH AS",
    context: "Freelancer",
    title: "Frontend Developer · React.js & Scalable UI Systems",
    start: "2018-11",
    end: "2019-05",
    summary: "Real-time bus and user tracking on live maps.",
    tech: ["React", "GraphQL", "PostgreSQL", "Apache Kafka", "OpenMapTiles"],
    highlights: rtechRealtimeHighlights,
  },
  {
    company: "Upwork",
    context: "Independent freelance",
    title: "Web Developer · Remote",
    start: "2017-08",
    end: "2018-04",
    summary: "Freelance web development for remote clients.",
    tech: ["React", "GraphQL", "PostgreSQL", "Apache Kafka", "OpenMapTiles"],
    highlights: rtechRealtimeHighlights,
  },
];

export type Metric = { value: string; label: string };

export type FeaturedWork = {
  title: string;
  client: string;
  year: string;
  role: string;
  tagline: string;
  tech: string[];
  /** Only figures stated in the CV. */
  results: Metric[];
};

export const featuredWork: FeaturedWork[] = [
  {
    title: "Release safety for SAP BTP",
    client: "SAP BTP",
    year: "2024–2025",
    role: "Software Engineer",
    tagline:
      "Playwright E2E suites that became the team's Go/No-Go signal during code freezes, plus feature flags and canary rollouts.",
    tech: ["Node.js", "Playwright", "Feature flags"],
    results: [
      { value: "10%", label: "canary rollout" },
      { value: "Go/No-Go", label: "release signal" },
    ],
  },
  {
    title: "Angular modernization & design system",
    client: "Howdens Joinery",
    year: "2021–2022",
    role: "Lead Frontend Developer",
    tagline:
      "Led the rewrite of a kitchen-design platform and introduced a unified design system shared through a Lerna monorepo.",
    tech: ["Angular", "Lerna", "Design systems"],
    results: [{ value: "4 → 13", label: "Angular version" }],
  },
  {
    title: "Real-time bus tracking",
    client: "RTECH",
    year: "2019–2020",
    role: "Frontend Developer",
    tagline:
      "Live bus and user positions on OpenMapTiles maps with arrival estimates, streamed through Kafka over a GraphQL API.",
    tech: ["React", "GraphQL", "Kafka", "PostgreSQL"],
    results: [{ value: "REST → GraphQL", label: "API migration" }],
  },
];
