import { useState } from 'react';
import bgImage from '../../assets/images/bg-today-large.svg';
import bgImage2 from '../../assets/images/bg-today-small.svg';
import TimeSelect from '../Forecast/TimeSelect';
import { getIconForWeatherCode } from '../../lib/utils/iconMapper';
import { formatTemperature, formatWindSpeed, formatPrecipitation } from '../../lib/utils/converters';
import type { WeatherApiResponse } from '../../lib/hooks/useWeatherApi';

interface WeatherDashboardProps {
  weatherData: WeatherApiResponse | null;
  switchImperial: boolean;
}

const WeatherDashboard: React.FC<WeatherDashboardProps> = ({ weatherData, switchImperial }) => {
  const [activeDayFilter, setActiveDayFilter] = useState('Today');
  const isLoadingData = weatherData === null;

  // Get current date formatted
  const getCurrentFormattedDate = (): string => {
    const currentDate = new Date();
    return currentDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).replace(' ', '');
  };

  // Get day name from date string
  const getDayNameFromDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', { weekday: 'short' });
  };

  // Format time for hourly forecast
  const formatHourlyTime = (timeString: string): string => {
    const dateObj = new Date(timeString);
    const hours = dateObj.getHours();

    if (hours === 0) return '12 AM';
    if (hours < 12) return `${hours} AM`;
    if (hours === 12) return '12 PM';
    return `${hours - 12} PM`;
  };

  // Filter hourly data by selected day
  const getFilteredHourlyData = () => {
    if (!weatherData) return [];

    return weatherData.hourly.time
      .map((timeStr, idx) => ({ timeStr, idx }))
      .filter(({ timeStr }) => {
        const date = new Date(timeStr);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
        const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        return activeDayFilter === 'Today' ? dayName === todayName : dayName === activeDayFilter;
      });
  };

  // Skeleton loader component
  const SkeletonLoader = ({ type }: { type: 'hero' | 'card' | 'daily' | 'hourly' }) => {
    if (type === 'hero') {
      return (
        <div className="w-full h-full rounded-lg bg-gray-700 animate-pulse flex items-center">
          <div className="flex flex-wrap justify-between gap-4 items-center w-full px-3 sm:px-8 md:px-10">
            <div>
              <div className="h-6 w-32 bg-gray-500 rounded mb-2"></div>
              <div className="h-4 w-40 bg-gray-500 rounded"></div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <div className="h-10 w-10 bg-gray-500 rounded-full"></div>
              <div className="h-6 w-12 bg-gray-500 rounded"></div>
            </div>
          </div>
        </div>
      );
    }

    if (type === 'card') {
      return (
        <>
          {[1, 2, 3, 4].map((_, index) => (
            <div
              key={index}
              className="rounded-lg py-2 px-4 bg-[hsl(243,23%,30%)] w-full animate-pulse"
            >
              <div className="h-4 w-24 bg-gray-500 rounded mb-2"></div>
              <div className="h-6 w-16 bg-gray-500 rounded"></div>
            </div>
          ))}
        </>
      );
    }

    if (type === 'daily') {
      return (
        <>
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="rounded-lg py-2 flex flex-col items-center px-4 bg-[hsl(243,23%,30%)] text-white"
            >
              <div className="h-5 w-10 bg-gray-500 rounded mb-2 animate-pulse"></div>
              <div className="h-10 w-10 bg-gray-500 rounded-full mb-2 animate-pulse"></div>
              <div className="flex gap-4">
                <div className="h-4 w-6 bg-gray-500 rounded animate-pulse"></div>
                <div className="h-4 w-6 bg-gray-500 rounded animate-pulse"></div>
              </div>
            </div>
          ))}
        </>
      );
    }

    if (type === 'hourly') {
      return (
        <>
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-[hsl(243,23%,30%)] rounded-lg px-2 animate-pulse"
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[hsl(243,23%,40%)] rounded-full" />
                <div className="h-6 w-16 bg-[hsl(243,23%,40%)] rounded" />
              </div>
              <div className="h-6 w-12 bg-[hsl(243,23%,40%)] rounded" />
            </div>
          ))}
        </>
      );
    }

    return null;
  };

  if (!weatherData && !isLoadingData) return null;

  const currentTemp = weatherData?.current_weather.temperature || 0;
  const feelsLike = weatherData?.hourly.apparent_temperature[0] || 0;
  const humidity = weatherData?.hourly.relative_humidity_2m[0] || 0;
  const wind = weatherData?.current_weather.windspeed || 0;
  const precipitation = weatherData?.hourly.precipitation[0] || 0;

  return (
    <div className="flex flex-col lg:flex-row gap-5 md:justify-between xl:justify-around px-4 md:px-16 lg:px-30 py-6 items-start">
      <div className="w-full flex flex-col gap-5">
        {/* Hero Section */}
        {isLoadingData ? (
          <SkeletonLoader type="hero" />
        ) : (
          <div
            className="w-full rounded-lg bg-cover bg-center bg-no-repeat py-6 md:py-12 lg:py-16 h-full flex items-center"
            style={{
              backgroundImage: `url(${window.innerWidth < 640 ? bgImage2 : bgImage})`,
            }}
          >
            <div className="flex flex-wrap flex-col sm:flex-row sm:justify-between gap-4 items-center w-full px-3 sm:px-8 md:px-10">
              <div>
                <h3 className="font-bold text-2xl text-white">{weatherData?.city}</h3>
                <p className="font-normal text-lg text-white">{getCurrentFormattedDate()}</p>
              </div>
              <div className="flex items-center justify-end gap-4">
                <img
                  src={getIconForWeatherCode(weatherData?.current_weather.weathercode || 0)}
                  className="w-18 md:w-23"
                  alt="weather icon"
                />
                <h3 className="font-bold text-white text-4xl md:text-6xl">
                  {formatTemperature(currentTemp, switchImperial)}
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* Weather Stats Cards */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {isLoadingData ? (
            <SkeletonLoader type="card" />
          ) : (
            <>
              <div className="rounded-lg py-2 px-4 bg-[hsl(243,23%,30%)] text-white w-full">
                <p className="py-2">Feels like</p>
                <p className="py-2 text-xl md:text-2xl">
                  {formatTemperature(feelsLike, switchImperial)}
                </p>
              </div>
              <div className="rounded-lg py-2 px-4 bg-[hsl(243,23%,30%)] text-white w-full">
                <p className="py-2">Humidity</p>
                <p className="py-2 text-xl md:text-2xl">{humidity}%</p>
              </div>
              <div className="rounded-lg py-2 px-4 bg-[hsl(243,23%,30%)] text-white w-full">
                <p className="py-2">Wind</p>
                <p className="py-2 text-xl md:text-2xl">
                  {formatWindSpeed(wind, switchImperial)}
                </p>
              </div>
              <div className="rounded-lg py-2 px-4 bg-[hsl(243,23%,30%)] text-white w-full">
                <p className="py-2">Precipitation</p>
                <p className="py-2 text-xl md:text-2xl">
                  {formatPrecipitation(precipitation, switchImperial)}
                </p>
              </div>
            </>
          )}
        </div>

        {/* Daily Forecast */}
        <h3 className="text-white">daily forecast</h3>
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-7 gap-3">
          {isLoadingData ? (
            <SkeletonLoader type="daily" />
          ) : (
            weatherData?.daily.time.map((day, i) => (
              <div
                key={i}
                className="rounded-lg py-2 w-full flex flex-col items-center px-4 bg-[hsl(243,23%,30%)] text-white"
              >
                <h5 className="text-white">{getDayNameFromDate(day)}</h5>
                <img
                  src={getIconForWeatherCode(weatherData.daily.weathercode[i])}
                  className="w-10 md:w-20"
                  alt="weather icon"
                />
                <div className="flex gap-4">
                  <p className="text-white py-1 text-sm">
                    {formatTemperature(weatherData.daily.temperature_2m_max[i], switchImperial)}
                  </p>
                  <p className="text-white py-1 text-sm">
                    {formatTemperature(weatherData.daily.temperature_2m_min[i], switchImperial)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Hourly Forecast Sidebar */}
      <div className="bg-[hsl(243,27%,20%)] w-full lg:w-[380px] xl:w-[470px] rounded-lg p-3">
        <div className="flex justify-between items-center">
          <h3 className="text-white py-2 font-bold">Hourly Forecast</h3>
          <TimeSelect selectedDay={activeDayFilter} setSelectedDay={setActiveDayFilter} />
        </div>

        <div className="flex flex-col gap-3 mt-2 max-h-[470px] overflow-y-auto">
          {isLoadingData ? (
            <SkeletonLoader type="hourly" />
          ) : (
            getFilteredHourlyData().map(({ timeStr, idx }) => {
              const weatherCode = weatherData?.hourly.weathercode[idx] || 0;
              const apparentTemp = weatherData?.hourly.apparent_temperature[idx] || 0;

              return (
                <div
                  key={idx}
                  className="flex justify-between items-center bg-[hsl(243,23%,30%)] rounded-lg px-2"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={getIconForWeatherCode(weatherCode)}
                      className="w-10"
                      alt="weather icon"
                    />
                    <h3 className="font-normal text-white py-2">{formatHourlyTime(timeStr)}</h3>
                  </div>
                  <h3 className="font-normal text-white py-2">
                    {formatTemperature(apparentTemp, switchImperial)}
                  </h3>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
