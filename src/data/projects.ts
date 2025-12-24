export type Project = {
  slug: string;
  title: string;
  tag: string;
  year: string;
  role: string;
  overview: string;
  problem: string;
  solution: string;
  tools: string[];
  thumb: string;
  icon: string;
  gallery: string[]; 
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "portfolio-website-2025",
    title: "Personal Portfolio Website",
    tag: "Web Portfolio",
    year: "2025",
    role: "Frontend Developer",
    overview:
      "Personal portfolio website built with Next.js App Router and Tailwind CSS to showcase projects, skills, and contact section with WhatsApp integration.",
    problem:
      "Needed a modern portfolio that looks professional, loads fast, and highlights real projects with detail pages.",
    solution:
      "Implemented a clean layout based on Figma design, built reusable UI sections (Services, Projects, Tools), and added dynamic project detail pages with prev/next navigation.",
    tools: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Figma"],
    thumb: "/project-1.png",
    icon: "SiNextdotjs",
    gallery: ["/project-1.png", "/project-1.png", "/project-1.png"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/your-repo",
  },

  {
    slug: "cmms-pt-kayaba",
    title: "Computerized Maintenance Management System (CMMS)",
    tag: "Enterprise Web App",
    year: "2025",
    role: "Fullstack Developer",
    overview:
      "Computerized Maintenance Management System for production environment at PT Kayaba to manage maintenance workflows, scheduling, and asset tracking.",
    problem:
      "Maintenance tracking and reporting in production needed to be more structured, traceable, and faster to access for technicians and supervisors.",
    solution:
      "Built a CMMS web application with structured data flow, role-based usage, and reporting to support production maintenance processes.",
    tools: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    icon: "FaLaravel",
    thumb: "/project-2.png",
    gallery: ["/project-2.png", "/project-2.png", "/project-2.png"],
  },

  {
    slug: "premix-intelligence-system",
    title: "Premix Intelligence Formulation System",
    tag: "Web App (Data & Reporting)",
    year: "2025",
    role: "Fullstack Developer",
    overview:
      "Web app for formula visualization, validation for input data consistency (including exchange rate), and exportable reports to support premix-related workflows.",
    problem:
      "Users needed a reliable system to visualize formulas, ensure input consistency (especially exchange rates), and generate reports that can be exported for documentation and decision-making.",
    solution:
      "Implemented formula visualization UI, validation rules for consistency checks, and report generation with export functionality.",
    tools: ["React", "Node.js", ".NET", "MongoDB", "Reporting/Export"],
    icon: "FaReact",
    thumb: "/project-3.png",
    gallery: ["/project-3.png", "/project-3.png", "/project-3.png"],
  },
];


export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectIndex(slug: string) {
  return projects.findIndex((p) => p.slug === slug);
}

export function getPrevNext(slug: string) {
  const i = getProjectIndex(slug);
  if (i < 0) return { prev: undefined, next: undefined };

  const prev = i > 0 ? projects[i - 1] : undefined;
  const next = i < projects.length - 1 ? projects[i + 1] : undefined;

  return { prev, next };
}
