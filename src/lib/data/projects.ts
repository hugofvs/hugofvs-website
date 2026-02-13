export type Project = {
  name: string;
  short_description: string;
  year: number;
  url: string;
  urlLabel: string;
  image: string; // card only — path relative to /static
  slug: string;
  techStack: string[];
  content: string; // HTML content for the detail page
};

export const projects: Project[] = [
  {
    name: "Cracel Type",
    short_description:
      "Cracel Type is a Lisbon-based type foundry website presenting original typefaces, detailed specimen previews, and brand narrative through a clean, typography-driven design.",
    year: 2024,
    url: "https://craceltype.com",
    urlLabel: "Live",
    image: "/images/projects/cracel-landing.png",
    slug: "cracel-type",
    techStack: [
      "Python",
      "Flask",
      "HTML5",
      "CSS3",
      "Vanilla JS",
      "Fontdue (integration)",
    ],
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
