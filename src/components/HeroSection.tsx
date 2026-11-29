import { ArrowDown, ArrowUpRight, ShieldCheck } from "@/components/portfolio-icons";
import { ASSETS, CAPABILITIES, PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-20">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative h-[330px] min-[360px]:h-[390px] sm:h-[440px] md:h-[490px] xl:h-[560px]">
          <h1 className="hero-name pointer-events-none absolute inset-x-0 top-12 text-center font-display text-[64px] leading-none sm:top-16 sm:text-[112px] lg:text-[144px] xl:text-[160px]">
            {PROFILE.firstName} {PROFILE.lastName}
          </h1>
          <div className="absolute inset-x-0 top-0 mx-auto w-[320px] max-w-full sm:w-[380px] md:w-[430px] xl:w-[490px]">
            <img
              src={ASSETS.heroPortrait}
              alt="Bright Eduful in a tailored navy blazer"
              fetchPriority="high"
              className="cutout-fade aspect-[5/6] w-full object-cover object-top"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute bottom-6 left-0 hidden max-w-[245px] md:block lg:max-w-[280px]">
            <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase text-primary">
              <ShieldCheck weight="duotone" className="h-4 w-4 shrink-0" /> Cybersecurity Analyst
            </p>
            <p className="text-lg font-medium leading-relaxed text-foreground">
              Building with purpose.
              <br />
              Securing what matters.
            </p>
            <a
              href={PROFILE.synthxosUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
            >
              Co-Founder at Synthxos <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="absolute bottom-6 right-0 hidden flex-col items-end gap-3 md:flex">
            <Button
              asChild
              size="lg"
              className="h-12 bg-foreground px-6 text-background hover:bg-foreground/90"
            >
              <a href="#contact">
                Let’s connect <ArrowUpRight weight="duotone" />
              </a>
            </Button>
            <Button asChild variant="link" className="text-muted-foreground">
              <a href="#experience">
                Explore my experience <ArrowDown weight="duotone" />
              </a>
            </Button>
          </div>
        </div>
        <div className="relative pb-8 text-center md:hidden">
          <p className="mb-3 font-heading text-xl font-bold text-foreground">{PROFILE.name}</p>
          <p className="flex items-center justify-center gap-2 font-mono text-[11px] uppercase text-primary">
            <ShieldCheck weight="duotone" className="h-4 w-4 shrink-0" /> Cybersecurity Analyst ·
            Co-Founder
          </p>
          <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-foreground">
            Building with purpose. Securing what matters.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-11 bg-foreground text-background hover:bg-foreground/90">
              <a href="#contact">
                Let’s connect <ArrowUpRight weight="duotone" />
              </a>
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
