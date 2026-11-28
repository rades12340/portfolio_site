export const personalInfo = {
  name: "Radisav Savkovic",
  role: "Senior Software Engineer",
  location: "Remote · EU",
  bio: "I build web products end-to-end — from database schema to design system. I care about fast feedback loops, measurable outcomes, and code that other people can own.",
  email: "hello@radisav.dev",
  github: "https://github.com/radisav",
  linkedin: "https://linkedin.com/in/radisav",
};

export const skills = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "CSS/SASS", category: "Frontend" },
  { name: "GraphQL", category: "API" },
  { name: "PostgreSQL", category: "Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
];

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  team: string;
  tech: string[];
  link: string;
  image: string;
  problem: string;
  architecture: string;
  decisions: { title: string; body: string }[];
  results: Metric[];
};

export const projects: Project[] = [
  {
    slug: "ecosphere-dashboard",
    title: "EcoSphere Dashboard",
    tagline:
      "Real-time environmental monitoring for 1,200 sensor sites across three continents.",
    year: "2025",
    role: "Tech lead, full-stack",
    team: "2 engineers, 1 designer",
    tech: ["React", "D3.js", "Node.js", "InfluxDB", "TimescaleDB", "AWS"],
    link: "#",
    image: "/assets/hero.png",
    problem:
      "The incumbent tool rendered a 24-hour view in 11s and crashed on anything larger. Operators were exporting CSVs to Excel to answer basic questions. We needed sub-second interactive queries over billions of points, without rewriting the ingest pipeline.",
    architecture:
      "Downsampled continuous aggregates in TimescaleDB feed a thin GraphQL layer; the client pulls only what the viewport needs via a tile-based query. A worker warms common ranges so the p95 stays flat as data grows.",
    decisions: [
      {
        title: "Server-side aggregation over client-side crunching",
        body: "Every zoom level maps to a pre-rolled bucket. The browser never sees more than ~4k points at a time regardless of range.",
      },
      {
        title: "GraphQL at the edge, not REST",
        body: "A single typed query replaced four REST round-trips. Removed the custom data-stitching layer in the client entirely.",
      },
      {
        title: "Ship the migration behind a flag",
        body: "Dual-wrote for two weeks and shadow-compared results before cutting over. Zero user-visible regressions.",
      },
    ],
    results: [
      { value: "11s → 180ms", label: "p95 chart render" },
      { value: "−62%", label: "infra spend" },
      { value: "1.2k", label: "live sites" },
    ],
  },
  {
    slug: "nova-pay",
    title: "Nova Pay",
    tagline:
      "Low-latency payment gateway for a merchant network processing €40M/month.",
    year: "2024",
    role: "Senior full-stack",
    team: "4 engineers",
    tech: ["TypeScript", "Node.js", "Go", "PostgreSQL", "Redis", "Kafka"],
    link: "#",
    image: "/assets/hero.png",
    problem:
      "Checkout conversion was leaking at the auth step: 300–800ms of blocking fraud checks on the critical path. The product couldn't drop the checks, so we had to make them disappear from user time.",
    architecture:
      "Speculative authorization: the risk engine runs in parallel with the payment call, results reconcile in a Kafka stream, and a compensating action fires if the decision flips. Idempotent writes make retries cheap.",
    decisions: [
      {
        title: "Optimistic by default, correct by reconciliation",
        body: "Users see the success state on the fast path. The slow path only surfaces if risk disagrees — and only for the ~0.4% that does.",
      },
      {
        title: "Go for the hot path, TS for everything else",
        body: "The auth service is the only Go binary. The rest stayed in TS so the team could own it without a second language tax.",
      },
    ],
    results: [
      { value: "−71%", label: "checkout latency" },
      { value: "+3.1pp", label: "conversion" },
      { value: "99.98%", label: "monthly uptime" },
    ],
  },
  {
    slug: "starlight-ui",
    title: "Starlight UI",
    tagline:
      "Internal design system adopted by 14 product teams in its first year.",
    year: "2023",
    role: "Founding maintainer",
    team: "Solo, then 3",
    tech: ["React", "CSS Modules", "Storybook", "Playwright"],
    link: "#",
    image: "/assets/hero.png",
    problem:
      "Six product teams, six button components, zero shared accessibility baseline. The company shipped three accessibility regressions in a single quarter. A central team had tried once before and the library sat unused.",
    architecture:
      "Tokens-first, framework-second. Primitives in CSS, semantics on top, components thinnest. Visual regression gate on every PR so breakage is caught before a consumer notices.",
    decisions: [
      {
        title: "Adoption before features",
        body: "We shipped five components that replaced existing ones 1:1 before adding anything new. Teams migrated because it was easier than maintaining their own.",
      },
      {
        title: "No prop-sprawl, variants only",
        body: "If a component needed a sixth boolean prop, it became two components. Kept the API small enough to memorise.",
      },
      {
        title: "Docs are tests",
        body: "Every variant on the showcase page is rendered in CI. If the doc breaks, the PR fails.",
      },
    ],
    results: [
      { value: "14", label: "teams onboarded" },
      { value: "0", label: "a11y regressions in year 1" },
      { value: "−40%", label: "UI code per feature" },
    ],
  },
];

export const writing = [
  {
    title: "Server-side pagination is a lie you tell the database",
    date: "2026-09",
    href: "#",
  },
  {
    title: "Design systems adopted by force are design systems abandoned",
    date: "2026-04",
    href: "#",
  },
  {
    title: "A case for boring GraphQL",
    date: "2025-11",
    href: "#",
  },
];
