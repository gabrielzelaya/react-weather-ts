import { getJSON } from "../lib/fetcher";
import type { City } from "../types";

type GeoResp = {
  results?: Array<{
    name: string;
    country?: string;
    latitude: number;
    longitude: number;
  }>;
};

export async function searchCities(q: string): Promise<City[]> {
  if (!q.trim()) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=10&language=es&format=json`;
  const data = await getJSON<GeoResp>(url);
  return (data.results ?? []).map(r => ({
    id: `${r.latitude},${r.longitude}`,
    name: r.name,
    country: r.country,
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}
