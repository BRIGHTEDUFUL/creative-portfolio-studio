import { useId } from "react";
import type { ReactNode } from "react";

type SecurityGraphicProps = {
  variant: "Flag" | "ScanSearch" | "Radar";
};

const STUDIES = {
  Flag: { number: "01", title: "CHALLENGE PLATFORM", note: "built from the ground up" },
  ScanSearch: { number: "02", title: "NETWORK RECONNAISSANCE", note: "trace the exposure" },
  Radar: { number: "03", title: "THREAT INVESTIGATION", note: "find the signal" },
};

// Purpose-built interface studies, not screenshots or real operational data.
export function SecurityGraphic({ variant }: SecurityGraphicProps) {
  const id = `project-study-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const study = STUDIES[variant];
  return (
    <div
      aria-hidden="true"
      className="project-sketch relative aspect-[11/7] w-full overflow-hidden border-b border-border/60"
    >
      <svg
        viewBox="0 0 440 280"
        className="project-study h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width="440" height="280">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="0.65" />
          </filter>
        </defs>
        <g className="text-muted-foreground/35" strokeWidth="0.7">
          <path d="M14 38h10m-5-5v10M416 38h10m-5-5v10M14 244h10m-5-5v10M416 244h10m-5-5v10" />
          <path d="M26 30h388M26 27v6m388-6v6" strokeDasharray="2 4" />
        </g>
        <Label x={26} y={19} size={9}>{`${study.number} / ${study.title}`}</Label>
        <Label x={414} y={19} size={9} anchor="end">
          INTERFACE STUDY
        </Label>
        <g filter={`url(#${id})`} className="text-muted-foreground/20" strokeWidth="0.9">
          <path d="M34 48H422V250H34Z" />
          <path d="M26 244l8 6m380-6 8 6" />
        </g>
        <rect
          x="26"
          y="38"
          width="388"
          height="206"
          rx="5"
          className="fill-background stroke-foreground/25"
        />
        <path d="M26 65h388" className="text-foreground/15" />
        <g className="text-muted-foreground/55">
          {[39, 49, 59].map((x) => (
            <circle key={x} cx={x} cy="51" r="2.2" fill="currentColor" stroke="none" />
          ))}
        </g>
        <Label x={77} y={55} size={9} tone="text-foreground/75">
          {variant === "Flag"
            ? "ACS / Capture the Flag"
            : variant === "ScanSearch"
              ? "recon / network scanner"
              : "security / investigation workspace"}
        </Label>
        {variant === "Flag" && <CtfStudy />}
        {variant === "ScanSearch" && <ScannerStudy />}
        {variant === "Radar" && <SiemStudy />}
        <g className="text-primary/80" filter={`url(#${id})`} strokeWidth="1.1">
          <path
            d={
              variant === "Flag"
                ? "M273 256q-32 10-54-8m0 0 3 6m-3-6 7 1"
                : variant === "ScanSearch"
                  ? "M279 259q40 4 65-19m0 0-7 1m7-1-1 6"
                  : "M267 258q-24-7-31-33m0 0-3 7m3-7 6 4"
            }
          />
        </g>
        <text
          x="30"
          y="269"
          fontSize="17"
          stroke="none"
          fill="currentColor"
          className="font-sketch text-primary"
        >
          {study.note}
        </text>
      </svg>
    </div>
  );
}

function Label({
  x,
  y,
  children,
  tone = "text-muted-foreground",
  size = 10,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: ReactNode;
  tone?: string;
  size?: number;
  anchor?: "start" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor={anchor}
      stroke="none"
      fill="currentColor"
      className={`${tone} font-mono`}
    >
      {children}
    </text>
  );
}

