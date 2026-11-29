import { ArrowDown, ArrowUpRight, ShieldStar } from "@/components/portfolio-icons";
import { ASSETS, CAPABILITIES, PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

function ExpertiseBadge() {
  return (
    <div
      className="hero-badge inline-flex items-center gap-3 py-2 pl-2 pr-5"
      aria-label="Cybersecurity Expert"
    >
      <span className="hero-badge-mark grid h-12 w-11 shrink-0 place-items-center">
        <ShieldStar weight="duotone" className="h-7 w-7 text-primary" aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
          Cybersecurity
        </span>
        <span className="font-heading text-base font-bold uppercase tracking-[0.08em] text-foreground">
          Expert
        </span>
      </span>
      <span aria-hidden="true" className="ml-1 hidden h-7 w-px bg-border sm:block" />
      <span className="hidden font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-primary sm:block">
        Defense
        <br />
        Engineering
      </span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-20">
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative grid gap-5 py-8 sm:py-10 md:min-h-[620px] md:grid-cols-[minmax(0,1.08fr)_minmax(300px,0.92fr)] md:grid-rows-[auto_auto] md:gap-x-2 md:gap-y-0 lg:min-h-[670px]">
          <div className="relative z-20 md:col-start-1 md:row-start-1 md:self-end md:pt-12">
            <ExpertiseBadge />
            <h1 className="mt-6 font-display text-[clamp(5rem,24vw,7.5rem)] leading-[0.82] sm:text-[8.5rem] md:mt-7 md:text-[clamp(5.25rem,10vw,8.75rem)] xl:text-[10rem]">
              <span className="block text-foreground">{PROFILE.firstName}</span>
              <span className="text-ember block">{PROFILE.lastName}</span>
            </h1>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[380px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-[490px] md:self-center lg:translate-x-4">
            <div aria-hidden="true" className="hero-spotlight absolute -inset-16" />
            <div
              aria-hidden="true"
              className="absolute left-[8%] right-[8%] top-[7%] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
            />
            <img
              src={ASSETS.heroPortrait}
              alt="Bright Eduful in a tailored navy blazer"
              fetchPriority="high"
              className="cutout-fade relative aspect-[5/6] w-full object-cover object-top"
            />
          </div>

          <div className="relative z-20 md:col-start-1 md:row-start-2 md:self-start md:pb-12 md:pt-7">
            <p className="max-w-sm text-lg font-medium leading-relaxed text-foreground">
              Building with purpose.
              <br />
              Securing what matters.
            </p>
            <a
              href={PROFILE.synthxosUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Co-Founder at Synthxos <ArrowUpRight weight="duotone" className="h-3.5 w-3.5" />
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 bg-foreground px-6 text-background hover:bg-foreground/90"
              >
                <a href="#contact">
                  Let’s connect <ArrowUpRight weight="duotone" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12">
                <a href="#experience">
                  Explore experience <ArrowDown weight="duotone" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-border/60 bg-background/80">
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
