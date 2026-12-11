"use client";
import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";
import { VEHICLES, Vehicle, Zone } from "@/data/catalog";

export interface SavedCar { id: string; slug: string; variant: string; year: number }
interface Ctx {
  cars: SavedCar[]; active: SavedCar | null; activeVehicle: Vehicle | null; hydrated: boolean;
  modalOpen: boolean; openModal: () => void; closeModal: () => void;
  addCar: (c: Omit<SavedCar,"id">) => void; setActive: (id: string) => void; removeCar: (id: string) => void; clearActive: () => void;
  brandFilter: string | null; setBrandFilter: (b: string | null) => void;
  zoneFilter: Zone | null; setZoneFilter: (z: Zone | null) => void;
}
const G = createContext<Ctx | null>(null);
const KEY = "apex-garage-v1";

export function GarageProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<SavedCar[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [brandFilter, setBrandFilter] = useState<string | null>(null);
  const [zoneFilter, setZoneFilter] = useState<Zone | null>(null);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) { const d = JSON.parse(raw); setCars(d.cars ?? []); setActiveId(d.activeId ?? null); } } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) { try { localStorage.setItem(KEY, JSON.stringify({ cars, activeId })); } catch {} } }, [cars, activeId, hydrated]);

  const addCar = useCallback((c: Omit<SavedCar,"id">) => {
    setCars(prev => {
      const found = prev.find(p => p.slug===c.slug && p.variant===c.variant && p.year===c.year);
      if (found) { setActiveId(found.id); return prev; }
      const id = `${c.slug}-${Date.now()}`; setActiveId(id); return [...prev, { ...c, id }];
    });
  }, []);
  const removeCar = useCallback((id: string) => {
    setCars(prev => { const next = prev.filter(c => c.id!==id); setActiveId(a => a===id ? (next[0]?.id ?? null) : a); return next; });
  }, []);
  const active = cars.find(c => c.id===activeId) ?? null;
  const activeVehicle = active ? VEHICLES.find(v => v.slug===active.slug) ?? null : null;

  return <G.Provider value={{ cars, active, activeVehicle, hydrated, modalOpen, openModal:()=>setModalOpen(true), closeModal:()=>setModalOpen(false), addCar, setActive:setActiveId, removeCar, clearActive:()=>setActiveId(null), brandFilter, setBrandFilter, zoneFilter, setZoneFilter }}>{children}</G.Provider>;
}
export const useGarage = () => { const c = useContext(G); if (!c) throw new Error("GarageProvider missing"); return c; };