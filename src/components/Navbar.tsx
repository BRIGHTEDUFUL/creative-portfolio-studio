import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "@/components/portfolio-icons";
import { PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Expertise", href: "#security" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "About", href: "#story" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto grid h-20 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:flex sm:justify-between sm:px-8">
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="min-w-0 truncate font-heading text-sm font-bold uppercase text-foreground"
        >
          <span className="italic">{PROFILE.firstName}</span>{" "}
          <span className="font-normal text-muted-foreground">{PROFILE.lastName}</span>
          <span className="text-primary">.</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <Button
              key={item.href}
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
            >
              <a href={item.href}>{item.label}</a>
            </Button>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <a href="#contact">
              Get in touch <ArrowUpRight weight="duotone" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden"
          >
            {open ? <X weight="duotone" /> : <Menu weight="duotone" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-border bg-background px-5 pb-5 pt-3 lg:hidden"
        >
          {NAV_LINKS.map((item) => (
            <Button
              key={item.href}
              asChild
              variant="ghost"
              className="flex h-12 w-full justify-start"
            >
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </Button>
          ))}
          <Button asChild className="mt-3 h-11 w-full">
            <a href="#contact" onClick={() => setOpen(false)}>
              Get in touch <ArrowUpRight weight="duotone" />
            </a>
          </Button>
        </nav>
      )}
    </header>
  );
}
