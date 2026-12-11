"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type Variant = "dark" | "light" | "outline";

interface Props {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  full?: boolean;
  className?: string;
  type?: "button" | "submit";
}

export default function CtaButton({ children, variant = "dark", href, onClick, disabled, full, className = "", type = "button" }: Props) {
  const cls = `cta cta-${variant} ${full ? "cta-full" : ""} ${className}`.trim();
  const inner = (
    <>
      <span>{children}</span>
      <span className="cta-box" aria-hidden><ArrowRight size={16} strokeWidth={2} /></span>
    </>
  );
  if (href) return <Link href={href} onClick={onClick} className={cls}>{inner}</Link>;
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{inner}</button>;
}