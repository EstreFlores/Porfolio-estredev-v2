"use client";

import { motion } from "motion/react";
import { Sparkles, Home, FolderGit2, Compass, HeartHandshake } from "lucide-react";
import { SparkleStar, FloatingHeart } from "@/components/decorative/SkyAccents";

const navItems = [
  { label: "Inicio", href: "#inicio", icon: Home },
  { label: "Proyectos", href: "#proyectos", icon: FolderGit2 },
  { label: "Trayectoria", href: "#trayectoria", icon: Compass },
  { label: "Sobre mí", href: "#sobre-mi", icon: HeartHandshake },
];

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5ZM6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56ZM8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function Navbar() {
  return (
    <>
      {/* Barra compacta arriba */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-pink-500/20 bg-[#120a1e]/90 px-4 py-3 backdrop-blur-md lg:hidden">
        <a href="#inicio" className="flex items-center gap-2 font-semibold text-[#f8f5ff]">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 via-purple-500 to-rose-500 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span>Estrella</span>
        </a>
        <div className="flex items-center gap-4 text-xs font-medium text-[#cbbde2]">
          {navItems.slice(1).map((item) => (
            <a key={item.href} href={item.href} className="hover:text-pink-400">
              {item.label}
            </a>
          ))}
        </div>
      </header>

      {/* Columna lateral fija a la izquierda */}
      <motion.aside
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
        className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-pink-500/15 lg:bg-[#10081c]/85 lg:px-7 lg:py-9 lg:backdrop-blur-md"
      >
        <div className="space-y-7">
          <div className="flex items-center justify-between">
            <a href="#inicio" className="group flex items-center gap-2.5 font-semibold text-[#f8f5ff]">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-rose-500 text-white shadow-md transition-transform group-hover:rotate-12">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <span className="block text-base leading-none">estrella.dev</span>
                <span className="mt-1 block font-mono text-[11px] text-pink-300/90">@EstreDev</span>
              </div>
            </a>

            <div className="flex items-center gap-1">
              <SparkleStar color="#EC4899" size={14} />
              <FloatingHeart color="#F43F5E" size={13} delay={0.3} />
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#cbbde2]">
            Soy <span className="font-medium text-[#f8f5ff]">Estrella</span>, desarrolladora web.
            Este es mi espacio personal para proyectos, código y aprendizajes.
          </p>

          <nav aria-label="Navegación lateral" className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#cbbde2] transition hover:bg-pink-500/10 hover:text-white"
                >
                  <Icon className="h-4 w-4 text-purple-400 transition-colors group-hover:text-pink-400" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/EstreFlores"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-lg border border-white/10 bg-[#180d29] p-2 text-[#cbbde2] transition hover:border-pink-400/40 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/estrellaivethfloreslucas"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg border border-white/10 bg-[#180d29] p-2 text-[#cbbde2] transition hover:border-pink-400/40 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>

            <a
              href="#contacto"
              className="rounded-xl border border-rose-500/40 bg-gradient-to-r from-pink-500/20 to-rose-500/20 px-3.5 py-1.5 text-xs font-semibold text-pink-200 transition hover:border-pink-400 hover:text-white"
            >
              Hablemos
            </a>
          </div>

          <p className="text-[11px] text-[#cbbde2]/70">
            Hecho con cariño, código y estrellitas · Tantoyuca, Ver.
          </p>
        </div>
      </motion.aside>
    </>
  );
}