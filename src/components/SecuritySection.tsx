import { motion } from "framer-motion";
import {
  ShieldCheck,
  Radar,
  Flame,
  Cloud,
  Terminal,
  Network,
  GraduationCap,
  Award,
  ArrowUpRight,
  FolderLock,
} from "lucide-react";
import { CERTIFICATIONS, EXPERIENCES, PROFILE, PROJECTS } from "@/data/portfolio";

const DOMAINS = [
  { icon: Radar, title: "Threat Analysis & Hunting", tools: "Splunk · ELK · Log analysis" },
  { icon: ShieldCheck, title: "Vulnerability Management", tools: "Nmap · Python · Risk scoring" },
  { icon: Flame, title: "Incident Response", tools: "Playbooks · Containment · Root cause" },
  { icon: Cloud, title: "Cloud Security", tools: "Microsoft Azure · IAM" },
  { icon: Terminal, title: "Penetration Testing", tools: "Kali Linux · OSINT · API testing" },
  { icon: Network, title: "Network Defense", tools: "Fortinet · Traffic analysis" },
];

const simulations = EXPERIENCES.filter((e) => e.company !== "Synthxos");

const STATS = [
  { value: `${CERTIFICATIONS.length}`, label: "Certifications" },
  { value: `${PROJECTS.length}`, label: "Security projects" },
  { value: `${simulations.length}`, label: "Industry simulations" },
  { value: "BSc", label: "Cybersecurity" },
];

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export function SecuritySection() {
  return (
    <section
      id="security"
      className="relative overflow-hidden border-t border-border/50 py-24 sm:py-32"
    >
      <div aria-hidden="true" className="hex-pattern pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Intro */}
        <motion.div
          {...fade}
          transition={{ duration: 0.6 }}
          className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary align-middle" />
              Cybersecurity Analyst
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Defending what <span className="text-ember">others build</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
              Before I was a founder, I was a defender. I hunt threats, find vulnerabilities before
              attackers do, and turn incidents into lessons, backed by industry certifications and
              hands-on simulations with global financial institutions.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {STATS.map((s) => (
              <div key={s.label} className="glass-pill rounded-2xl p-5">
                <p className="font-display text-5xl leading-none text-ember">{s.value}</p>
                <p className="mt-2 font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Domains */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((d, i) => (
            <motion.div
              key={d.title}
              {...fade}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm transition-colors hover:border-primary/50"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <d.icon className="h-6 w-6 text-primary" />
              <h3 className="font-heading mt-4 text-lg font-bold text-foreground">{d.title}</h3>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{d.tools}</p>
            </motion.div>
          ))}
        </div>

        {/* Certs, projects, education */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <motion.div
            {...fade}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-xs tracking-[0.15em] uppercase text-primary">
                <Award className="h-4 w-4" /> Certifications
              </span>
              <a
                href="#credentials"
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
              >
                View all <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <ul className="mt-4 space-y-3">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title} className="flex items-start gap-3 text-sm">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-foreground/90">{c.title}</p>
                    <p className="text-xs text-muted-foreground">{c.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...fade}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-xs tracking-[0.15em] uppercase text-primary">
                <FolderLock className="h-4 w-4" /> Security portfolio
              </span>
              <a
                href="#projects"
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary"
              >
                Projects <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <ul className="mt-4 space-y-4">
              {PROJECTS.map((p) => (
                <li key={p.title}>
                  <p className="font-heading text-sm font-bold text-foreground">
                    <span className="mr-2 font-mono text-primary">{p.number}</span>
                    {p.title}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{p.stack.join(" · ")}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-border/60 pt-4">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
                Simulations
              </p>
              <p className="mt-1 text-sm text-foreground/85">
                {simulations.map((s) => s.company).join(" · ")}
              </p>
            </div>
          </motion.div>

          <motion.div
            {...fade}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card/70 p-6 backdrop-blur-sm"
          >
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
            <span className="flex items-center gap-2 font-mono text-xs tracking-[0.15em] uppercase text-primary">
              <GraduationCap className="h-4 w-4" /> Education
            </span>
            <h3 className="font-heading mt-4 text-2xl font-bold text-foreground">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{PROFILE.education.school}</p>
            <p className="mt-1 font-mono text-xs text-primary/90">{PROFILE.education.period}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {PROFILE.education.focus.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-xs text-foreground/85"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
