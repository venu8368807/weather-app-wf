import { useState, useCallback } from 'react';

export interface WeatherApiResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current_weather: {
    temperature: number;
    windspeed: number;
    winddirection: number;
    weathercode: number;
    time: string;
  };
  hourly: {
    time: string[];
    relative_humidity_2m: number[];
    apparent_temperature: number[];
    precipitation: number[];
    windspeed_10m: number[];
    weathercode: number[];
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    weathercode: number[];
  };
  city?: string;
}

interface UseWeatherFetchReturn {
  fetchWeatherByCoordinates: (lat: number, lon: number, cityName: string) => Promise<WeatherApiResponse | null>;
  isLoadingWeather: boolean;
  weatherError: boolean;
}

export const useWeatherApi = (): UseWeatherFetchReturn => {
  const [isLoadingWeather, setIsLoadingWeather] = useState(false);
  const [weatherError, setWeatherError] = useState(false);

  const fetchWeatherByCoordinates = useCallback(
    async (lat: number, lon: number, cityName: string): Promise<WeatherApiResponse | null> => {
      setIsLoadingWeather(true);
      setWeatherError(false);

      try {
        const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relative_humidity_2m,precipitation,apparent_temperature,windspeed_10m,weathercode&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&timezone=auto`;

        const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error('Weather API request failed');
        }

        const weatherInfo = await response.json();

        return {
          ...weatherInfo,
          city: cityName,
        };
      } catch (error) {
        console.error('Failed to fetch weather data:', error);
        setWeatherError(true);
        return null;
      } finally {
        setIsLoadingWeather(false);
      }
    },
    []
  );

  return {
    fetchWeatherByCoordinates,
    isLoadingWeather,
    weatherError,
  };
};
