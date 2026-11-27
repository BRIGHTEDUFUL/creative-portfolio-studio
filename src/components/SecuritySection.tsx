import { ShieldCheck, Radar, Flame, Cloud, Terminal, Network } from "lucide-react";
import { CERTIFICATIONS, PROJECTS } from "@/data/portfolio";

const DOMAINS = [
  { icon: Radar, title: "Threat analysis & hunting", tools: "Splunk · ELK · Log analysis" },
  { icon: ShieldCheck, title: "Vulnerability management", tools: "Nmap · Python · Risk scoring" },
  { icon: Flame, title: "Incident response", tools: "Playbooks · Containment · Root cause" },
  { icon: Cloud, title: "Cloud security", tools: "Microsoft Azure · IAM" },
  { icon: Terminal, title: "Penetration testing", tools: "Kali Linux · OSINT · API testing" },
  { icon: Network, title: "Network defense", tools: "Fortinet · Traffic analysis" },
];

export function SecuritySection() {
  return (
    <section id="security" className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase text-primary">Cybersecurity & engineering</p>
            <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold text-foreground sm:text-5xl">
              A security-first mindset.
              <br />
              <span className="text-muted-foreground">From defense to delivery.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              I combine cybersecurity knowledge with hands-on product development — from security
              and networking at Ghana Air Force Headquarters to building a complete CTF platform and
              co-founding Synthxos.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 border-y border-border/60 py-5">
            {[
              { value: CERTIFICATIONS.length, label: "Certifications" },
              { value: PROJECTS.length, label: "Projects" },
              { value: "BSc", label: "Cybersecurity" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl text-foreground">{stat.value}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((domain) => (
            <div key={domain.title} className="flex min-w-0 gap-4 border-b border-border/60 py-6">
              <domain.icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-heading text-base font-bold text-foreground">{domain.title}</h3>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
                  {domain.tools}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
