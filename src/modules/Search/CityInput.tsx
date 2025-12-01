import { useState } from 'react';
import searchIcon from '../../assets/images/icon-search.svg';
import { useCitySearch, type LocationSearchResult } from '../../lib/hooks/useCitySearch';

interface CityInputProps {
  setWeatherData: (data: any) => void;
  setLoadingWeather: (value: boolean) => void;
  onError: () => void;
}

const CityInput: React.FC<CityInputProps> = ({
  setWeatherData,
  setLoadingWeather,
  onError,
}) => {
  const {
    searchQuery,
    updateSearchQuery,
    searchResults,
    isSearching,
    dropdownVisible,
    setDropdownVisible,
    clearSearchResults,
  } = useCitySearch();

  const [chosenLocation, setChosenLocation] = useState<LocationSearchResult | null>(null);
  const [showEmptyAlert, setShowEmptyAlert] = useState(false);

  // Handle location selection from dropdown
  const handleLocationSelection = (location: LocationSearchResult) => {
    updateSearchQuery(`${location.name}, ${location.country}`);
    setChosenLocation(location);
    setDropdownVisible(false);
  };

  // Trigger weather data fetch
  const initiateWeatherSearch = async () => {
    if (!searchQuery.trim()) {
      setShowEmptyAlert(true);
      setTimeout(() => setShowEmptyAlert(false), 3000);
      return;
    }

    let targetLocation = chosenLocation;

    // Match manually typed location with search results
    if (!targetLocation && searchQuery.trim()) {
      targetLocation = searchResults.find(
        (result) =>
          `${result.name}, ${result.country}`.toLowerCase() === searchQuery.toLowerCase()
      ) || null;
    }

    if (!targetLocation) return;

    const { latitude, longitude, name, country } = targetLocation;

    try {
      setLoadingWeather(true);

      const weatherApiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m,precipitation,apparent_temperature,windspeed_10m,weathercode&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&timezone=auto`;

      const response = await fetch(weatherApiUrl);

      if (!response.ok) {
        onError();
        throw new Error('Weather API request failed');
      }

      const weatherInfo = await response.json();

      const completeWeatherData = {
        ...weatherInfo,
        city: `${name}, ${country}`,
      };

      setWeatherData(completeWeatherData);
      updateSearchQuery(`${name}, ${country}`);
    } catch (error) {
      console.error('Weather fetch error:', error);
      onError();
    } finally {
      setLoadingWeather(false);
      setDropdownVisible(false);
      clearSearchResults();
    }
  };

  return (
    <section className="px-4 relative">
      <h1 className="text-white text-center text-4xl md:text-5xl xl:text-6xl py-5 sm:py-6 font-bricolage font-bold">
        How's the sky looking today?
      </h1>

      {/* Empty input alert */}
      {showEmptyAlert && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 bg-red-500 text-white px-4 py-2 text-[0.5rem] sm:text-sm md:text-base rounded-md shadow-lg z-50 animate-pulse">
          Please enter the city name.
        </div>
      )}

      <div className="flex gap-2 justify-center items-center md:py-8 flex-wrap flex-col sm:flex-row">
        <div className="relative w-full sm:w-[40vw]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => updateSearchQuery(e.target.value)}
            placeholder="Berlin, Germany"
            className="w-full pl-10 pr-4 py-2 md:py-3 text-white rounded-md bg-[hsl(243,27%,20%)]
            focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <img
            src={searchIcon}
            alt="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
          />

          {dropdownVisible && (
            <div
              className="absolute top-full left-0 mt-2 w-full max-h-72 overflow-y-auto 
              rounded-xl bg-[hsl(243,27%,20%)] shadow-2xl border border-white/10
              transition-all duration-200 ease-out"
            >
              {isSearching && (
                <div className="px-4 py-3 text-gray-300 text-sm animate-pulse">
                  Loading locations...
                </div>
              )}

              {!isSearching && searchResults.length === 0 && (
                <div className="px-4 py-3 text-gray-400 text-sm">
                  No locations found
                </div>
              )}

              {!isSearching &&
                searchResults.map((location, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleLocationSelection(location)}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-white cursor-pointer
                    hover:bg-[hsl(243,23%,30%)] transition"
                  >
                    <img
                      src={
                        location.country_code
                          ? `https://flagcdn.com/w40/${location.country_code.toLowerCase()}.png`
                          : 'https://via.placeholder.com/40x24?text=?'
                      }
                      className="w-6 h-4 object-cover rounded-sm"
                      alt={`${location.country} flag`}
                    />
                    <div>
                      <p className="font-medium">
                        {location.name}, {location.country}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

        <button
          onClick={initiateWeatherSearch}
          className="px-4 w-full sm:w-[100px] md:w-[120px] py-2 md:py-3 bg-[hsl(233,67%,56%)] hover:bg-[hsl(248,70%,36%)] rounded-md text-white cursor-pointer"
        >
          Search
        </button>
      </div>
    </section>
  );
};

export default CityInput;
