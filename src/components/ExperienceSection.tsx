import { ArrowUpRight, Buildings, ShieldStar } from "@/components/portfolio-icons";
import { EXPERIENCES, PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border/60 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase text-primary">
              Leadership & professional experience
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-5xl">
              Experience that matters
            </h2>
          </div>
          <Button asChild variant="link" className="shrink-0 justify-start self-start px-0">
            <a href={PROFILE.synthxosUrl} target="_blank" rel="noreferrer">
              Visit Synthxos <ArrowUpRight weight="duotone" />
            </a>
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {EXPERIENCES.filter((exp) => exp.kind === "professional").map((exp) => (
            <article
              key={exp.company}
              className={`min-w-0 rounded-lg border bg-card/85 p-6 sm:p-8 ${exp.company === "Ghana Air Force Headquarters" ? "border-primary/50" : "border-border"}`}
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                {exp.company === "Ghana Air Force Headquarters" ? (
                  <ShieldStar weight="duotone" className="h-8 w-8 shrink-0 text-primary" />
                ) : (
                  <Buildings weight="duotone" className="h-8 w-8 shrink-0 text-signal" />
                )}
                <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
              </div>
              <h3 className="font-heading text-xl font-bold leading-snug text-foreground sm:text-2xl">
                {exp.role}
              </h3>
              <p className="mt-2 text-sm font-medium text-primary">{exp.company}</p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{exp.summary}</p>
              <ul className="mt-5 space-y-3 border-t border-border/60 pt-5 text-sm leading-relaxed text-foreground/85">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-12 border-t border-border/60 pt-8">
          <h3 className="font-heading text-xl font-bold text-foreground">Professional training</h3>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {EXPERIENCES.filter((exp) => exp.kind === "training").map((exp) => (
              <article key={exp.company} className="min-w-0 border-l-2 border-border pl-5">
                <p className="font-mono text-[11px] text-muted-foreground">{exp.period}</p>
                <h4 className="mt-3 font-heading text-lg font-bold text-foreground">
                  {exp.company}
                </h4>
                <p className="mt-1 text-sm text-primary">{exp.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{exp.summary}</p>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted-foreground">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
