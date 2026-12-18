"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, Mail, Heart } from "lucide-react";
import { SparkleStar } from "@/components/decorative/SkyAccents";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Trayectoria", href: "#trayectoria" },
  { label: "Sobre mí", href: "#sobre-mi" },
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

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    const subject = encodeURIComponent("Hola Estrella ✨");
    const body = encodeURIComponent(
      `Hola Estrella,\n\nTe escribo desde tu portafolio.\n\nMi correo es: ${email}\n`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    setStatus("ready");
    setEmail("");
  };

  return (
    <footer id="contacto" className="relative mt-16 w-full scroll-mt-12 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(236,72,153,0.22),transparent_60%),radial-gradient(ellipse_50%_50%_at_85%_60%,rgba(168,85,247,0.16),transparent_60%),linear-gradient(to_bottom,#12091d,#0c0714)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-500/60 to-transparent" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-24 w-[70%] -translate-x-1/2 rounded-full bg-pink-500/10 blur-3xl" />

      <div className="relative w-full max-w-5xl px-6 py-14 lg:mr-auto lg:ml-8 lg:px-6 lg:py-16">
        <SparkleStar className="pointer-events-none absolute top-8 right-8 opacity-70 sm:right-4" color="#EC4899" size={20} />
        <SparkleStar className="pointer-events-none absolute bottom-20 left-1/2 opacity-35" color="#A855F7" size={14} delay={0.9} />

        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[0.9fr_auto_minmax(0,1.6fr)] lg:gap-12">
          <div className="space-y-5">
            <a href="#inicio" className="group inline-flex items-center gap-3 font-semibold text-[#f8f5ff]">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-rose-500 text-white shadow-[0_8px_24px_rgba(236,72,153,0.35)] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-105">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-lg leading-none tracking-tight">estrella.dev</span>
                <span className="mt-1 block font-mono text-xs text-pink-300/90">@EstreDev</span>
              </div>
            </a>

            <p className="max-w-xs text-[15px] leading-relaxed text-[#cbbde2]">
              Desarrolladora web construyendo interfaces con personalidad, código limpio y mucho aprendizaje en el camino.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/EstreFlores"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[#cbbde2] transition-all duration-200 hover:-translate-y-1 hover:border-pink-400/40 hover:bg-pink-500/10 hover:text-white hover:shadow-[0_8px_20px_rgba(236,72,153,0.15)]"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/estrellaivethfloreslucas"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[#cbbde2] transition-all duration-200 hover:-translate-y-1 hover:border-pink-400/40 hover:bg-pink-500/10 hover:text-white hover:shadow-[0_8px_20px_rgba(236,72,153,0.15)]"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-300/90">
              Navegación
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#cbbde2] transition-colors hover:text-white"
                  >
                    <span className="h-px w-3 bg-pink-500/0 transition-all duration-200 group-hover:w-5 group-hover:bg-pink-400" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-300/90">
              ¿Creamos algo juntas/os?
            </p>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#cbbde2]">
              ¿Tienes una idea, un proyecto o simplemente quieres saludar? Déjame tu correo y te escribo. También me encuentras en{" "}
              <a
                href="https://www.linkedin.com/in/estrellaivethfloreslucas"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-pink-300 underline decoration-pink-500/40 underline-offset-4 transition hover:text-pink-200"
              >
                LinkedIn
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <label htmlFor="footer-email" className="sr-only">
                Tu correo electrónico
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-pink-300/70" />
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "ready") setStatus("idle");
                    }}
                    placeholder="tu@correo.com"
                    autoComplete="email"
                    className="w-full rounded-xl border border-white/10 bg-[#140b20]/80 py-3 pr-4 pl-10 text-sm text-[#f8f5ff] placeholder:text-[#cbbde2]/40 outline-none transition focus:border-pink-400/60 focus:ring-2 focus:ring-pink-500/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(236,72,153,0.28)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  Enviar
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <p className="min-h-5 text-xs text-[#cbbde2]/60" aria-live="polite">
                {status === "ready"
                  ? "¡Listo! Se abrió tu correo con el mensaje preparado."
                  : "Sin spam, solo para responderte."}
              </p>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="flex items-center gap-1.5 text-sm text-[#cbbde2]/75">
            Hecho con
            <Heart className="h-3.5 w-3.5 fill-pink-400 text-pink-400" aria-hidden="true" />
            <span className="sr-only">amor</span>
            código y estrellitas
          </p>
          <p className="font-mono text-xs text-[#cbbde2]/55">© 2027 Estrella Flores · Tantoyuca, Ver.</p>
        </div>
      </div>
    </footer>
  );
}
