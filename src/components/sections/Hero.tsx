"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDownRight, Code2 } from "lucide-react";
import { SparkleStar, FloatingHeart } from "@/components/decorative/SkyAccents";

const textContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 150,
      damping: 20,
      mass: 0.85,
    },
  },
};

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen w-full max-w-5xl flex-col justify-start px-6 pt-14 pb-16 sm:pt-16 lg:mr-auto lg:ml-8 lg:px-6 lg:pt-20"
    >
      <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-8">
        {/*Esta la Columna izquierda: Identidad y presentaciÃ³n en cascada */}
        <motion.div
          variants={textContainer}
          initial="hidden"
          animate="visible"
          className="space-y-5 lg:col-span-7"
        >
          <motion.div
            variants={textItem}
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-[#190f28] px-3.5 py-1.5 text-xs font-medium text-purple-200"
          >
            <Code2 className="h-3.5 w-3.5 text-pink-400" />
            <span>React Â· Next.js Â· TypeScript Â· Node.js</span>
          </motion.div>

          <motion.h1
            variants={textItem}
            className="text-3xl font-bold leading-[1.14] tracking-tight text-[#f8f5ff] sm:text-4xl lg:text-5xl"
          >
            Hola, soy{" "}
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 bg-clip-text text-transparent">
              Estrella
            </span>
            . Creo aplicaciones web con código limpio y estilo propio.
          </motion.h1>

          <motion.p
            variants={textItem}
            className="max-w-lg text-sm leading-relaxed text-[#cbbde2] sm:text-base"
          >
            Desarrolladora web enfocada en construir interfaces claras,
            experiencias interactivas y aplicaciones funcionales de principio a
            fin combinando desarrollo, diseño visual y aprendizaje continuo.
          </motion.p>

          <motion.div
            variants={textItem}
            className="flex flex-wrap items-center gap-3.5 pt-10"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(236,72,153,0.35)] transition"
            >
              Ver lo que he creado
              <ArrowDownRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#sobre-mi"
              className="rounded-xl border border-white/15 bg-[#190f28]/80 px-5 py-2.5 text-sm font-medium text-[#f8f5ff] transition hover:border-pink-400/40"
            >
              Conocer más de mí
            </motion.a>
          </motion.div>

          <motion.div
            variants={textItem}
            className="mt-10 max-w-lg space-y-1.5 border-l border-pink-500/30 py-2 pl-4"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-pink-300/90">
              Actualmente
            </p>
            <p className="text-sm leading-relaxed text-[#cbbde2]">
              Construyendo proyectos web personales y fortaleciendo mis bases en
              desarrollo full-stack.
            </p>
            <p className="text-sm text-[#cbbde2]/75">
              Tantoyuca, Ver. · Abierta a nuevas oportunidades.
            </p>
          </motion.div>
        </motion.div>

        {/* Columna derecha: Imagen que cae suavemente con los corazones y estrellas */}
        <motion.div
          initial={{ y: -70, opacity: 0, rotate: -2 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 140,
            damping: 16,
            mass: 0.9,
            delay: 0.15,
          }}
          className="relative mx-auto flex w-full max-w-xs items-center justify-center lg:col-span-5"
        >
          {/* Estas son las Estrellas y corazones alrededor */}
          <FloatingHeart
            className="absolute -top-4 -left-3 z-20"
            color="#F43F5E"
            size={22}
            delay={0.25}
          />
          <SparkleStar
            className="absolute -top-3 right-5 z-20"
            color="#EC4899"
            size={22}
            delay={0.35}
          />
          <SparkleStar
            className="absolute bottom-9 -left-4 z-20"
            color="#A855F7"
            size={18}
            delay={0.6}
          />
          <FloatingHeart
            className="absolute -bottom-3 -right-3 z-20"
            color="#EC4899"
            size={20}
            delay={0.8}
          />
          <SparkleStar
            className="absolute top-1/2 -right-4 z-20"
            color="#F43F5E"
            size={16}
            delay={1}
          />

          {/* Mi avatar estilo chibi */}
          <div className="relative z-10 overflow-hidden rounded-3xl border border-pink-500/30 bg-gradient-to-b from-[#1e1230] to-[#11091c] p-4 shadow-[0_20px_60px_rgba(168,85,247,0.22)]">
            <div className="relative aspect-square w-60 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0714] sm:w-64">
              <Image
                src="/estredev_pixel_chibi.png"
                alt="IlustraciÃ³n pixel chibi de Estrella"
                fill
                priority
                className="object-cover"
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between text-xs text-[#cbbde2]">
              <span className="font-mono text-pink-300">@EstreDev</span>
              <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-rose-300">
                Frontend & Full-Stack
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
