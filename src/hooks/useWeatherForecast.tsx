import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const getWeather = async (city: string | null) => {
  if (!city) return null;
  const res = await axios.get(
    "https://api.openweathermap.org/data/2.5/forecast",
    {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    },
  );
  return res.data;
};

const useWeatherForecast = (city: string | null) => {
  return useQuery({
    queryKey: ["weatherForecast", city],
    queryFn: () => getWeather(city),
    enabled: !!city,
    refetchOnWindowFocus: false,
    staleTime: 60 * 60 * 1000,
  });
};

export default useWeatherForecast;
