import { useState, useCallback, useEffect } from 'react';
import './App.css';
import TopBar from './modules/Navigation/TopBar';
import CityInput from './modules/Search/CityInput';
import WeatherDashboard from './modules/Dashboard/WeatherDashboard';
import ConnectionError from './modules/ErrorDisplay/ConnectionError';
import { useWeatherApi, type WeatherApiResponse } from './lib/hooks/useWeatherApi';

function App() {
  // State for weather information
  const [currentWeatherInfo, setCurrentWeatherInfo] = useState<WeatherApiResponse | null>(null);
  const [isFetchingData, setIsFetchingData] = useState<boolean>(false);
  const [useImperialUnits, setUseImperialUnits] = useState<boolean>(false);
  const [hasApiError, setHasApiError] = useState<boolean>(false);

  const { fetchWeatherByCoordinates } = useWeatherApi();

  // Fetch default city (Berlin) on mount
  useEffect(() => {
    const initDefaultCity = async () => {
      setIsFetchingData(true);
      // Coordinates for Berlin, Germany
      const data = await fetchWeatherByCoordinates(52.52, 13.41, 'Berlin, Germany');

      if (data) {
        setCurrentWeatherInfo(data);
      } else {
        setHasApiError(true);
      }
      setIsFetchingData(false);
    };

    initDefaultCity();
  }, [fetchWeatherByCoordinates]);

  // Handler for updating weather data
  const handleWeatherUpdate = useCallback((data: WeatherApiResponse | null) => {
    setCurrentWeatherInfo(data);
  }, []);

  // Handler for updating loading state
  const handleLoadingStateChange = useCallback((isLoading: boolean) => {
    setIsFetchingData(isLoading);
  }, []);

  // Handler for API errors
  const handleApiError = useCallback(() => {
    setHasApiError(true);
  }, []);

  // Handler for retrying after error
  const handleRetryAfterError = useCallback(() => {
    setHasApiError(false);
    // Retry fetching default city if that was the error, or just reset
    // For now just reset error, user can search again
  }, []);

  // Render error state if API fails
  if (hasApiError) {
    return <ConnectionError onRetry={handleRetryAfterError} />;
  }

  // Determine whether to show weather component
  const shouldDisplayWeather = isFetchingData || currentWeatherInfo !== null;

  return (
    <main className="app-container">
      <TopBar
        switchImperial={useImperialUnits}
        setSwitchImperial={setUseImperialUnits}
      />

      <CityInput
        setWeatherData={handleWeatherUpdate}
        setLoadingWeather={handleLoadingStateChange}
        onError={handleApiError}
      />

      {shouldDisplayWeather && (
        <WeatherDashboard
          weatherData={isFetchingData ? null : currentWeatherInfo}
          switchImperial={useImperialUnits}
        />
      )}
    </main>
  );
}

export default App;
