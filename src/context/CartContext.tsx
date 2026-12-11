"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Install } from "@/data/catalog";

export interface CartLine { slug: string; qty: number; install: Install }
interface Ctx { lines: CartLine[]; count: number; open: boolean; setOpen: (o:boolean)=>void; add:(slug:string, install?:Install)=>void; remove:(slug:string)=>void; setQty:(slug:string,q:number)=>void; setInstall:(slug:string,i:Install)=>void; clear:()=>void }
const C = createContext<Ctx | null>(null);
const KEY = "apex-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const r = localStorage.getItem(KEY); if (r) setLines(JSON.parse(r)); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch {} } }, [lines, ready]);
  const add = (slug:string, install:Install="DIY") => { setLines(p => p.find(l=>l.slug===slug) ? p.map(l=>l.slug===slug?{...l,qty:l.qty+1}:l) : [...p,{slug,qty:1,install}]); setOpen(true); };
  return <C.Provider value={{ lines, count: lines.reduce((n,l)=>n+l.qty,0), open, setOpen, add,
    remove:s=>setLines(p=>p.filter(l=>l.slug!==s)),
    setQty:(s,q)=>setLines(p=>q<=0?p.filter(l=>l.slug!==s):p.map(l=>l.slug===s?{...l,qty:q}:l)),
    setInstall:(s,i)=>setLines(p=>p.map(l=>l.slug===s?{...l,install:i}:l)),
    clear:()=>setLines([]) }}>{children}</C.Provider>;
}
export const useCart = () => { const c = useContext(C); if (!c) throw new Error("CartProvider missing"); return c; };