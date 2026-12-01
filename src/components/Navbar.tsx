import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "@/components/portfolio-icons";
import { PROFILE } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Expertise", hash: "security" },
  { label: "Experience", hash: "experience" },
  { label: "Projects", hash: "projects" },
  { label: "Credentials", hash: "credentials" },
  { label: "About", hash: "story" },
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
        <Link
          to="/"
          hash="home"
          onClick={() => setOpen(false)}
          aria-label={`${PROFILE.name} — back to top`}
          className="group flex min-w-0 items-center gap-3"
        >
          <span className="relative shrink-0">
            <span className="nav-mark grid h-11 w-10 place-items-center font-display text-lg leading-none tracking-[0.06em] transition-transform duration-300 group-hover:rotate-[30deg]">
              <span className="transition-transform duration-300 group-hover:-rotate-[30deg]">
                <span className="text-foreground">B</span>
                <span className="text-primary">E</span>
              </span>
            </span>
            <span className="absolute -right-0.5 bottom-1 h-2 w-2 rounded-full bg-signal ring-2 ring-background motion-safe:animate-pulse" />
          </span>
          <span className="hidden min-w-0 flex-col leading-tight min-[360px]:flex">
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Secure by design
            </span>
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
              Defend · Build · Lead
            </span>
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <Button
              key={item.hash}
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
            >
              <Link to="/" hash={item.hash}>
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <Link to="/contact">
              Get in touch <ArrowUpRight weight="duotone" />
            </Link>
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
              key={item.hash}
              asChild
              variant="ghost"
              className="flex h-12 w-full justify-start"
            >
              <Link to="/" hash={item.hash} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </Button>
          ))}
          <Button asChild className="mt-3 h-11 w-full">
            <Link to="/contact" onClick={() => setOpen(false)}>
              Get in touch <ArrowUpRight weight="duotone" />
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
