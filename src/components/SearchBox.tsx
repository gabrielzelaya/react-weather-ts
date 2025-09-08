import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { searchCities } from "../services/geocoding";
import type { City } from "../types";
import CityOption from "./CityOption";

export default function SearchBox({ onSelect }: { onSelect: (city: City) => void }) {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<City[]>([]);
  const debounced = useDebounce(q, 350);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!debounced.trim()) { setResults([]); return; }
      setLoading(true);
      try {
        const cities = await searchCities(debounced);
        if (active) setResults(cities);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [debounced]);

  return (
    <div className="w-full max-w-2xl">
      <div className="relative">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busca una ciudad (Santiago, Valparaíso, Valdivia...)"
          className="w-full rounded-2xl border bg-white/80 dark:bg-zinc-900/60 backdrop-blur px-4 py-3 outline-none ring-0 focus:border-transparent focus:ring-2 focus:ring-sky-400 shadow-sm"
        />
        {q && (
          <button
            onClick={() => setQ("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs px-2 py-1 rounded-lg bg-zinc-200/80 dark:bg-zinc-700/70 hover:opacity-90"
          >
            Limpiar
          </button>
        )}
      </div>

      {(loading || results.length > 0) && (
        <div className="mt-2 rounded-2xl border bg-white/90 dark:bg-zinc-900/80 backdrop-blur shadow divide-y max-h-72 overflow-auto">
          {loading && <div className="p-3 text-sm">Buscando…</div>}
          {!loading && results.map(c =>
            <CityOption key={c.id} city={c} onSelect={() => { onSelect(c); setQ(c.name); }} />
          )}
          {!loading && !results.length && debounced && (
            <div className="p-3 text-sm">Sin resultados</div>
          )}
        </div>
      )}
    </div>
  );
}
