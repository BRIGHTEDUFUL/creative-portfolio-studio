import { motion } from "framer-motion";
import { Flag, ScanSearch, Radar, Sparkles } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

const PROJECT_ICONS = {
  Flag,
  ScanSearch,
  Radar,
} as const;

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-border/60 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
            Selected Security Work
          </p>
          <h2 className="font-heading mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.icon];
            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={`group relative flex min-w-0 flex-col justify-between rounded-lg border bg-card/85 p-6 transition-colors hover:border-primary/60 ${project.featured ? "border-primary/50 md:col-span-2 lg:col-span-1" : "border-border"}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      {project.featured && (
                        <span className="font-mono inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase text-primary">
                          <Sparkles className="h-3 w-3" /> Flagship
                        </span>
                      )}
                    </div>
                    <span className="font-display text-4xl tracking-wider text-foreground/15 transition-colors group-hover:text-primary/35">
                      {project.number}
                    </span>
                  </div>

                  <p className="font-mono mt-6 text-[11px] tracking-[0.15em] uppercase text-primary">
                    {project.category}
                  </p>
                  <h3 className="font-heading mt-2 text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-border/60 pt-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono rounded-full bg-secondary px-3 py-1 text-[11px] text-foreground/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