function CtfStudy() {
  const tiles = [
    { label: "WEB", pts: "100", solved: true },
    { label: "CRYPTO", pts: "200", solved: true },
    { label: "FORENSICS", pts: "150", solved: false },
    { label: "OSINT", pts: "100", solved: true },
  ];
  return (
    <>
      <Label x={40} y={85} size={11} tone="text-foreground">
        Challenge arena
      </Label>
      <Label x={40} y={99} size={9}>
        Explore · solve · capture
      </Label>
      {tiles.map((tile, i) => {
        const x = 40 + (i % 2) * 116;
        const y = 110 + Math.floor(i / 2) * 46;
        return (
          <g key={tile.label}>
            <rect
              x={x}
              y={y}
              width="106"
              height="38"
              rx="3"
              className={
                tile.solved
                  ? "fill-signal/5 stroke-signal/35"
                  : "fill-secondary/40 stroke-foreground/15"
              }
            />
            <path
              d={`M${x + 9} ${y + 9}h7m-7 4h4`}
              className={tile.solved ? "text-signal" : "text-data"}
            />
            <Label x={x + 24} y={y + 15} size={10} tone="text-foreground">
              {tile.label}
            </Label>
            <Label x={x + 9} y={y + 29} size={9}>{`${tile.pts} pts`}</Label>
            {tile.solved ? (
              <path d={`M${x + 86} ${y + 25}l3 3 6-7`} className="text-signal" strokeWidth="1.5" />
            ) : (
              <circle cx={x + 92} cy={y + 26} r="3" className="text-muted-foreground/50" />
            )}
          </g>
        );
      })}
      <path d="M274 78v114" className="text-foreground/15" />
      <Label x={288} y={85} size={10} tone="text-foreground">
        RANKINGS
      </Label>
      {[86, 64, 45].map((w, i) => (
        <g key={w}>
          <Label
            x={288}
            y={109 + i * 27}
            size={10}
            tone={i === 0 ? "text-primary" : "text-muted-foreground"}
          >{`0${i + 1}`}</Label>
          <rect
            x="312"
            y={101 + i * 27}
            width={w}
            height="5"
            rx="1"
            className={i === 0 ? "fill-primary" : "fill-data/45"}
            stroke="none"
          />
          <path d={`M312 ${112 + i * 27}h${w * 0.6}`} className="text-foreground/20" />
        </g>
      ))}
      <rect
        x="40"
        y="210"
        width="358"
        height="23"
        rx="3"
        className="fill-signal/5 stroke-signal/25"
      />
      <Label x={49} y={225} size={10} tone="text-signal">
        {"GCTU{fl4g_c4ptur3d}"}
      </Label>
      <Label x={387} y={225} size={9} tone="text-signal" anchor="end">
        ACCEPTED ✓
      </Label>
    </>
  );
}

function ScannerStudy() {
  const rows = [
    { port: "22", service: "ssh", state: "open" },
    { port: "80", service: "http", state: "open" },
    { port: "443", service: "https", state: "open" },
    { port: "3306", service: "mysql", state: "exposed" },
  ];
  return (
    <>
      <Label x={40} y={85} size={9} tone="text-signal">
        $ scan --target 10.0.0.0/24
      </Label>
      <path d="M40 96h220" className="text-foreground/15" />
      <Label x={40} y={112} size={9}>
        PORT
      </Label>
      <Label x={102} y={112} size={9}>
        SERVICE
      </Label>
      <Label x={183} y={112} size={9}>
        STATE
      </Label>
      {rows.map((row, i) => (
        <g key={row.port}>
          {i === 3 && (
            <rect
              x="35"
              y="173"
              width="225"
              height="22"
              rx="2"
              className="fill-primary/10 stroke-primary/50"
            />
          )}
          <Label x={40} y={132 + i * 19} tone={i === 3 ? "text-primary" : "text-foreground/85"}>
            {row.port}
          </Label>
          <Label x={102} y={132 + i * 19} tone={i === 3 ? "text-primary" : "text-foreground/85"}>
            {row.service}
          </Label>
          <Label x={183} y={132 + i * 19} tone={i === 3 ? "text-primary" : "text-signal"}>
            {row.state}
          </Label>
        </g>
      ))}
      <path d="M274 78v153" className="text-foreground/15" />
      <Label x={290} y={85} size={9}>
        HOST TOPOLOGY
      </Label>
      <g className="text-data/60" strokeWidth="1.1">
        <path d="M344 120v20h-41v17m41-17h41v17m-41-17v46" strokeDasharray="3 4" />
        <rect
          x="328"
          y="101"
          width="32"
          height="20"
          rx="3"
          className="fill-data/5 stroke-data/65"
        />
        <path d="M334 107h20m-20 6h12" />
        <rect x="291" y="159" width="24" height="17" rx="2" />
        <rect x="373" y="159" width="24" height="17" rx="2" />
        <path d="M296 181h14m68 0h14" />
      </g>
      <g className="text-primary">
        <rect x="328" y="188" width="32" height="23" rx="3" className="fill-primary/10" />
        <path d="M334 196h20m-20 7h12" />
        <circle cx="364" cy="188" r="5" className="fill-background" />
        <path d="M364 185v3m0 2v.1" />
      </g>
      <Label x={40} y={222} size={9} tone="text-signal">
        ✓ Scan complete
      </Label>
      <Label x={260} y={222} size={9} anchor="end">
        Review exposed service →
      </Label>
    </>
  );
}

