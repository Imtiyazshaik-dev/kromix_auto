import { Accessory } from "@/data/catalog";

export default function ProductArt({ type, angle = 0, className = "" }: { type: Accessory["art"]; angle?: number; className?: string }) {
  const rot = [0, -14, 18][angle % 3];
  const sc = [1, 1.08, 0.94][angle % 3];
  const ink = "#1A1D22", mid = "#5A5A5A", pale = "#D9D6CE";
  const art = (() => {
    switch (type) {
      case "wheel": return (<g><circle r="92" fill={ink} /><circle r="74" fill="#B9BEC7" /><circle r="66" fill="#252A32" />{Array.from({length:12}).map((_,i)=><path key={i} d="M-5 -62 L5 -62 L9 -14 L-9 -14 Z" fill="#C9CED6" transform={`rotate(${i*30})`} />)}<circle r="16" fill="#6B7380" /><circle r="5" fill={ink} /></g>);
      case "spoiler": return (<g><path d="M-140 10 Q-90 -34 20 -38 L150 -30 Q170 -28 160 -14 L130 -6 Q40 -16 -60 14 Z" fill="#14171B" /><path d="M-130 6 Q-80 -26 10 -30" stroke="#3A404A" strokeWidth="3" fill="none" /><rect x="-90" y="10" width="14" height="26" fill={mid} /><rect x="60" y="-8" width="14" height="30" fill={mid} /></g>);
      case "seat": return (<g><path d="M-60 -110 Q-70 -120 -40 -124 L40 -124 Q70 -120 60 -110 L66 20 L-66 20 Z" fill="#23272D" /><path d="M-90 20 Q-96 10 -70 6 L70 6 Q96 10 90 20 L84 50 Q0 62 -84 50 Z" fill="#2C3138" /><path d="M-40 -100 L40 -100 M-40 -70 L40 -70 M-40 -40 L40 -40" stroke="#4A515C" strokeWidth="4" strokeDasharray="2 8" /><rect x="-60" y="50" width="120" height="16" fill={mid} /></g>);
      case "liner": return (<g><path d="M-120 -80 L100 -90 L130 70 L-110 90 Z" fill="#202429" /><path d="M-100 -62 L84 -70 L108 54 L-92 70 Z" fill="none" stroke="#3B424C" strokeWidth="3" /><path d="M-60 -40 L40 -44 M-56 -10 L50 -14 M-52 20 L58 16" stroke="#3B424C" strokeWidth="3" /></g>);
      case "led": return (<g><rect x="-140" y="-32" width="280" height="64" rx="12" fill={ink} /><rect x="-128" y="-20" width="256" height="40" rx="8" fill="#EEF3F8" />{Array.from({length:8}).map((_,i)=><rect key={i} x={-116+i*30} y="-14" width="22" height="28" rx="4" fill="#FFFFFF" stroke="#C9D2DB" />)}</g>);
      case "cover": return (<g><path d="M-150 60 Q-150 -10 -90 -40 Q-40 -80 40 -72 Q130 -60 150 20 L150 60 Z" fill="#8C939C" /><path d="M-100 40 Q-60 -10 -10 -20 M20 40 Q50 -20 100 -10" stroke="#6E757E" strokeWidth="3" fill="none" /></g>);
      case "mudflap": return (<g><path d="M-60 -90 L60 -90 L70 90 Q0 104 -70 90 Z" fill="#1B1E22" /><rect x="-40" y="-70" width="80" height="14" rx="3" fill="#3A3F46" /><circle cx="-30" cy="-45" r="6" fill={mid} /><circle cx="30" cy="-45" r="6" fill={mid} /></g>);
      case "sunshade": return (<g><path d="M-130 70 L-90 -70 L100 -70 L130 70 Z" fill="#C8CDD3" /><path d="M-110 40 L-80 -50 M-60 56 L-40 -60 M0 60 L10 -60 M60 56 L70 -60" stroke="#A0A7AF" strokeWidth="2" /></g>);
      case "camera": return (<g><rect x="-90" y="-60" width="180" height="120" rx="14" fill={ink} /><circle cx="0" cy="0" r="40" fill="#0A0C0F" /><circle cx="0" cy="0" r="24" fill="#2B3A52" /><circle cx="-8" cy="-8" r="7" fill="#7FA3D6" opacity=".7" /></g>);
      case "carekit": return (<g><rect x="-100" y="-80" width="70" height="150" rx="10" fill="#1E2630" /><rect x="-90" y="-50" width="50" height="40" rx="4" fill="#E8E4DA" /><rect x="-10" y="-30" width="70" height="110" rx="10" fill="#E8E4DA" /><rect x="-2" y="-10" width="54" height="30" rx="4" fill="#1E2630" /><rect x="70" y="0" width="60" height="80" rx="8" fill="#9AA3AE" /></g>);
      case "grille": return (<g><rect x="-130" y="-60" width="260" height="120" rx="16" fill="#101215" />{Array.from({length:6}).flatMap((_,r)=>Array.from({length:12}).map((_,c)=><circle key={`${r}-${c}`} cx={-110+c*20+(r%2)*10} cy={-42+r*17} r="6" fill="#262B31" />))}<rect x="-130" y="-60" width="260" height="120" rx="16" fill="none" stroke="#3A3F46" strokeWidth="3" /></g>);
      case "rails": return (<g><rect x="-150" y="-30" width="300" height="12" rx="6" fill="#AEB4BC" /><rect x="-150" y="30" width="300" height="12" rx="6" fill="#AEB4BC" /><rect x="-90" y="-50" width="14" height="110" rx="6" fill="#8C939C" /><rect x="76" y="-50" width="14" height="110" rx="6" fill="#8C939C" /></g>);
    }
  })();
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-hidden>
      <rect width="400" height="300" fill="#F7F6F3" />
      <ellipse cx="200" cy="262" rx="130" ry="12" fill="#000" opacity=".08" />
      <g transform={`translate(200 150) rotate(${rot}) scale(${sc})`} style={{ transition: "transform .5s cubic-bezier(.2,.7,.2,1)" }}>{art}</g>
      <rect width="400" height="300" fill="none" stroke={pale} />
    </svg>
  );
}