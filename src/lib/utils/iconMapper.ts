import sunny from '../../assets/images/icon-sunny.webp';
import snow from '../../assets/images/icon-snow.webp';
import fog from '../../assets/images/icon-fog.webp';
import partialCloud from '../../assets/images/icon-partly-cloudy.webp';
import rain from '../../assets/images/icon-rain.webp';
import thunder from '../../assets/images/icon-storm.webp';
import overcast from '../../assets/images/icon-overcast.webp';

/**
 * Maps weather codes to corresponding icon images
 * @param weatherCode - WMO Weather interpretation code
 * @returns Path to the appropriate weather icon
 */
export const getIconForWeatherCode = (weatherCode: number): string => {
    // Clear sky
    if (weatherCode === 0) return sunny;

    // Mainly clear, partly cloudy, and overcast
    if (weatherCode >= 1 && weatherCode <= 3) return partialCloud;

    // Fog and depositing rime fog
    if (weatherCode === 45 || weatherCode === 48) return fog;

    // Drizzle and rain
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weatherCode)) return rain;

    // Snow fall
    if ([71, 73, 75, 77, 85, 86].includes(weatherCode)) return snow;

    // Thunderstorm
    if ([95, 96, 99].includes(weatherCode)) return thunder;

    // Default fallback
    return overcast;
};
