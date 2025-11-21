import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import type { ForecastData } from "../api/types";

interface WeatherForecastProps {
  data: ForecastData;
}

interface DailyForecast {
  date: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  wind: number;
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  };
}

// İngilizce -> Türkçe çeviri
const weatherDescriptionTR: Record<string, string> = {
  "clear sky": "açık hava",
  "few clouds": "az bulutlu",
  "scattered clouds": "parçalı bulutlu",
  "broken clouds": "çok bulutlu",
  "overcast clouds": "yoğun bulutlu",
  "light rain": "hafif yağmur",
  "moderate rain": "orta şiddetli yağmur",
  "heavy intensity rain": "şiddetli yağmur",
  "light snow": "hafif kar",
  snow: "kar yağışlı",
};

export function WeatherForecast({ data }: WeatherForecastProps) {
  // Günlere göre grupla
  const dailyForecasts = data.list.reduce((acc, forecast) => {
    const date = format(new Date(forecast.dt * 1000), "yyyy-MM-dd");

    if (!acc[date]) {
      acc[date] = {
        temp_min: forecast.main.temp_min,
        temp_max: forecast.main.temp_max,
        humidity: forecast.main.humidity,
        wind: forecast.wind.speed,
        weather: forecast.weather[0],
        date: forecast.dt,
      };
    } else {
      acc[date].temp_min = Math.min(acc[date].temp_min, forecast.main.temp_min);
      acc[date].temp_max = Math.max(acc[date].temp_max, forecast.main.temp_max);
    }

    return acc;
  }, {} as Record<string, DailyForecast>);

  // Sonraki 5 günü al
  const nextDays = Object.values(dailyForecasts).slice(1, 6);

  // Sıcaklık format
  const formatTemp = (temp: number) => `${Math.round(temp)}°`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>5 Günlük Hava Tahmini</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {nextDays.map((day) => (
            <div
              key={day.date}
              className="flex flex-col gap-3 rounded-lg border p-4 sm:grid sm:grid-cols-3 sm:items-center"
            >
              {/* Gün + açıklama */}
              <div>
                <p className="font-medium">
                  {format(new Date(day.date * 1000), "EEE, d MMM", {
                    locale: tr,
                  })}
                </p>
                <p className="text-sm text-muted-foreground capitalize">
                  {weatherDescriptionTR[day.weather.description] ||
                    day.weather.description}
                </p>
              </div>

              {/* Min - Max */}
              <div className="flex justify-start sm:justify-center gap-4">
                <span className="flex items-center text-blue-500">
                  <ArrowDown className="mr-1 h-4 w-4" />
                  {formatTemp(day.temp_min)}
                </span>
                <span className="flex items-center text-red-500">
                  <ArrowUp className="mr-1 h-4 w-4" />
                  {formatTemp(day.temp_max)}
                </span>
              </div>

              {/* Nem + Rüzgar */}
              <div className="flex flex-wrap justify-start sm:justify-end gap-2">
                <span className="flex items-center gap-1">
                  <Droplets className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">{day.humidity}%</span>
                </span>
                <span className="flex items-center gap-1">
                  <Wind className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">{day.wind} m/s</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
