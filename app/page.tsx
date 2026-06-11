"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dices, Plus, Trophy, X } from "lucide-react";
import { spinTo } from "@/lib/sorteador";
import { Wheel } from "@/components/Wheel";

const STORAGE_KEY = "sorteador:opcoes";

export default function Home() {
  const [options, setOptions] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let saved = ["Ana", "Bruno", "Carla", "Diego"];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch {
      /* localStorage indisponível */
    }
    setOptions(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(options));
    } catch {
      /* ignora */
    }
  }, [options, hydrated]);

  function addOption() {
    const n = name.trim();
    if (n) setOptions((prev) => [...prev, n]);
    setName("");
    setWinner(null);
  }

  function removeOption(i: number) {
    setOptions((prev) => prev.filter((_, j) => j !== i));
    setWinner(null);
  }

  function spin() {
    if (spinning || options.length < 2) return;
    setWinner(null);
    const idx = Math.floor(Math.random() * options.length);
    setSpinning(true);
    setRotation((r) => spinTo(idx, options.length, r));
    timeoutRef.current = setTimeout(() => {
      setSpinning(false);
      setWinner(options[idx]);
    }, 4100);
  }

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  if (!hydrated) return null;

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center gap-6 px-4 py-8">
      <header className="flex items-center gap-2 self-start px-1">
        <Dices size={26} style={{ color: "var(--color-accent)" }} />
        <h1 className="text-2xl font-extrabold tracking-tight">Sorteador</h1>
      </header>

      {/* Roleta */}
      {options.length >= 2 ? (
        <Wheel options={options} rotation={rotation} spinning={spinning} />
      ) : (
        <div className="flex h-72 w-72 items-center justify-center rounded-full border-4 border-dashed border-white/15 text-center text-sm text-white/40">
          Adicione pelo menos<br />2 opções
        </div>
      )}

      <button
        onClick={spin}
        disabled={spinning || options.length < 2}
        className="rounded-full px-10 py-4 text-lg font-extrabold text-white shadow-lg transition active:scale-95 disabled:opacity-40"
        style={{ backgroundColor: "var(--color-accent)" }}
      >
        {spinning ? "Girando..." : "Girar!"}
      </button>

      {/* Opções */}
      <div className="w-full">
        <div className="mb-2 flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addOption()}
            placeholder="Adicionar nome ou opção"
            maxLength={20}
            className="flex-1 rounded-xl bg-white/5 px-4 py-2.5 text-base outline-none ring-1 ring-white/10 focus:ring-accent placeholder:text-white/30"
          />
          <button onClick={addOption} aria-label="Adicionar" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white" style={{ backgroundColor: "var(--color-accent)" }}>
            <Plus size={20} />
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {options.map((opt, i) => (
            <span key={i} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium">
              {opt}
              <button onClick={() => removeOption(i)} aria-label={`Remover ${opt}`}>
                <X size={14} className="text-white/40 hover:text-red-400" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Vencedor */}
      <AnimatePresence>
        {winner && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setWinner(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.8, y: 20 }} animate={{ scale: 1, y: 0 }} className="w-full max-w-xs rounded-3xl bg-card p-6 text-center shadow-2xl ring-1 ring-white/10" style={{ backgroundColor: "var(--color-card)" }}>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: "var(--color-accent)" }}>
                <Trophy size={32} className="text-white" />
              </div>
              <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-white/50">O sorteado foi</p>
              <p className="mt-1 text-3xl font-extrabold" style={{ color: "var(--color-accent)" }}>{winner}</p>
              <button onClick={() => setWinner(null)} className="mt-5 w-full rounded-xl bg-white/10 py-3 font-bold transition hover:bg-white/20">Fechar</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
