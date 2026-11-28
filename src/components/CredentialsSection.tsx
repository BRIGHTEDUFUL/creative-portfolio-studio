import { Award, GraduationCap } from "@/components/portfolio-icons";
import { CERTIFICATIONS, PROFILE } from "@/data/portfolio";

export function CredentialsSection() {
  return (
    <section id="credentials" className="border-t border-border/60 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase text-primary">Education & credentials</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-foreground sm:text-5xl">
            The foundation behind the work
          </h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="min-w-0 border-l-2 border-primary pl-6">
            <GraduationCap weight="duotone" className="h-9 w-9 text-data" />
            <h3 className="mt-5 font-heading text-2xl font-bold text-foreground">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {PROFILE.education.school}
            </p>
            <p className="mt-3 font-mono text-xs text-primary">{PROFILE.education.period}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.education.focus.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md border border-border bg-secondary/50 px-2.5 py-1.5 text-xs text-muted-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.title}
                className="min-w-0 rounded-lg border border-border bg-card/80 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <Award weight="duotone" className="h-7 w-7 shrink-0 text-primary" />
                  <span className="font-mono text-[11px] text-muted-foreground">{cert.issuer}</span>
                </div>
                <h3 className="mt-4 font-heading text-base font-bold leading-relaxed text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-3 font-mono text-[11px] text-muted-foreground">{cert.date}</p>
                {"credentialId" in cert && (
                  <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                    ID: {cert.credentialId}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
