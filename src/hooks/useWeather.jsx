import { useState, useCallback } from 'react';
import axios from 'axios';

const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCity, setCurrentCity] = useState("Detecting location...");

  const fetchWeatherByLocation = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const weatherResponse = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m,precipitation_probability,weathercode,apparent_temperature,windspeed_10m,winddirection_10m&daily=weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`
      );
      // Fetch AQI from WAQI API (free, no key needed for basic use)
      let aqi = null;
      try {
        const aqiResponse = await axios.get(`https://api.waqi.info/feed/geo:${lat};${lon}/?token=demo`);
        aqi = aqiResponse.data.data.aqi;
      } catch (aqiErr) {
        console.warn('AQI fetch failed:', aqiErr.message);
      }
      setWeatherData({ ...weatherResponse.data, aqi });

      // Reverse geocoding to get city name using Nominatim
      try {
        const geocodeResponse = await axios.get(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`
        );
        if (geocodeResponse.data && geocodeResponse.data.address) {
          const city = geocodeResponse.data.address.city || geocodeResponse.data.address.town || geocodeResponse.data.address.village || geocodeResponse.data.display_name.split(',')[0];
          setCurrentCity(city);
        }
      } catch (geoErr) {
        console.warn('Reverse geocoding failed:', geoErr.message);
      }
    } catch (err) {
      setError('Unable to fetch weather data. Please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchWeatherByCity = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    try {
      const geocodeResponse = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
      );
      const result = geocodeResponse.data.results[0];
      if (result) {
        setCurrentCity(result.name);
        await fetchWeatherByLocation(result.latitude, result.longitude);
      } else {
        setError(`City not found. Please check the spelling and try again.`);
        setWeatherData(null);
      }
    } catch (err) {
      setError('Unable to search for the city. Please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  }, [fetchWeatherByLocation]);

  return { weatherData, loading, error, currentCity, setCurrentCity, fetchWeatherByCity, fetchWeatherByLocation };
};

export default useWeather;