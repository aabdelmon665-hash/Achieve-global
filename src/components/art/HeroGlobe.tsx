/**
 * Globe centred on Türkiye: continent outlines, Türkiye highlighted in gold and
 * Istanbul marked. Route end points are illustrative and do not represent
 * specific markets or clients.
 */
import { GLOBE, ISTANBUL, LAND_PATH, TURKIYE_PATH } from "./globe-data";

const { r: R, cx: CX, cy: CY } = GLOBE;
const toRad = (d: number) => (d * Math.PI) / 180;
const cLat = Math.cos(toRad(GLOBE.lat0));
const sLat = Math.sin(toRad(GLOBE.lat0));

/** Orthographic projection matching globe-data.ts. */
function project(lat: number, lon: number): [number, number] {
  const la = toRad(lat);
  const lo = toRad(lon - GLOBE.lon0);
  const x = Math.cos(la) * Math.sin(lo);
  const y = cLat * Math.sin(la) - sLat * Math.cos(la) * Math.cos(lo);
  return [CX + R * x, CY - R * y];
}

const destinations: [number, number][] = [
  [51.5, -0.1], [48.2, 16.4], [52.5, 13.4], [45.5, 9.2], [25.2, 55.3], [24.7, 46.7], [29.4, 48], [30, 31.2], [36.8, 10.2], [6.5, 3.4], [-1.3, 36.8], [33.9, 35.5], [40.4, 49.9],
].map(([lat, lon]) => project(lat, lon));

function arc([x1, y1]: [number, number], [x2, y2]: [number, number]) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  // Lift the control point perpendicular to the chord, away from the globe centre.
  let nx = -dy / len;
  let ny = dx / len;
  if ((mx - CX) * nx + (my - CY) * ny < 0) { nx = -nx; ny = -ny; }
  const lift = Math.min(46, len * 0.3);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${(mx + nx * lift).toFixed(1)} ${(my + ny * lift).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export function HeroGlobe({ label, tone = "dark", className = "" }: { label?: string; tone?: "dark" | "light"; className?: string }) {
  const dark = tone === "dark";
  const line = dark ? "#FFFFFF" : "#14243A";
  const ocean = dark ? "#0F1D31" : "#E9EEF4";
  const land = dark ? "#2F4C74" : "#C5D0DE";
  const coast = dark ? "#9DB3D1" : "#5A6E8A";
  const [ix, iy] = ISTANBUL;
  const id = `globe-${tone}`;

  return (
    <svg viewBox="0 0 560 560" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={dark ? "#2A4466" : "#FFFFFF"} stopOpacity={dark ? 0.55 : 1} />
          <stop offset="100%" stopColor={dark ? "#14243A" : "#F4F6F8"} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-shade`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={dark ? 0.08 : 0.5} />
          <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity={dark ? 0.35 : 0.08} />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      <circle cx={CX} cy={CY} r={R + 50} fill={`url(#${id}-glow)`} />

      {/* outer instrument ring */}
      <circle cx={CX} cy={CY} r={R + 30} fill="none" stroke={line} strokeOpacity={0.1} />
      {Array.from({ length: 72 }, (_, i) => {
        const a = toRad(i * 5);
        const r1 = R + 30;
        const r2 = R + (i % 6 === 0 ? 40 : 35);
        return (
          <line
            key={i}
            x1={CX + r1 * Math.cos(a)} y1={CY + r1 * Math.sin(a)}
            x2={CX + r2 * Math.cos(a)} y2={CY + r2 * Math.sin(a)}
            stroke={line} strokeOpacity={i % 6 === 0 ? 0.3 : 0.1}
          />
        );
      })}

      {/* ocean, land and Türkiye */}
      <circle cx={CX} cy={CY} r={R} fill={ocean} />
      <g clipPath={`url(#${id}-clip)`}>
        <path d={LAND_PATH} fill={land} stroke={coast} strokeOpacity={dark ? 0.55 : 0.7} strokeWidth="0.7" strokeLinejoin="round" />
        <path d={TURKIYE_PATH} fill="#C9A45C" stroke="#F1DEB0" strokeWidth="1" strokeLinejoin="round" />
        <circle cx={CX} cy={CY} r={R} fill={`url(#${id}-shade)`} />
      </g>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke={line} strokeOpacity={dark ? 0.35 : 0.4} strokeWidth="1.25" />

      {/* routes */}
      <g fill="none" stroke="#D8C6A0" strokeWidth="1.2" strokeLinecap="round">
        {destinations.map((d, i) => (
          <path key={i} d={arc(ISTANBUL, d)} strokeOpacity={0.8} strokeDasharray={i % 3 === 0 ? "0" : "3 4"} />
        ))}
      </g>
      {destinations.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill={ocean} stroke="#D8C6A0" strokeWidth="1.2" />
      ))}

      {/* Istanbul */}
      <circle cx={ix} cy={iy} r="15" fill="#C9A45C" fillOpacity="0.22" />
      <circle cx={ix} cy={iy} r="6" fill="#FFFFFF" stroke="#B69A65" strokeWidth="2.5" />
      {label && (
        <g>
          <line x1={ix + 7} y1={iy - 8} x2={ix + 34} y2={iy - 62} stroke="#D8C6A0" strokeWidth="1" />
          <text
            x={ix + 38}
            y={iy - 82}
            textAnchor="start"
            fill={line}
            fontSize="15"
            letterSpacing="2.5"
            fontFamily="Inter Variable, Arial, sans-serif"
            fontWeight="700"
          >
            {label}
          </text>
          <text
            x={ix + 38}
            y={iy - 66}
            textAnchor="start"
            fill="#D8C6A0"
            fontSize="10.5"
            letterSpacing="2.5"
            fontFamily="Inter Variable, Arial, sans-serif"
            fontWeight="600"
          >
            TÜRKİYE
          </text>
        </g>
      )}
    </svg>
  );
}
