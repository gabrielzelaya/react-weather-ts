import { codeToText } from "../services/weather";
import type { WeatherNow } from "../types";

export default function WeatherCard({ now, cityName }: { now: WeatherNow; cityName: string }) {
  return (
    <div className="rounded-2xl p-6 shadow-lg bg-gradient-to-br from-sky-200 to-sky-400 dark:from-sky-700/40 dark:to-indigo-700/30 text-zinc-900 dark:text-zinc-100 border border-white/30 dark:border-white/10">
      <div className="text-xs uppercase tracking-wide opacity-80">{cityName}</div>
      <div className="flex items-end gap-4 mt-3">
        <div className="text-6xl font-extrabold drop-shadow-sm">{Math.round(now.temperature)}°</div>
        <div className="pb-1 text-sm leading-5">
          <div className="font-medium">{codeToText(now.weathercode)}</div>
          <div className="opacity-80">Viento: {Math.round(now.windspeed)} km/h</div>
          <div className="opacity-70">{new Date(now.timeISO).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}
