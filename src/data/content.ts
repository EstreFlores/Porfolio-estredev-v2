export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: "Full-Stack" | "Frontend";
  status: "Terminado" | "En progreso" | "Colaborativo · pausado" | "Prototipo";
  summary: string;
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  context: string;
  period: string;
  description: string;
  highlights: string[];
}

export const projects: ProjectItem[] = [
  {
    id: "gestion-turnos-v2",
    title: "Gestión de Turnos con IA",
    year: "2026",
    category: "Full-Stack",
    status: "En progreso",
    summary: "Descripción pendiente.",
    stack: ["Next.js", "TypeScript", "IA"],
    demoUrl: "https://gestion-turnos-v2.vercel.app",
    repoUrl: "https://github.com/EstreFlores/gestion-turnos-v2",
  },
  {
    id: "mispuntosqr",
    title: "mispuntosqr",
    year: "2026",
    category: "Full-Stack",
    status: "Colaborativo · pausado",
    summary: "Descripción pendiente.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase"],
  },
  {
    id: "smashburger",
    title: "SmashBurger Menú QR",
    year: "2026",
    category: "Frontend",
    status: "Prototipo",
    summary: "Descripción pendiente.",
    stack: ["TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    id: "time-capsule-web",
    title: "Cápsula Interactiva & Quiz",
    year: "2026",
    category: "Frontend",
    status: "Prototipo",
    summary: "Descripción pendiente.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Motion"],
  },
  {
    id: "finanzas-iot-suite",
    title: "FinanzasApp & Monitoreo IoT",
    year: "2023",
    category: "Frontend",
    status: "Terminado",
    summary: "Descripción pendiente.",
    stack: ["Flutter", "TypeScript", "IoT", "UI"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "power-self",
    role: "Frontend Developer · Power Self Technologies",
    context: "Remoto, México",
    period: "Mar 2026 – Jun 2026",
    description:
      "Diseño y desarrollo de un módulo en Odoo 19 para componentes reutilizables (snippets), unificando la arquitectura de 3 landing pages corporativas.",
    highlights: [
      "Unificación de arquitectura para mejorar la mantenibilidad del código",
      "Reducción de redundancia en el desarrollo de landing pages",
    ],
  },
  {
    id: "visioner7",
    role: "Frontend Developer · Visioner7 Innova",
    context: "Remoto, Arequipa, Perú",
    period: "Feb 2025 – Jul 2025",
    description:
      "Desarrollo de interfaces responsive con Angular 19 y TypeScript, creando componentes reutilizables y optimizando la experiencia en pantallas críticas.",
    highlights: [
      "12 componentes reutilizables que redujeron la duplicación de código en un 60%",
      "Mejora de la experiencia de usuario en un 45% y apoyo en pruebas funcionales",
    ],
  },
  {
    id: "igrowker-reffindr",
    role: "Frontend Developer · Igrowker (Reffindr)",
    context: "Remoto, Valencia, España",
    period: "Nov 2024 – Dic 2024",
    description:
      "Desarrollo de componentes reutilizables en React para una plataforma inmobiliaria, cuidando la consistencia visual y la accesibilidad.",
    highlights: [
      "8 componentes reutilizables que redujeron el tiempo de desarrollo en un 40%",
      "UI consistente y accesible con Tailwind CSS y Chakra UI",
    ],
  },
  {
    id: "igrowker-ugo",
    role: "Frontend Developer · Igrowker (Ugo!)",
    context: "Remoto, Valencia, España",
    period: "Abr 2024 – May 2024",
    description:
      "Diseño e implementación de la interfaz de un marketplace de experiencias turísticas, integrando datos dinámicos en tiempo real en un entorno ágil.",
    highlights: [
      "Interfaz construida con React, Vite y Chakra UI",
      "Trabajo colaborativo con Git/GitHub en flujos de trabajo ágiles",
    ],
  },
];