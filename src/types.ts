export type City = {
  id: string;           // `${lat},${lon}`
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
};

export type WeatherNow = {
  temperature: number; // °C
  windspeed: number;   // km/h
  weathercode: number; // WMO code
  timeISO: string;
};

export type HourPoint = { timeISO: string; temp: number };
export type DayPoint = { dateISO: string; tmin: number; tmax: number };
