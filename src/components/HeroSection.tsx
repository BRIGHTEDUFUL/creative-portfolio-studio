import { motion } from "framer-motion";
import {
  Radar,
  ShieldAlert,
  Flame,
  Cloud,
  Terminal,
  Activity,
  Network,
  Sparkles,
  ArrowUpRight,
  FileDown,
} from "lucide-react";
import { ASSETS, CAPABILITIES, PROFILE } from "@/data/portfolio";

const ICON_MAP = {
  Radar,
  ShieldAlert,
  Flame,
  Cloud,
  Terminal,
  Activity,
  Network,
  Sparkles,
} as const;

export function HeroSection() {
  const marqueeItems = [...CAPABILITIES, ...CAPABILITIES];

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-20 pb-4"
    >
      {/* Warm obsidian-amber radial studio spotlight behind the portrait */}
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 scale-110"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center px-5 sm:px-8">
        {/* Giant name sitting behind the portrait */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="hero-name pointer-events-none absolute inset-x-0 top-[14%] z-0 select-none text-center font-display text-[19vw] leading-none tracking-[0.01em] whitespace-nowrap lg:top-[16%] lg:text-[15.5rem]"
        >
          {PROFILE.firstName} {PROFILE.lastName}
        </motion.h1>

        {/* Studio portrait */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mt-auto w-[280px] sm:w-[400px] lg:w-[min(460px,52vh)]"
        >
          <img
            src={ASSETS.heroPortrait}
            alt="Bright Eduful in a tailored navy blazer"
            fetchPriority="high"
            className="cutout-fade aspect-[2/3] w-full object-cover object-top"
          />
        </motion.div>

        {/* Tagline left, CTA right */}
        <div className="relative z-20 -mt-12 grid w-full grid-cols-1 items-center gap-6 pb-6 text-center lg:absolute lg:inset-x-10 lg:bottom-[18%] lg:mt-0 lg:w-auto lg:grid-cols-2 lg:pb-0 lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mx-auto max-w-sm lg:mx-0"
          >
            <a
              href={PROFILE.synthxosUrl}
              target="_blank"
              rel="noreferrer"
              className="mb-4 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-primary hover:underline"
            >
              Co-Founder at Synthxos <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="text-base leading-relaxed text-foreground/85 lg:text-lg">{PROFILE.tagline}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-3 lg:justify-end"
          >
            <a
              href="#contact"
              className="cta-glow inline-flex items-center gap-2 rounded-2xl bg-foreground px-8 py-4 text-sm font-semibold text-background transition-transform duration-200 hover:scale-[1.03]"
            >
              Book a free call
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={ASSETS.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-2xl px-5 py-4 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <FileDown className="h-4 w-4 text-primary" />
              Resume
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom capability pills marquee */}
      <div className="relative z-20 mt-2 w-full overflow-hidden border-y border-border/50 py-3.5">
        <div className="animate-marquee flex w-max gap-3">
          {marqueeItems.map((cap, idx) => {
            const Icon = ICON_MAP[cap.icon];
            return (
              <div
                key={`${cap.label}-${idx}`}
                className="glass-pill flex items-center gap-2.5 rounded-2xl px-4 py-2.5 text-xs font-medium text-foreground/90 sm:text-sm"
              >
                <Icon className="h-4 w-4 shrink-0 text-primary" />
                <span className="whitespace-nowrap">{cap.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}