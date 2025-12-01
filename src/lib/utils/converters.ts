/**
 * Utility functions for converting between metric and imperial units
 */

/**
 * Convert Celsius to Fahrenheit
 */
export const celsiusToFahrenheit = (celsius: number): number => {
    return (celsius * 9) / 5 + 32;
};

/**
 * Convert kilometers per hour to miles per hour
 */
export const kmhToMph = (kmh: number): number => {
    return kmh * 0.621371;
};

/**
 * Convert millimeters to inches
 */
export const mmToInches = (mm: number): number => {
    return mm * 0.0393701;
};

/**
 * Format temperature value based on unit preference
 */
export const formatTemperature = (tempCelsius: number, useImperial: boolean): string => {
    if (useImperial) {
        return `${celsiusToFahrenheit(tempCelsius).toFixed(0)}°`;
    }
    return `${tempCelsius.toFixed(0)}°`;
};

/**
 * Format wind speed based on unit preference
 */
export const formatWindSpeed = (speedKmh: number, useImperial: boolean): string => {
    if (useImperial) {
        return `${kmhToMph(speedKmh).toFixed(0)} mph`;
    }
    return `${speedKmh} km/h`;
};

/**
 * Format precipitation based on unit preference
 */
export const formatPrecipitation = (precipMm: number, useImperial: boolean): string => {
    if (useImperial) {
        return `${mmToInches(precipMm).toFixed(2)} in`;
    }
    return `${precipMm} mm`;
};
