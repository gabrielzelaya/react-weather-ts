import { getJSON } from "../lib/fetcher";
import type { WeatherNow, HourPoint, DayPoint } from "../types";

type WeatherResp = {
  current_weather: { temperature: number; windspeed: number; weathercode: number; time: string; };
  hourly: { temperature_2m: number[]; time: string[] };
  daily: { temperature_2m_min: number[]; temperature_2m_max: number[]; time: string[] };
};

const base = "https://api.open-meteo.com/v1/forecast";
const params = "hourly=temperature_2m&daily=temperature_2m_min,temperature_2m_max&current_weather=true&timezone=auto";

export async function getWeather(lat: number, lon: number) {
  const url = `${base}?latitude=${lat}&longitude=${lon}&${params}`;
  const data = await getJSON<WeatherResp>(url);

  const now: WeatherNow = {
    temperature: data.current_weather.temperature,
    windspeed: data.current_weather.windspeed,
    weathercode: data.current_weather.weathercode,
    timeISO: data.current_weather.time,
  };

  const hourly: HourPoint[] = data.hourly.time.map((t, i) => ({
    timeISO: t,
    temp: data.hourly.temperature_2m[i],
  }));

  const daily: DayPoint[] = data.daily.time.map((d, i) => ({
    dateISO: d,
    tmin: data.daily.temperature_2m_min[i],
    tmax: data.daily.temperature_2m_max[i],
  }));

  return { now, hourly, daily };
}

export function codeToText(code: number) {
  const map: Record<number, string> = {
    0: "Despejado",
    1: "Mayormente despejado",
    2: "Parcialmente nublado",
    3: "Nublado",
    45: "Niebla",
    48: "Niebla con escarcha",
    51: "Llovizna débil",
    61: "Lluvia débil",
    63: "Lluvia moderada",
    65: "Lluvia intensa",
    71: "Nieve débil",
    80: "Chubascos",
  };
  return map[code] ?? "Sin definir";
}
