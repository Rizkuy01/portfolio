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
  features: string[];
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
    features: [
      "Dynamic project detail pages (App Router)",
      "Smooth scroll navigation + active section highlight",
      "WhatsApp contact form integration",
      "Reusable UI sections with Tailwind",
    ],
      tools: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Figma"],
    thumb: "/project-1.png",
    icon: "SiNextdotjs",
    gallery: ["/project-1-1.png", "/project-1-2.png", "/project-1-3.png"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/Rizkuy01/portfolio",
  },

  {
    slug: "cmms-pt-kayaba",
    title: "Computerized Maintenance Management System (CMMS)",
    tag: "Enterprise Web App",
    year: "2025",
    role: "Fullstack Developer",
    overview:
      "Computerized Maintenance Management System for production environment at PT Kayaba Indonesia to manage maintenance workflows, scheduling, and asset tracking.",
    problem:
      "Maintenance tracking and reporting in production needed to be more structured, traceable, and faster to access for technicians and supervisors.",
    solution:
      "Built a CMMS web application with structured data flow, role-based usage, and reporting to support production maintenance processes.",
    features: [
      "Maintenance scheduling & tracking",
      "Work order management",
      "Manual Book Management",
      "Exportable reports",
    ],
      tools: ["Laravel", "PHP", "MySQL", "JavaScript", "Bootstrap"],
    icon: "FaLaravel",
    thumb: "/project-2.png",
    gallery: ["/project-2-1.png", "/project-2-2.png", "/project-2-3.png"],
    repoUrl: "https://github.com/Rizkuy01/work-order-1"
  },

  {
    slug: "premix-intelligence-system",
    title: "Premix Intelligence Formulation System",
    tag: "Web App (Data & Reporting)",
    year: "2024",
    role: "System Developer",
    overview:
      "Web app for formula visualization, validation for input data consistency (including exchange rate), and exportable reports to support premix-related workflows.",
    problem:
      "Users needed a reliable system to visualize formulas, ensure input consistency (especially exchange rates), and generate reports that can be exported for documentation and decision-making.",
    solution:
      "Implemented formula visualization UI, validation rules for consistency checks, and report generation with export functionality.",
    features: [
      "Formula visualization dashboard",
      "Validation for input consistency",
      "Exchange rate consistency checks",
      "Exportable reports",
    ],
      tools: ["React", "Node.js", ".NET", "MongoDB", "Reporting/Export"],
    icon: "FaReact",
    thumb: "/project-3.png",
    gallery: ["/project-3-1.png", "/project-3-2.png", "/project-3-3.png"],
  },

  {
    slug: "tripyuk",
    title: "TripYuk",
    tag: "Web App",
    year: "2025",
    role: "Fullstack Developer",
    overview:
      "A user-friendly trip and travel booking web application integrated with QRIS payment system, designed to streamline the booking process without requiring user login, making travel planning quick and accessible.",
    problem:
      "Users faced friction during trip booking due to mandatory login requirements, and there was no unified platform to easily browse, compare, and book travel packages with fast payment processing.",
    solution:
      "Created a frictionless booking experience by eliminating login barriers, enabling instant access to trip packages and QRIS payment integration for faster transactions. This approach increases conversion rates by reducing drop-offs and improves customer satisfaction through simplified, guest-friendly booking workflows.",
    features: [
      "Instant trip booking without user registration",
      "Seamless QRIS payment integration",
      "Real-time trip package browsing and comparison",
      "Quick transaction processing",
      "User-friendly booking interface",
      "Centralized trip management system",
    ],
    tools: ["PHP", "MySQL", "QRIS", "HTML", "TailwindCSS", "JavaScript"],
    icon: "FaPlane",
    thumb: "/project-4.png",
    gallery: ["/project-4-1.png", "/project-4-2.png", "/project-4-3.png"],
    repoUrl: "https://github.com/Rizkuy01/TripYuk",
  },

  {
    slug: "visitor-locating-system",
    title: "Visitor Locating System",
    tag: "Enterprise Web App",
    year: "2025",
    role: "Fullstack Developer",
    overview:
      "An integrated visitor management system powered by Radio Frequency Identification (RFID) and Quick Response (QR) Code technologies. The system enables prospective visitors to register digitally and receive QR codes and RFID codes linked to visitor cards, with real-time monitoring of visitor movements and card status throughout the company premises using IoT sensors.",
    problem:
      "Manual visitor registration and tracking processes were time-consuming and lacked real-time visibility. There was no integrated way to monitor visitor movement across different areas of the company premises or manage visitor card status efficiently.",
    solution:
      "Developed a comprehensive visitor management platform that handles digital registration, generates QR and RFID codes, integrates with IoT sensors for location monitoring, and provides an admin dashboard for real-time oversight of all visitor activities and card statuses.",
    features: [
      "Digital visitor registration and verification",
      "Dynamic QR code and RFID code generation",
      "Admin monitoring dashboard",
      "Real-time visitor location tracking",
      "Visitor card status management (in-use/booked)",
      "IoT sensor integration for area-based tracking",
    ],
    tools: ["Laravel", "MySQL", "RFID", "QR Code", "Real-time Monitoring", "JavaScript"],
    icon: "FaLaravel",
    thumb: "/project-5.png",
    gallery: ["/project-5-1.png", "/project-5-2.png", "/project-5-3.png"],
    repoUrl: "https://github.com/Rizkuy01/visitor-locating-system",
  }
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
