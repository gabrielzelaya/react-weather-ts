import type { HourPoint } from "../types";

export default function HourlyStrip({ data }: { data: HourPoint[] }) {
  const items = data.slice(0, 24);
  return (
    <div className="flex gap-3 overflow-x-auto py-2 scrollbar-thin">
      {items.map((h, i) => (
        <div
          key={h.timeISO}
          className="min-w-[84px] rounded-xl border bg-white/70 dark:bg-zinc-800/60 px-3 py-2 text-center shadow-sm hover:shadow-md transition"
        >
          <div className="text-[11px] uppercase tracking-wide opacity-70">
            {new Date(h.timeISO).getHours()}:00
          </div>
          <div className={`text-xl font-semibold ${i === 10 ? "text-amber-600 dark:text-amber-400" : ""}`}>
            {Math.round(h.temp)}°
          </div>
        </div>
      ))}
    </div>
  );
}
