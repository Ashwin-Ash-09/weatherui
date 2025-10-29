import { createContext, useState, useMemo, useEffect, useCallback } from 'react';
import { isAfter, isBefore, parseISO } from 'date-fns';
import themes from '../themes.json';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [weatherCondition, setWeatherCondition] = useState('sunny'); // Default weather condition

  useEffect(() => {
    const root = document.documentElement;
    const baseTheme = themes.base;
    const dynamicTheme = themes.dynamic[weatherCondition] || {};

    // Set base theme properties
    Object.keys(baseTheme).forEach(key => {
      root.style.setProperty(`--theme-${key.replace(/_/g, '-')}`, baseTheme[key]);
    });

    // Set dynamic theme properties
    Object.keys(dynamicTheme).forEach(key => {
      root.style.setProperty(`--theme-dynamic-${key.replace(/_/g, '-')}`, dynamicTheme[key]);
    });

    // Apply layout class to body
    document.body.className = `layout-${dynamicTheme.layout || 'balanced'}`;

  }, [weatherCondition]);

  const setWeatherTheme = useCallback((condition) => {
    setWeatherCondition(condition);
  }, []);

  const updateThemeBasedOnTime = useCallback((sunrise, sunset) => {
    const currentTime = new Date();
    const sunriseTime = sunrise ? parseISO(sunrise) : null;
    const sunsetTime = sunset ? parseISO(sunset) : null;

    if (sunriseTime && sunsetTime) {
      if (isAfter(currentTime, sunriseTime) && isBefore(currentTime, sunsetTime)) {
        setWeatherCondition('sunny');
      } else {
        setWeatherCondition('night');
      }
    } else {
      // Default to sunny if no sunrise/sunset times
      setWeatherCondition('sunny');
    }
  }, []);

  const getWeatherConditionFromCode = useCallback((code) => {
    if (code >= 0 && code <= 1) return 'sunny';
    if (code >= 2 && code <= 4) return 'cloudy';
    if (code >= 51 && code <= 99) return 'rain';
    if (code >= 71 && code <= 77) return 'snow';
    return 'sunny'; // Default
  }, []);

  const value = useMemo(() => ({
    weatherCondition,
    setWeatherTheme,
    updateThemeBasedOnTime,
    getWeatherConditionFromCode
  }), [weatherCondition, setWeatherTheme, updateThemeBasedOnTime, getWeatherConditionFromCode]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
