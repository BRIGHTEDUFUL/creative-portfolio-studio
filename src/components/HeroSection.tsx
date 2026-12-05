import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, ShieldStar } from "@/components/portfolio-icons";
import { ASSETS, CAPABILITIES, PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

function ExpertiseBadge() {
  return (
    <div
      className="hero-badge hero-badge-enter inline-flex items-center gap-3 py-2 pl-2 pr-5"
      aria-label="Cybersecurity Expert"
    >
      <span className="hero-badge-mark grid h-12 w-11 shrink-0 place-items-center">
        <ShieldStar weight="duotone" className="h-7 w-7 text-primary" aria-hidden="true" />
      </span>
      <span className="flex flex-col text-left">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
          Cybersecurity
        </span>
        <span className="font-heading text-base font-bold uppercase tracking-[0.08em] text-foreground">
          Expert
        </span>
      </span>
      <span aria-hidden="true" className="ml-1 hidden h-7 w-px bg-border xl:block" />
      <span className="hidden font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-primary xl:block">
        Defense
        <br />
        Engineering
      </span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="home" className="cinematic-dark relative overflow-hidden pt-20">
      <h1 className="pointer-events-none absolute inset-x-0 top-20 z-20 flex items-start justify-between gap-4 px-5 font-display leading-none text-[clamp(52px,calc((100vw-50px)/4.9),80px)] sm:px-8 sm:text-[92px] md:top-36 md:text-[clamp(70px,calc((100vw-428px)/4.9),128px)] lg:text-[clamp(90px,calc((100vw-518px)/4.9),165px)] xl:text-[clamp(120px,calc((100vw-578px)/4.9),200px)]">
        <span className="hero-name hero-name-left-enter block text-left">{PROFILE.firstName}</span>
        <span className="hero-name hero-name-right-enter block text-right">{PROFILE.lastName}</span>
      </h1>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="group relative h-[500px] min-[360px]:h-[540px] sm:h-[570px] md:h-[490px] lg:h-[540px] xl:h-[560px]">
          <div
            aria-hidden="true"
            className="hero-glow glow-boost pointer-events-none absolute z-0 left-1/2 top-24 h-[380px] w-[380px] -translate-x-1/2 sm:top-28 md:top-6 md:h-[440px] md:w-[440px] lg:h-[540px] lg:w-[540px]"
          />
          <div className="hero-portrait-enter absolute z-10 inset-x-0 top-20 mx-auto w-[320px] max-w-full sm:top-24 sm:w-[380px] md:top-0 md:w-[340px] lg:w-[430px] xl:w-[490px]">
            <img
              src={ASSETS.heroPortrait}
              alt="Bright Eduful in a tailored navy blazer"
              fetchPriority="high"
              tabIndex={-1}
              className="portrait-interactive cutout-fade aspect-[5/6] w-full object-cover object-top"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />

          <div className="absolute bottom-6 left-0 z-30 hidden max-w-[300px] md:block">
            <ExpertiseBadge />
            <p className="mt-4 text-lg font-medium leading-relaxed text-foreground">
              Building with purpose.
              <br />
              Securing what matters.
            </p>
            <a
              href={PROFILE.synthxosUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Co-Founder at Synthxos <ArrowUpRight weight="duotone" className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="absolute bottom-6 right-0 z-30 hidden flex-col items-end gap-3 md:flex">
            <Button
              asChild
              size="lg"
              className="cta-lift h-12 bg-foreground px-6 text-background hover:bg-foreground/90"
            >
              <Link to="/contact">
                Let’s connect <ArrowUpRight weight="duotone" />
              </Link>
            </Button>
            <Button asChild variant="link" className="text-muted-foreground">
              <a href="#experience">
                Explore my experience <ArrowDown weight="duotone" />
              </a>
            </Button>
          </div>
        </div>

        <div className="relative pb-8 text-center md:hidden">
          <ExpertiseBadge />
          <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-foreground">
            Building with purpose. Securing what matters.
          </p>
          <a
            href={PROFILE.synthxosUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            Co-Founder at Synthxos <ArrowUpRight weight="duotone" className="h-3.5 w-3.5" />
          </a>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-11 bg-foreground text-background hover:bg-foreground/90">
              <Link to="/contact">
                Let’s connect <ArrowUpRight weight="duotone" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-11">
              <a href="#experience">
                Experience <ArrowDown weight="duotone" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-y border-border/60 bg-background/80">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-3 px-5 py-5 sm:px-8">
          {CAPABILITIES.filter((_, i) => [0, 2, 3, 4, 6].includes(i)).map((cap) => (
            <span
              key={cap.label}
              className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground"
            >
              <span className="h-1 w-1 rounded-full bg-primary" />
              {cap.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
