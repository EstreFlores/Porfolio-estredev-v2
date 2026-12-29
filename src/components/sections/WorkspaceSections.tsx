"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { projects, experiences } from "@/data/content";
import { SparkleStar, FloatingHeart } from "@/components/decorative/SkyAccents";

const cardReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 135,
      damping: 19,
      delay: index * 0.07,
    },
  }),
};

export function WorkspaceSections() {
  const [filter, setFilter] = useState<"Todos" | "Full-Stack" | "Frontend">("Todos");

  const filteredProjects =
    filter === "Todos" ? projects : projects.filter((item) => item.category === filter);

  return (
    <div className="w-full max-w-5xl space-y-20 px-6 pb-24 lg:mr-auto lg:ml-8 lg:px-6">
      {/* 1. Proyectos */}
      <section id="proyectos" className="scroll-mt-12 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#f8f5ff]">
              Proyectos{" "}
              <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                destacados
              </span>
            </h2>
            <p className="mt-1.5 text-sm text-[#cbbde2]">
              Aplicaciones e interfaces construidas con enfoque práctico y cuidado visual.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["Todos", "Full-Stack", "Frontend"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition ${
                  filter === tab
                    ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-[0_4px_16px_rgba(236,72,153,0.35)]"
                    : "border border-white/10 bg-[#190f28] text-[#cbbde2] hover:border-pink-400/40 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              custom={idx}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -5 }}
              className="flex flex-col justify-between rounded-2xl border border-purple-400/20 bg-[#170d26]/90 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition-colors hover:border-pink-500/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-pink-300/90">{project.year}</span>
                  <span className="rounded-full border border-purple-400/25 bg-purple-500/10 px-2.5 py-0.5 text-purple-200">
                    {project.category}
                  </span>
                </div>
                <p className="mt-2 text-[11px] font-medium text-rose-300/90">{project.status}</p>

                <h3 className="mt-3 text-lg font-bold text-[#f8f5ff]">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cbbde2]">{project.summary}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-[#0d0716] px-2.5 py-1 font-mono text-[11px] text-rose-200/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 2. Trayectoria y simulaciones  */}
      <section id="trayectoria" className="scroll-mt-12 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#f8f5ff]">
            Trayectoria y{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              simulaciones
            </span>
          </h2>
          <p className="mt-1.5 text-sm text-[#cbbde2]">
            Experiencia colaborando con equipos y simulaciones reales de trabajo en desarrollo web.
          </p>
        </motion.div>

        <div className="space-y-4">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              custom={idx}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl border border-pink-500/20 bg-gradient-to-br from-[#190f28] to-[#11091c] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#f8f5ff]">{exp.role}</h3>
                <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-0.5 font-mono text-xs text-rose-300">
                  {exp.period} · {exp.context}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#cbbde2]">{exp.description}</p>

              <ul className="mt-4 space-y-1.5 text-sm text-purple-100/90">
                {exp.highlights.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Sobre mí */}
      <section id="sobre-mi" className="scroll-mt-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 135, damping: 19 }}
          className="relative rounded-3xl border border-purple-400/25 bg-[#170d26]/90 p-7"
        >
          <SparkleStar
            className="pointer-events-none absolute -top-3 right-6"
            color="#F43F5E"
            size={20}
          />
          <FloatingHeart
            className="pointer-events-none absolute -bottom-3 left-8"
            color="#EC4899"
            size={18}
            delay={0.3}
          />

          <h2 className="text-3xl font-bold tracking-tight text-[#f8f5ff]">
            Más allá del{" "}
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 bg-clip-text text-transparent">
              código
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#cbbde2] sm:text-base">
            Soy Estrella, ingeniera en Sistemas Computacionales y desarrolladora web. Me gusta
            crear interfaces con identidad propia, aprender herramientas nuevas sin miedo a
            romper cosas en el camino y compartir lo que voy descubriendo con quienes empiezan a
            programar.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#cbbde2] sm:text-base">
            Fuera del editor me encanta el diseño y las ilustraciones, entrenar constancia, pasar
            tiempo con mis perritos y darle a cada proyecto un toque cálido y auténtico.
          </p>
        </motion.div>
      </section>
    </div>
  );
}