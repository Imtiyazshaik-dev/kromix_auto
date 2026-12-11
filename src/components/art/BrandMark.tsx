// Monochrome monogram badges (original marks, not manufacturer trademarks)
export default function BrandMark({ name }: { name: string }) {
  const initials = name.split(/[\s-]/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
  return (
    <svg viewBox="0 0 120 40" className="h-8 w-auto" aria-hidden>
      <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="20" y="24.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" fontFamily="inherit">{initials}</text>
      <text x="42" y="24" fontSize="11.5" fontWeight="600" fill="currentColor" fontFamily="inherit" letterSpacing="-0.2">{name.length>13?name.slice(0,13):name}</text>
    </svg>
  );
}