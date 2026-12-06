import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  Github,
} from "@/components/portfolio-icons";
import { PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { ResumeButton } from "@/components/ResumeButton";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border/60 px-5 pb-8 pt-16 sm:px-8 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold leading-tight text-foreground sm:text-5xl">
              Let’s build & secure
              <br />
              what’s next.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              For cybersecurity consulting, Synthxos partnerships, and security engineering
              collaborations.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-7 h-12 bg-foreground text-background hover:bg-foreground/90"
            >
              <a href={`mailto:${PROFILE.email}`}>
                Email Bright <ArrowUpRight weight="duotone" />
              </a>
            </Button>
          </div>
          <div className="space-y-5 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-start gap-3 text-sm text-foreground hover:text-primary"
            >
              <Mail weight="duotone" className="h-5 w-5 shrink-0 text-primary" />
              <span className="break-all">{PROFILE.email}</span>
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 text-sm text-foreground hover:text-primary"
            >
              <Phone weight="duotone" className="h-5 w-5 shrink-0 text-primary" />
              {PROFILE.phone}
            </a>
            <p className="flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin weight="duotone" className="h-5 w-5 shrink-0 text-primary" />
              {PROFILE.location}
            </p>
            <div className="flex flex-wrap gap-3">
              <ResumeButton />
              <Button asChild variant="outline" size="sm">
                <a href={PROFILE.synthxosUrl} target="_blank" rel="noreferrer">
                  Synthxos <ArrowUpRight weight="duotone" />
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight weight="duotone" />
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight weight="duotone" />
                </a>
              </Button>
            </div>
          </div>
        </div>
        <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex items-center justify-between gap-6">
            <span>Cybersecurity Expert · Co-Founder</span>
            <Button asChild variant="ghost" size="icon">
              <a href="#home" aria-label="Back to top" title="Back to top">
                <ArrowUp weight="duotone" />
              </a>
            </Button>
          </div>
        </footer>
      </div>
    </section>
  );
}
