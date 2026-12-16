export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: "Full-Stack" | "Frontend";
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
    id: "mispuntosqr",
    title: "mispuntosqr",
    year: "2026",
    category: "Full-Stack",
    summary:
      "Plataforma de fidelización con códigos QR para clientes y recompensas, construida sobre una base existente con flujos de usuario y lógica de puntos.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase"],
  },
  {
    id: "smashburger",
    title: "SmashBurger Menú QR",
    year: "2026",
    category: "Frontend",
    summary:
      "Carta digital interactiva accesible por QR con flujos diferenciados para pedir en mesa o solicitar envío a domicilio.",
    stack: ["TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    id: "time-capsule-web",
    title: "Cápsula Interactiva & Quiz",
    year: "2026",
    category: "Frontend",
    summary:
      "Aplicación web interactiva con contadores en tiempo real, dinámicas de preguntas desbloqueables y galería de recuerdos.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Motion"],
  },
  {
    id: "finanzas-iot-suite",
    title: "FinanzasApp & Monitoreo IoT",
    year: "2023",
    category: "Frontend",
    summary:
      "Interfaces enfocadas en claridad visual y datos en tiempo real: app móvil financiera en Flutter y panel web conectado a sensores IoT.",
    stack: ["Flutter", "TypeScript", "IoT", "UI"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "peru-sim",
    role: "Front-End Developer — Simulación / Equipo en Perú",
    context: "Desarrollo colaborativo remoto",
    period: "2025",
    description:
      "Participación remota en equipo construyendo componentes reutilizables e interfaces web con ciclos de entrega, revisión de código y arquitectura modular.",
    highlights: [
      "Desarrollo de componentes frontend limpios y reutilizables",
      "Coordinación remota y adaptación a estándares del equipo",
    ],
  },
  {
    id: "mexico-sim",
    role: "Front-End Developer — Simulaciones / Equipos en México",
    context: "Trabajo en equipo y simulaciones ágiles",
    period: "2024",
    description:
      "Colaboración en proyectos web en equipo resolviendo vistas, flujos interactivos y conexión con servicios/APIs bajo dinámicas de simulación laboral.",
    highlights: [
      "Construcción de interfaces responsivas y flujos de usuario",
      "Trabajo colaborativo con control de versiones y entregas iterativas",
    ],
  },
];