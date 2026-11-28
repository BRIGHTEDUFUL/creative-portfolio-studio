import { Crosshair, Flag, Scan } from "@/components/portfolio-icons";

type SecurityGraphicProps = {
  variant: "Flag" | "ScanSearch" | "Radar";
};

// Abstract project schematics, not screenshots or claims about live system data.
export function SecurityGraphic({ variant }: SecurityGraphicProps) {
  const Icon = variant === "Flag" ? Flag : variant === "ScanSearch" ? Scan : Crosshair;
  return (
    <div
      aria-hidden="true"
      className="project-schematic relative h-40 overflow-hidden border-b border-border/60"
    >
      <svg
        viewBox="0 0 360 160"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full fill-none"
      >
        <g className="text-border" stroke="currentColor" strokeWidth="0.7">
          {[24, 56, 88, 120, 152, 184, 216, 248, 280, 312, 344].map((x) => (
            <path key={x} d={`M${x} 0V160`} />
          ))}
          {[16, 48, 80, 112, 144].map((y) => (
            <path key={y} d={`M0 ${y}H360`} />
          ))}
        </g>
        {variant === "Flag" ? (
          <>
            <g className="text-signal" stroke="currentColor" strokeWidth="1.5">
              <path d="M40 48H100L132 80H154M206 80H228L260 48H320M40 112H100L132 80M228 80L260 112H320" />
              {[40, 320].map((x) =>
                [48, 112].map((y) => (
                  <rect
                    key={`${x}-${y}`}
                    x={x - 7}
                    y={y - 7}
                    width="14"
                    height="14"
                    rx="2"
                    className="fill-card"
                  />
                )),
              )}
            </g>
            <g className="text-primary" stroke="currentColor">
              <path d="M144 44L180 24L216 44V100L180 120L144 100Z" opacity="0.4" />
              <path d="M136 39L180 14L224 39V105L180 130L136 105" opacity="0.2" />
              <path d="M173 144H187M180 137V151" />
            </g>
          </>
        ) : variant === "ScanSearch" ? (
          <>
            <g className="text-data" stroke="currentColor" opacity="0.7">
              <path d="M48 52V32H68M292 32H312V52M312 108V128H292M68 128H48V108" strokeWidth="2" />
              {[82, 114, 146, 178, 210, 242, 274].map((x, i) => (
                <g key={x}>
                  <rect x={x - 4} y={48 + (i % 3) * 24} width="8" height="8" rx="1" />
                  <path d={`M${x - 8} 112H${x + 8}`} opacity="0.4" />
                </g>
              ))}
            </g>
            <path d="M58 79H302" className="text-primary" stroke="currentColor" strokeWidth="2" />
            <path d="M58 65H302V79H58Z" className="fill-primary/10" />
            <circle cx="242" cy="100" r="13" className="text-primary" stroke="currentColor" />
          </>
        ) : (
          <>
            <g className="text-signal" stroke="currentColor">
              {[44, 56, 68, 80, 92, 104, 116, 128, 232, 244, 256, 268, 280, 292, 304, 316].map(
                (x, i) => (
                  <path
                    key={x}
                    d={`M${x} 112V${112 - ([22, 40, 30, 54, 70, 44, 60, 34][i % 8] ?? 32)}`}
                    strokeWidth="4"
                    opacity="0.35"
                  />
                ),
              )}
              <path d="M36 120H324" opacity="0.4" />
            </g>
            <path
              d="M36 90H72L88 72L104 96L120 86H142M218 86H236L252 56L268 94L284 80H324"
              className="text-data"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <g className="text-primary" stroke="currentColor">
              <circle cx="180" cy="80" r="43" opacity="0.25" />
              <path d="M180 26V35M180 125V134M126 80H135M225 80H234" />
            </g>
          </>
        )}
      </svg>
      <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center bg-card text-primary">
        <Icon weight="duotone" className="h-9 w-9" />
      </div>
    </div>
  );
}
