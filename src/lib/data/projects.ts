export type LighthouseScore = {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  note?: string;
};

export type HighlightBlock = {
  headline: string;
  description: string;
  bullets: string[];
  mediaType?: 'image' | 'video';
  mediaSrc?: string;
  mediaAlt?: string;
};

export type BuildSummary = {
  tech: string;
  cms?: string;
  scope?: string;
};

export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  name: string;
  subtitle?: string;
  short_description: string;
  subhead?: string;
  year: number;
  url: string;
  urlLabel: string;
  image: string; // card only — path relative to /static
  slug: string;
  techStack: string[];
  chips?: string[];
  links?: ProjectLink[];
  highlights?: HighlightBlock[];
  buildSummary?: BuildSummary;
  outcomes?: LighthouseScore;
  role?: string;
  content: string; // HTML content fallback
};

export const projects: Project[] = [
  {
    name: "Cracel Type Foundry",
    subtitle: "website & catalogue",
    short_description:
      "A Lisbon-based type foundry website presenting original typefaces, detailed specimen previews, and brand narrative through a clean, typography-driven design.",
    subhead:
      "A typography-driven foundry site for browsing retail fonts, testing type in-browser, and exploring the studio's work and services.",
    year: 2024,
    url: "https://craceltype.com",
    urlLabel: "Live",
    image: "/images/projects/cracel-landing.png",
    slug: "cracel-type",
    techStack: [],
    chips: ["Responsive", "SEO-ready", "Custom typography UI", "Fontdue CMS"],
    links: [
      { label: "Live site", url: "https://craceltype.com" },
    ],
    highlights: [
      {
        headline: "Landing page that foregrounds the type",
        description:
          "A focused, typography-first landing page that introduces the foundry and guides visitors straight into exploring typefaces and specimens—minimal, legible, and brand-consistent.",
        bullets: [
          "Clear hierarchy built around type",
          "Strong first-screen message + direct paths into catalogue",
          "Smooth, restrained motion that supports reading",
        ],
      },
      {
        headline: "SEO-ready structure for catalogue pages",
        description:
          "Built with crawlable, indexable pages and clean content structure so each typeface and content page can surface independently in search and share previews.",
        bullets: [
          "Lighthouse SEO: 91",
          "Consistent semantic headings and page templates",
          "Metadata and social previews per page",
        ],
      },
      {
        headline: "Mobile-first browsing without losing typographic clarity",
        description:
          "Layouts and components adapt cleanly across breakpoints, with touch-friendly controls and specimens that stay readable on small screens.",
        bullets: [
          "Navigation and spacing tuned for touch",
          "Specimens reflow without breaking hierarchy",
          "Accessibility maintained across layouts (100)",
        ],
      },
      {
        headline: "Custom typography components for exploration",
        description:
          "A set of bespoke components designed for type: specimens, presentation modules, and interactions that make fonts easier to evaluate quickly.",
        bullets: [
          "Reusable specimen modules (consistent presentation)",
          "Interactive type exploration patterns",
          "Vanilla JS UI where it made sense (lightweight)",
        ],
      },
      {
        headline: "Catalogue managed in Fontdue CMS",
        description:
          "Typeface data and content are managed in Fontdue, keeping updates fast and reducing manual site edits when releases change or new specimens are added.",
        bullets: [
          "CMS as source of truth for catalogue entries",
          "Pages generated from structured font data",
          "Stable templates for consistent releases",
        ],
      },
    ],
    buildSummary: {
      tech: "Python + Flask + Vanilla JS",
      cms: "Fontdue",
      scope: "End-to-end website implementation",
    },
    outcomes: {
      performance: 77,
      accessibility: 100,
      bestPractices: 77,
      seo: 91,
      note: "Scores vary by device/network.",
    },
    role: "Sole developer — end-to-end implementation",
    content: "",
  },
  {
    name: "Project Two",
    short_description:
      "A short description of what this project does and why it matters.",
    year: 2023,
    url: "https://github.com/hugofvs",
    urlLabel: "GitHub",
    image: "/images/projects/project-two.jpg",
    slug: "project-two",
    techStack: [],
    content: "",
  },
  {
    name: "Project Three",
    short_description:
      "A short description of what this project does and why it matters.",
    year: 2022,
    url: "https://example.com",
    urlLabel: "Live",
    image: "/images/projects/project-three.jpg",
    slug: "project-three",
    techStack: [],
    content: "",
  },
];
