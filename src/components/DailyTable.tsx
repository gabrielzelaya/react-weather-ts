import type { DayPoint } from "../types";

export default function DailyTable({ data }: { data: DayPoint[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border shadow-sm">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-sky-100/80 text-sky-800 dark:bg-sky-900/30 dark:text-sky-200">
          <tr>
            <th className="text-left p-3">Día</th>
            <th className="text-right p-3">Mín</th>
            <th className="text-right p-3">Máx</th>
          </tr>
        </thead>
        <tbody>
          {data.slice(0,7).map((d, idx) => (
            <tr
              key={d.dateISO}
              className={`hover:bg-sky-50/80 dark:hover:bg-zinc-800/50 ${idx % 2 ? "bg-white/70 dark:bg-zinc-900/40" : "bg-white/40 dark:bg-zinc-900/20"}`}
            >
              <td className="p-3">{new Date(d.dateISO).toLocaleDateString()}</td>
              <td className="p-3 text-right">{Math.round(d.tmin)}°</td>
              <td className="p-3 text-right font-medium">{Math.round(d.tmax)}°</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
