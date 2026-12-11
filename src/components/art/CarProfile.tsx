import { Vehicle } from "@/data/catalog";

const BODY: Record<Vehicle["body"], { body: string; glass: string; roofY: number }> = {
  suv: {
    body: "M95 300 L82 246 Q84 224 122 216 L330 198 L438 124 Q450 112 476 112 L800 112 Q836 112 852 140 L906 216 Q922 230 922 256 L918 300 Z",
    glass: "M348 198 L444 132 L796 132 L856 198 Z",
    roofY: 112,
  },
  hatch: {
    body: "M95 300 L84 252 Q86 232 122 224 L320 204 L420 138 Q436 126 462 126 L740 126 Q790 128 830 176 L896 222 Q914 236 914 258 L910 300 Z",
    glass: "M338 204 L430 146 L738 146 L810 204 Z",
    roofY: 126,
  },
  offroad: {
    body: "M100 300 L92 238 Q94 220 124 214 L300 206 L330 128 Q334 116 352 116 L850 116 Q872 116 876 138 L912 240 Q920 258 918 300 Z",
    glass: "M346 206 L366 138 L842 138 L872 206 Z",
    roofY: 116,
  },
};

function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 296)`}>
      <circle r="66" fill="#0E1116" />
      <circle r="50" fill="#C9CED6" />
      <circle r="44" fill="#1B2028" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x="-3" y="-42" width="6" height="42" rx="3" fill="#C9CED6" transform={`rotate(${i * 36})`} />
      ))}
      <circle r="9" fill="#6B7380" />
    </g>
  );
}

export default function CarProfile({ vehicle, className = "" }: { vehicle: Vehicle; className?: string }) {
  const b = BODY[vehicle.body];
  const id = `g-${vehicle.slug}`;
  return (
    <svg viewBox="0 0 1000 420" className={className} role="img" aria-label={`${vehicle.brand} ${vehicle.model} side profile`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".32" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".04" />
          <stop offset="1" stopColor="#000" stopOpacity=".38" />
        </linearGradient>
        <radialGradient id={`${id}-s`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="500" cy="362" rx="440" ry="22" fill={`url(#${id}-s)`} />
      <path d={b.body} fill={vehicle.paint} />
      <path d={b.body} fill={`url(#${id})`} />
      <path d={b.glass} fill="#0F141B" opacity=".92" />
      <path d={b.glass} fill="#fff" opacity=".07" />
      <rect x="590" y={b.roofY + 18} width="6" height="80" fill={vehicle.paint} opacity=".9" />
      <rect x="320" y="238" width="520" height="3" fill="#000" opacity=".22" />
      <rect x="470" y="228" width="26" height="6" rx="3" fill="#0F141B" opacity=".7" />
      <path d="M88 252 L112 246 L112 262 L88 266 Z" fill="#F5E9B8" />
      <path d="M915 236 L896 232 L896 252 L918 256 Z" fill="#C0392B" />
      <rect x="86" y="292" width="834" height="10" rx="4" fill="#0F141B" opacity=".55" />
      <Wheel cx={270} />
      <Wheel cx={730} />
    </svg>
  );
}