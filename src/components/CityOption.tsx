import type { City } from "../types";

export default function CityOption({ city, onSelect }: { city: City; onSelect: () => void }) {
  return (
    <button
      onClick={onSelect}
      className="w-full text-left px-4 py-2 hover:bg-sky-50 dark:hover:bg-zinc-800/70 transition"
    >
      <div className="font-medium">{city.name}</div>
      <div className="text-xs opacity-70">{city.country} · {city.latitude.toFixed(2)}, {city.longitude.toFixed(2)}</div>
    </button>
  );
}
