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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-16 pb-4"
    >
      {/* Warm obsidian-amber radial studio spotlight behind the portrait */}
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 scale-110"
      />

      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 pt-10 pb-10 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pt-6">
        {/* Copy column */}
        <div className="relative z-20 order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          <motion.a
            href={PROFILE.synthxosUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-primary transition-colors hover:border-primary/70"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Co-Founder at Synthxos
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-[22vw] leading-[0.82] tracking-[0.02em] sm:text-[9rem] lg:text-[10.5rem]"
          >
            <span className="block text-foreground">{PROFILE.firstName}</span>
            <span className="text-ember block">{PROFILE.lastName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground"
          >
            Cybersecurity Analyst <span className="text-primary">/</span> Founder{" "}
            <span className="text-primary">/</span> {PROFILE.location}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-foreground/75 lg:text-lg"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#contact"
              className="cta-glow inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background transition-transform duration-200 hover:scale-[1.03]"
            >
              Book a free call
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={ASSETS.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              <FileDown className="h-4 w-4 text-primary" />
              Resume
            </a>
          </motion.div>
        </div>

        {/* Portrait column */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 order-1 mx-auto w-[78%] max-w-[420px] lg:order-2 lg:w-full"
        >
          <div className="arch-frame">
            <div className="arch-inner">
              <img
                src={ASSETS.heroPortrait}
                alt="Bright Eduful in a tailored navy blazer"
                className="aspect-[4/5] w-full object-cover object-[50%_20%]"
                fetchPriority="high"
              />
            </div>
          </div>

          <div className="glass-pill animate-float absolute -left-6 bottom-16 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex lg:-left-12">
            <ShieldAlert className="h-5 w-5 text-primary" />
            <div className="text-left">
              <p className="text-xs font-semibold text-foreground">Threat Analysis</p>
              <p className="font-mono text-[10px] text-muted-foreground">SOC · SIEM · IR</p>
            </div>
          </div>
          <div
            className="glass-pill animate-float absolute -right-4 top-24 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex lg:-right-8"
            style={{ animationDelay: "1.5s" }}
          >
            <Sparkles className="h-5 w-5 text-primary" />
            <div className="text-left">
              <p className="text-xs font-semibold text-foreground">Synthxos</p>
              <p className="font-mono text-[10px] text-muted-foreground">Co-Founder</p>
            </div>
          </div>
        </motion.div>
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