function SiemStudy() {
  const bars = [15, 24, 18, 32, 24, 27, 40, 76, 35, 23, 19, 28];
  return (
    <>
      <Label x={40} y={85} size={10} tone="text-foreground">
        Event activity
      </Label>
      <Label x={256} y={85} size={9} anchor="end">
        24 HOURS
      </Label>
      {[112, 137, 162].map((y) => (
        <path key={y} d={`M40 ${y}h216`} className="text-foreground/10" strokeDasharray="2 4" />
      ))}
      <rect x="167" y="98" width="25" height="90" rx="2" className="fill-primary/5" stroke="none" />
      {bars.map((height, i) => (
        <rect
          key={i}
          x={46 + i * 17}
          y={185 - height}
          width="7"
          height={height}
          rx="1"
          className={i === 7 ? "fill-primary" : "fill-data/55"}
          stroke="none"
        />
      ))}
      <path
        d="M40 188h216M43 169l17-7 17 6 17-17 17 6 17-10 17 2 17-19 17-34 17 49 17 9 17-7 17 5"
        className="text-signal/85"
        strokeWidth="1.3"
      />
      <circle cx="179" cy="96" r="3" className="fill-background text-primary" strokeWidth="1.5" />
      <Label x={40} y={202} size={9}>
        00:00
      </Label>
      <Label x={256} y={202} size={9} anchor="end">
        23:59
      </Label>
      <path d="M274 78v126" className="text-foreground/15" />
      <Label x={289} y={85} size={10} tone="text-foreground">
        ALERT QUEUE
      </Label>
      {[
        { severity: "HIGH", label: "Brute force", tone: "text-primary" },
        { severity: "MED", label: "Port sweep", tone: "text-data" },
        { severity: "LOW", label: "Geo login", tone: "text-signal" },
      ].map((alert, i) => (
        <g key={alert.severity}>
          <rect
            x="287"
            y={99 + i * 33}
            width="112"
            height="28"
            rx="3"
            className="fill-secondary/50 stroke-foreground/10"
          />
          <path d={`M287 ${104 + i * 33}v18`} className={alert.tone} strokeWidth="2" />
          <Label x={296} y={111 + i * 33} size={8} tone={alert.tone}>
            {alert.severity}
          </Label>
          <Label x={296} y={121 + i * 33} size={9} tone="text-foreground/85">
            {alert.label}
          </Label>
        </g>
      ))}
      <rect
        x="40"
        y="215"
        width="359"
        height="18"
        rx="2"
        className="fill-signal/5 stroke-signal/20"
      />
      <Label x={47} y={227} size={9} tone="text-signal">
        › index=fw action=blocked | stats count
      </Label>
    </>
  );
}
