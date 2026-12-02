import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "@/components/portfolio-icons";
import { PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

const CONTACT_METHODS = [
  {
    label: "Email",
    value: PROFILE.email,
    detail: "Project and security inquiries",
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Phone",
    value: PROFILE.phone,
    detail: "Speak with Bright directly",
    href: `tel:${PROFILE.phone.replace(/\s+/g, "")}`,
    icon: Phone,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "brighteduful",
    detail: "Connect professionally",
    href: PROFILE.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "BRIGHTEDUFUL",
    detail: "Explore security projects & code",
    href: PROFILE.github,
    icon: Github,
    external: true,
  },
] as const;

const CONVERSATION_TOPICS = [
  {
    number: "01",
    title: "Cybersecurity",
    description: "Security consulting, threat analysis, vulnerability management, and defense.",
  },
  {
    number: "02",
    title: "Product engineering",
    description: "Security-first digital products and Synthxos partnerships.",
  },
  {
    number: "03",
    title: "Security training",
    description: "CTF platforms, practical labs, and hands-on learning experiences.",
  },
] as const;

export function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <div aria-hidden="true" className="site-pattern pointer-events-none fixed inset-0 z-0" />
      <main className="relative z-10 pt-20">
        <section className="px-5 py-10 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft weight="duotone" className="h-4 w-4" /> Back to portfolio
            </Link>

            <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                  Get in touch
                </p>
                <h1 className="mt-4 max-w-2xl font-heading text-4xl font-bold leading-[1.05] text-foreground sm:text-6xl">
                  Let’s build & secure what’s next.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  For cybersecurity consulting, Synthxos partnerships, security engineering, and
                  practical training collaborations.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 bg-foreground text-background hover:bg-foreground/90"
                  >
                    <a href={`mailto:${PROFILE.email}`}>
                      Email Bright <ArrowUpRight weight="duotone" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="h-12">
                    <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}>
                      <Phone weight="duotone" /> Call Bright
                    </a>
                  </Button>
                </div>
                <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin weight="duotone" className="h-5 w-5 text-primary" />
                  Based in {PROFILE.location}
                </p>
              </div>

              <div className="relative overflow-hidden border border-border/70 bg-card/45 p-5 sm:p-7">
                <div
                  aria-hidden="true"
                  className="hero-grid pointer-events-none absolute inset-0 opacity-60"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      Direct contact
                    </p>
                    <span className="hero-badge-mark grid h-11 w-10 place-items-center">
                      <Mail weight="duotone" className="h-6 w-6 text-primary" />
                    </span>
                  </div>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-foreground">
                    Choose how you’d like to connect.
                  </h2>
                  <div className="mt-6 space-y-3">
                    {CONTACT_METHODS.map((method) => {
                      const Icon = method.icon;
                      return (
                        <a
                          key={method.label}
                          href={method.href}
                          target={method.external ? "_blank" : undefined}
                          rel={method.external ? "noreferrer" : undefined}
                          className="group flex items-center gap-4 border border-border/70 bg-background/60 p-4 transition-colors hover:border-primary/50 hover:bg-accent"
                        >
                          <Icon weight="duotone" className="h-6 w-6 shrink-0 text-primary" />
                          <span className="min-w-0 flex-1">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                              {method.label} · {method.detail}
                            </span>
                            <span className="mt-1 block break-all text-sm font-medium text-foreground">
                              {method.value}
                            </span>
                          </span>
                          <ArrowUpRight
                            weight="duotone"
                            className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 border-t border-border/70 pt-10 sm:mt-20">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                Start a conversation
              </p>
              <div className="mt-6 grid gap-px overflow-hidden border border-border/70 bg-border/70 md:grid-cols-3">
                {CONVERSATION_TOPICS.map((topic) => (
                  <article key={topic.number} className="bg-background p-6">
                    <span className="font-mono text-xs text-primary">{topic.number}</span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                      {topic.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {topic.description}
                    </p>
                  </article>
                ))}
              </div>
              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center">
                <p className="text-sm text-muted-foreground">
                  Interested in working together? Tell Bright what you’re building.
                </p>
                <Button asChild variant="outline">
                  <a href={PROFILE.synthxosUrl} target="_blank" rel="noreferrer">
                    Visit Synthxos <ArrowUpRight weight="duotone" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="relative z-10 border-t border-border/60 px-5 py-6 text-xs text-muted-foreground sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <p>Cybersecurity Expert · Co-Founder of Synthxos</p>
        </div>
      </footer>
    </div>
  );
}
