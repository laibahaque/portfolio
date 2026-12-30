import type { Project } from "@/data/projects";

export type IdeFileId = "home" | "projects" | "about" | "stack" | "experience" | "education" | "achievements" | "contact";

export type IdeFile = {
  id: IdeFileId;
  fileName: string;
  sectionId: string;
  label: string;
  folder: string;
  summary: string;
  source: (project?: Project) => string[];
};

export const ideFiles: IdeFile[] = [
  {
    id: "home",
    fileName: "home.tsx",
    sectionId: "hero",
    label: "Home",
    folder: "src / app",
    summary: "Identity, introduction, and the first paths into the portfolio.",
    source: () => [
      'import { Hero } from "@/components/home/Hero";',
      "",
      "export default function Home() {",
      "  return (",
      '    <Hero name="Laiba Haque" role="Full Stack Developer" />',
      "  );",
      "}",
    ],
  },
  {
    id: "projects",
    fileName: "projects.tsx",
    sectionId: "projects",
    label: "Projects",
    folder: "src / app",
    summary: "Selected work, project details, and links to the complete archive.",
    source: (project) => [
      'import { ProjectFan } from "@/components/home/ProjectFan";',
      "",
      "export const selectedProject = {",
      `  title: "${project?.title ?? "Select a project card"}",`,
      `  category: "${project?.category ?? "Web"}",`,
      `  stack: [${(project?.stack ?? ["React", "TypeScript", "Node.js"]).map((item) => `"${item}"`).join(", ")}],`,
      `  route: "/projects/${project?.slug ?? "project-slug"}",`,
      "};",
    ],
  },
  {
    id: "about",
    fileName: "about.tsx",
    sectionId: "about",
    label: "About",
    folder: "src / app",
    summary: "Background, working interests, and the kind of software Laiba wants to build.",
    source: () => [
      'import { aboutMe } from "@/data/profile";',
      "",
      "export const developer = {",
      '  name: "Laiba Haque",',
      '  location: "Karachi, Pakistan",',
      '  focus: ["web games", "full-stack systems", "AI agents"],',
      "  story: aboutMe.careerGoals,",
      "};",
    ],
  },
  {
    id: "stack",
    fileName: "stack.ts",
    sectionId: "skills",
    label: "Skills",
    folder: "src / data",
    summary: "Frontend, backend, and workflow tools grouped by the layer they support.",
    source: () => [
      'import { skillGroups } from "@/data/skills";',
      "",
      "export const stack = {",
      '  frontend: ["JavaScript", "React", "Three.js", "CSS"],',
      '  backend: ["Node.js", "Express", "Java", "Python"],',
      '  data: ["PostgreSQL", "MySQL", "MongoDB"],',
      '  tooling: ["Git", "GitHub", "VS Code", "Cursor"],',
      "};",
    ],
  },
  {
    id: "experience",
    fileName: "experience.ts",
    sectionId: "experience",
    label: "Experience",
    folder: "src / data",
    summary: "Roles, dates, teams, and progression from internship to junior developer.",
    source: () => [
      'import { experience } from "@/data/experience";',
      "",
      "export const currentRole = experience[0];",
      'currentRole.role; // "Junior Game Developer"',
      'currentRole.company; // "Techversol"',
      'currentRole.end; // "Present"',
    ],
  },
  {
    id: "education",
    fileName: "education.ts",
    sectionId: "education",
    label: "Education",
    folder: "src / data",
    summary: "Current degree, prior diploma, and supporting certifications.",
    source: () => [
      'import { education } from "@/data/education";',
      'import { certifications } from "@/data/certifications";',
      "",
      "export const currentStudy = {",
      '  degree: "BS Computer Science",',
      '  institution: "University of Karachi",',
      '  status: "In progress",',
      "  certifications,",
      "};",
    ],
  },
  {
    id: "achievements",
    fileName: "achievements.ts",
    sectionId: "achievements",
    label: "Achievements",
    folder: "src / data",
    summary: "Career milestones, education progress, and verified recognition.",
    source: () => [
      'import { achievements } from "@/data/achievements";',
      "",
      "export const milestones = achievements.slice(0, 3);",
      'milestones[0].title; // "Junior game developer"',
      'milestones[1].title; // "Computer science degree"',
      'milestones[2].title; // "Bronze medal"',
    ],
  },
  {
    id: "contact",
    fileName: "contact.tsx",
    sectionId: "contact",
    label: "Contact",
    folder: "src / app",
    summary: "Availability, direct contact links, and a form that opens an email draft.",
    source: () => [
      'import { ContactForm } from "@/components/contact/ContactForm";',
      "",
      "export const contact = {",
      '  email: "laibahaque14@gmail.com",',
      '  timezone: "PKT · UTC+5",',
      '  availability: "Open to roles and collaborations",',
      "  submit: composeEmailDraft,",
      "};",
    ],
  },
];

export function getIdeFile(id: IdeFileId) {
  return ideFiles.find((file) => file.id === id) ?? ideFiles[0];
}
