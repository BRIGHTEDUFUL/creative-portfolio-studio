import { useId } from "react";

type SecurityGraphicProps = {
  variant: "Flag" | "ScanSearch" | "Radar";
};

// Hand-sketched mockups of each project, illustrative only, not screenshots of live systems.
export function SecurityGraphic({ variant }: SecurityGraphicProps) {
  const roughFilterId = `sketch-rough-${useId().replace(/:/g, "")}`;

  return (
    <div
      aria-hidden="true"
      className="project-sketch relative h-56 overflow-hidden sm:h-60 border-b border-border/60"
    >
      <svg viewBox="0 0 360 208" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
        <defs>
          <filter
            id={roughFilterId}
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="360"
            height="208"
          >
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="1.3" />
          </filter>
        </defs>
        <style>{`#${roughFilterId}-drawing path, #${roughFilterId}-drawing circle { filter: url(#${roughFilterId}); }`}</style>
        <g
          id={`${roughFilterId}-drawing`}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-foreground/80"
        >
          {/* window frame shared by all mockups */}
          <path d="M34 26H326V186H34Z" strokeWidth="1.6" fill="currentColor" fillOpacity={0.025} />
          <path d="M36 24H324M32 184H328" strokeWidth="0.6" opacity="0.5" />
          <path d="M34 44H326" strokeWidth="1.2" />
          <g className="text-primary">
            <circle cx="46" cy="35" r="3" />
            <circle cx="57" cy="35" r="3" />
            <circle cx="68" cy="35" r="3" />
          </g>
          {variant === "Flag" && <CtfSketch />}
          {variant === "ScanSearch" && <ScannerSketch />}
          {variant === "Radar" && <SiemSketch />}
        </g>
        {variant === "Flag" && (
          <Note x={248} y={14} text="solo build ✦" arrow="M266 18C292 10 310 22 300 58" />
        )}
        {variant === "ScanSearch" && (
          <Note x={232} y={202} text="exposure found!" arrow="M246 192C222 196 214 176 226 160" />
        )}
        {variant === "Radar" && (
          <Note x={232} y={202} text="anomaly spike" arrow="M244 192C220 190 222 104 236 92" />
        )}
      </svg>
    </div>
  );
}

function Label({
  x,
  y,
  children,
  tone = "text-muted-foreground",
  size = 8,
}: {
  x: number;
  y: number;
  children: string;
  tone?: string | undefined;
  size?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      stroke="none"
      fill="currentColor"
      className={`${tone} font-mono`}
      style={{ fontSize: size, whiteSpace: "pre" }}
    >
      {children}
    </text>
  );
}

function Note({ x, y, text, arrow }: { x: number; y: number; text: string; arrow: string }) {
  return (
    <g className="text-primary">
      <path
        d={arrow}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        markerEnd=""
      />
      <text x={x} y={y} fill="currentColor" className="font-sketch" style={{ fontSize: 15 }}>
        {text}
      </text>
    </g>
  );
}

function CtfSketch() {
  const tiles = [
    ["WEB", "100", true],
    ["CRYPTO", "200", true],
    ["PWN", "300", false],
    ["FORENSICS", "150", false],
    ["OSINT", "100", true],
    ["REV", "400", false],
  ] as const;
  return (
    <>
      <Label x={80} y={38} tone="text-muted-foreground">
        ctf.gctu / challenges
      </Label>
      {tiles.map(([cat, pts, solved], i) => {
        const x = 46 + (i % 3) * 64;
        const y = 54 + Math.floor(i / 3) * 44;
        return (
          <g key={cat} className={solved ? "text-signal" : undefined}>
            <path
              d={`M${x} ${y}H${x + 56}V${y + 36}H${x}Z`}
              strokeWidth="1.3"
              fill="currentColor"
              fillOpacity={solved ? 0.08 : 0.03}
            />
            {solved && <path d={`M${x + 44} ${y + 8}l3 3 6-7`} strokeWidth="1.4" />}
            <Label x={x + 6} y={y + 14} tone="text-foreground/80" size={8}>
              {cat}
            </Label>
            <Label x={x + 6} y={y + 29} tone="text-primary" size={10}>
              {pts}
            </Label>
          </g>
        );
      })}
      {/* flag input */}
      <path d="M46 152H226V170H46Z" strokeWidth="1.2" />
      <Label x={52} y={164} tone="text-signal" size={8}>
        {"GCTU{fl4g_c4ptur3d}"}
      </Label>
      <path d="M232 152H252V170H232Z" className="text-primary" strokeWidth="1.3" />
      <path d="M238 161h9m-3-3 3 3-3 3" className="text-primary" />
      {/* leaderboard */}
      <path d="M248 54V140" strokeWidth="0.8" opacity="0.5" />
      <Label x={256} y={62} tone="text-foreground/80" size={8}>
        SCOREBOARD
      </Label>
      {[86, 70, 52, 38].map((w, i) => (
        <g key={w}>
          <Label x={256} y={80 + i * 16} size={8}>{`#${i + 1}`}</Label>
          <path
            d={`M270 ${77 + i * 16}H${270 + w * 0.5}`}
            strokeWidth="4"
            className={i === 0 ? "text-primary" : undefined}
            opacity={i === 0 ? 1 : 0.45}
          />
        </g>
      ))}
    </>
  );
}

