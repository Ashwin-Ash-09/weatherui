import { motion } from 'framer-motion';
import { useContext, useEffect, memo } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';
import Lottie from 'lottie-react';
import sunnyAnimation from '../../assets/animations/sunny.json';
import cloudyAnimation from '../../assets/animations/cloudy.json';
import rainyAnimation from '../../assets/animations/rainy.json';
import snowyAnimation from '../../assets/animations/snowy.json';

const WeatherCard = memo(({ weatherData, city }) => {
  if (!weatherData) return null;

  const { setWeatherTheme } = useContext(ThemeContext);
  const { current_weather, daily } = weatherData;
  const { temperature, windspeed, weathercode } = current_weather;
  const feelsLike = weatherData.hourly?.apparent_temperature?.[0];
  const humidity = weatherData.hourly?.relativehumidity_2m?.[0];

  const getWeatherCondition = (code) => {
    if (code >= 0 && code <= 1) return 'sunny';
    if (code >= 2 && code <= 4) return 'cloudy';
    if (code >= 51 && code <= 99) return 'rain';
    if (code >= 71 && code <= 77) return 'snow';
    return 'sunny';
  };

  useEffect(() => {
    const condition = getWeatherCondition(weathercode);
    setWeatherTheme(condition);
  }, [weathercode, setWeatherTheme]);

  const getWeatherAnimation = (code) => {
    if (code >= 0 && code <= 1) return sunnyAnimation;
    if (code >= 2 && code <= 4) return cloudyAnimation;
    if (code >= 51 && code <= 99) return rainyAnimation;
    if (code >= 71 && code <= 77) return snowyAnimation;
    return sunnyAnimation;
  };

  const isValidAnimation = (animation) => {
    return animation && typeof animation === 'object' && animation.layers && Array.isArray(animation.layers) && animation.layers.length > 0;
  };

  const getWeatherDescription = (code) => {
    const descriptions = {
      0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
      45: 'Fog', 48: 'Depositing rime fog', 51: 'Light drizzle', 53: 'Moderate drizzle',
      55: 'Dense drizzle', 61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
      71: 'Slight snow fall', 73: 'Moderate snow fall', 75: 'Heavy snow fall',
      80: 'Slight rain showers', 81: 'Moderate rain showers', 82: 'Violent rain showers',
      85: 'Slight snow showers', 86: 'Heavy snow showers', 95: 'Thunderstorm'
    };
    return descriptions[code] || 'Unknown';
  };

  const animationData = getWeatherAnimation(weathercode);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-theme-dynamic-glassmorphic rounded-3xl shadow-2xl text-center w-full p-4 sm:p-6"
    >
      <div className="mb-4">
        {isValidAnimation(animationData) ? (
          <Lottie animationData={animationData} className="w-32 h-32 mx-auto" />
        ) : (
          <div className="w-32 h-32 mx-auto flex items-center justify-center text-5xl">
            {weathercode >= 0 && weathercode <= 1 ? '☀️' :
             weathercode >= 2 && weathercode <= 4 ? '☁️' :
             weathercode >= 51 && weathercode <= 99 ? '🌧️' :
             weathercode >= 71 && weathercode <= 77 ? '❄️' : '☀️'}
          </div>
        )}
      </div>

      <h1 className="text-xl sm:text-2xl font-bold text-theme-dynamic-text mb-2">{city}</h1>
      <div className="text-5xl sm:text-6xl font-light text-theme-dynamic-text mb-2">{Math.round(temperature)}°</div>
      <p className="text-base sm:text-lg text-theme-dynamic-secondary-text mb-4 sm:mb-6">{getWeatherDescription(weathercode)}</p>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
        <div className="flex items-center justify-center space-x-2">
          <span className="text-theme-dynamic-secondary-text">💧</span>
          <span className="text-theme-dynamic-text font-medium">{humidity}%</span>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <span className="text-theme-dynamic-secondary-text">💨</span>
          <span className="text-theme-dynamic-text font-medium">{windspeed} km/h</span>
        </div>
        {feelsLike && (
          <div className="flex items-center justify-center space-x-2 col-span-2">
            <span className="text-theme-dynamic-secondary-text">🌡️</span>
            <span className="text-theme-dynamic-text font-medium">Feels like {Math.round(feelsLike)}°</span>
          </div>
        )}
      </div>
    </motion.div>
  );
});

WeatherCard.displayName = 'WeatherCard';

export default WeatherCard;
