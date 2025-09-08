import { useEffect, useState } from "react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import HourlyStrip from "./components/HourlyStrip";
import DailyTable from "./components/DailyTable";
import { getWeather } from "./services/weather";
import type { City } from "./types";

const DEFAULT_CITY: City = {
  id: "-33.45,-70.66",
  name: "Santiago",
  country: "Chile",
  latitude: -33.45,
  longitude: -70.66,
};

export default function App() {
  const [city, setCity] = useState<City>(DEFAULT_CITY);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState<any>(null);
  const [hourly, setHourly] = useState<any[]>([]);
  const [daily, setDaily] = useState<any[]>([]);

  async function loadWeather(c: City) {
    setLoading(true); setError(null);
    try {
      const data = await getWeather(c.latitude, c.longitude);
      setNow(data.now); setHourly(data.hourly); setDaily(data.daily);
    } catch (e: any) {
      setError(e.message ?? "Error al cargar el clima");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadWeather(city); }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-900 text-zinc-900 dark:text-zinc-100">
      <header className="py-10 border-b border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/5 backdrop-blur">
        <div className="container max-w-5xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            <span className="text-sky-600">Clima</span> Chile Pro
          </h1>
          <p className="opacity-70 mt-1">Busca ciudades, visualiza clima actual y pronóstico.</p>
        </div>
      </header>

      <main className="container max-w-5xl pb-20 pt-8">
        <div className="mb-6">
          <SearchBox onSelect={(c) => { setCity(c); loadWeather(c); }} />
        </div>

        {loading && <div className="p-4 rounded-xl border bg-white/60 dark:bg-zinc-800/60">Cargando…</div>}
        {error && <div className="p-4 rounded-xl border border-red-300 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-200">{error}</div>}

        {!loading && now && (
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-1">
              <WeatherCard now={now} cityName={`${city.name}${city.country ? `, ${city.country}` : ""}`} />
            </div>
            <div className="md:col-span-2 space-y-6">
              <section className="rounded-2xl p-5 border bg-white/70 dark:bg-zinc-900/50">
                <h2 className="text-lg font-semibold text-sky-700 dark:text-sky-400 mb-3">Próximas 24 horas</h2>
                <HourlyStrip data={hourly} />
              </section>
              <section className="rounded-2xl p-5 border bg-white/70 dark:bg-zinc-900/50">
                <h2 className="text-lg font-semibold text-sky-700 dark:text-sky-400 mb-3">Próximos 7 días</h2>
                <DailyTable data={daily} />
              </section>
            </div>
          </div>
        )}

        <footer className="mt-12 text-center text-sm opacity-70">
          Hecho con <span className="font-semibold text-sky-600">React + TS + Tailwind</span> · Datos por Open-Meteo · © {new Date().getFullYear()} Gabriel Zelaya
        </footer>
      </main>
    </div>
  );
}