function ScannerSketch() {
  const rows = [
    ["22/tcp", "open", "ssh", false],
    ["80/tcp", "open", "http", false],
    ["443/tcp", "open", "https", false],
    ["3306/tcp", "open", "mysql", true],
    ["8080/tcp", "filtered", "proxy", false],
  ] as const;
  return (
    <>
      <Label x={80} y={38}>
        ~/scanner — python
      </Label>
      <Label x={46} y={60} tone="text-signal" size={8}>
        $ python scan.py --target 10.0.0.0/24
      </Label>
      <Label x={46} y={74} size={8}>
        PORT STATE SERVICE
      </Label>
      {rows.map(([port, state, svc, risk], i) => (
        <g key={port}>
          <Label
            x={46}
            y={90 + i * 14}
            tone={risk ? "text-primary" : "text-foreground/80"}
            size={8}
          >
            {`${port.padEnd(11)} ${state.padEnd(10)} ${svc}`}
          </Label>
        </g>
      ))}
      <path d="M42 124H200V136H42Z" className="text-primary" strokeWidth="1.3" />
      <Label x={46} y={174} tone="text-signal" size={8}>
        ✓ 254 hosts · 3 findings
      </Label>
      {/* network sketch */}
      <g className="text-data">
        <circle cx="270" cy="84" r="12" strokeWidth="1.3" />
        <path d="M264 84h12M270 78v12" />
        {[
          [232, 130],
          [270, 140],
          [308, 128],
        ].map(([cx, cy]) => (
          <g key={cx}>
            <path d={`M270 96L${cx} ${(cy ?? 0) - 9}`} strokeDasharray="3 3" />
            <path d={`M${(cx ?? 0) - 9} ${(cy ?? 0) - 7}h18v14h-18z`} strokeWidth="1.2" />
          </g>
        ))}
      </g>
      <circle cx="230" cy="130" r="14" className="text-primary" strokeWidth="1.4" />
    </>
  );
}

function SiemSketch() {
  const bars = [20, 28, 18, 34, 26, 30, 22, 64, 30, 24];
  return (
    <>
      <Label x={80} y={38}>
        siem / threat-hunting
      </Label>
      <Label x={46} y={60} tone="text-foreground/80" size={8}>
        EVENTS / HOUR
      </Label>
      <path d="M46 132H210" strokeWidth="1" opacity="0.6" />
      {bars.map((h, i) => (
        <path
          key={i}
          d={`M${54 + i * 15} 132V${132 - h}`}
          strokeWidth="7"
          className={h > 50 ? "text-primary" : "text-data"}
          opacity={h > 50 ? 1 : 0.6}
        />
      ))}
      <path
        d="M46 116C70 112 90 104 110 110S150 100 162 74 190 106 210 100"
        className="text-signal"
        strokeWidth="1.3"
      />
      {/* query bar */}
      <path d="M46 146H210V162H46Z" strokeWidth="1.1" />
      <Label x={52} y={157} tone="text-signal" size={8}>
        index=fw action=blocked | stats
      </Label>
      {/* alerts list */}
      <path d="M222 54V172" strokeWidth="0.8" opacity="0.5" />
      <Label x={230} y={62} tone="text-foreground/80" size={8}>
        ALERTS
      </Label>
      {[
        ["HIGH", "brute force", "text-primary"],
        ["MED", "port sweep", "text-data"],
        ["LOW", "geo login", "text-signal"],
      ].map(([sev, name, tone], i) => (
        <g key={sev} className={tone}>
          <path
            d={`M230 ${72 + i * 26}h88v20h-88z`}
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity={0.08}
          />
          <Label x={236} y={84 + i * 26} tone={tone} size={8}>{`${sev} · ${name}`}</Label>
        </g>
      ))}
    </>
  );
}
