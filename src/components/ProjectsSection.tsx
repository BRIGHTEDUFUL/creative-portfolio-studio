import { motion } from "framer-motion";
import { Medal } from "@/components/portfolio-icons";
import { SecurityGraphic } from "@/components/SecurityGraphic";
import { PROJECTS } from "@/data/portfolio";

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
            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={`group relative flex min-w-0 flex-col overflow-hidden rounded-lg border bg-card/85 transition-colors hover:border-primary/60 ${project.featured ? "border-primary/50 md:col-span-2 lg:col-span-1" : "border-border"}`}
              >
                <SecurityGraphic variant={project.icon} />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                      <div className="min-w-0">
                        {project.featured && (
                          <span className="font-mono inline-flex items-center gap-1.5 text-[10px] uppercase text-primary">
                            <Medal weight="duotone" className="h-4 w-4 shrink-0" /> Flagship
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 font-display text-4xl text-foreground/25 transition-colors group-hover:text-primary/50">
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
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
