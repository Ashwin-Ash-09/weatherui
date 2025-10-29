import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import Lottie from 'lottie-react';
import sunny from '../../assets/animations/sunny.json';
import cloudy from '../../assets/animations/cloudy.json';
import rainy from '../../assets/animations/rainy.json';
import snowy from '../../assets/animations/snowy.json';

const HourlyForecast = ({ hourly }) => {
  if (!hourly || !hourly.time) return null;

  const getWeatherAnimation = (code) => {
    if (code >= 0 && code <= 1) return sunny;
    if (code >= 2 && code <= 4) return cloudy;
    if (code >= 51 && code <= 99) return rainy;
    if (code >= 71 && code <= 77) return snowy;
    return cloudy;
  };

  const isValidAnimation = (animation) => {
    return animation && typeof animation === 'object' && animation.layers && Array.isArray(animation.layers) && animation.layers.length > 0;
  };

  const getWeatherIcon = (code) => {
    if (code >= 0 && code <= 1) return '☀️';
    if (code >= 2 && code <= 4) return '☁️';
    if (code >= 51 && code <= 99) return '🌧️';
    if (code >= 71 && code <= 77) return '❄️';
    return '☀️';
  };

  // Get next 24 hours
  const currentTime = new Date();
  const next24Hours = hourly.time
    .map((time, index) => ({
      time: parseISO(time),
      temperature: hourly.temperature_2m[index],
      precipitation: hourly.precipitation_probability[index],
      weatherCode: hourly.weathercode[index],
    }))
    .filter(item => item.time >= currentTime)
    .slice(0, 24);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-theme-dynamic-glassmorphic rounded-3xl w-full p-4 sm:p-6"
    >
      <h3 className="text-lg sm:text-xl font-semibold text-theme-dynamic-text mb-3 sm:mb-4 text-center">24-Hour Forecast</h3>
      <div className="flex space-x-2 sm:space-x-3 overflow-x-auto pb-2 scrollbar-hide">
        {next24Hours.map((hour, index) => (
          <motion.div
            key={index}
            className="flex-shrink-0 text-center min-w-[60px] sm:min-w-[70px] p-2 sm:p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors touch-manipulation"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <p className="text-theme-dynamic-secondary-text text-xs mb-1 sm:mb-2">
              {index === 0 ? 'Now' : format(hour.time, 'HH:mm')}
            </p>
            {isValidAnimation(getWeatherAnimation(hour.weatherCode)) ? (
              <Lottie
                animationData={getWeatherAnimation(hour.weatherCode)}
                loop={true}
                style={{ width: 24, height: 24, margin: '0 auto' }}
              />
            ) : (
              <div className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center text-lg sm:text-xl mx-auto">
                {getWeatherIcon(hour.weatherCode)}
              </div>
            )}
            <p className="text-theme-dynamic-text font-semibold text-xs sm:text-sm mt-1">
              {Math.round(hour.temperature)}°
            </p>
            <div className="flex items-center justify-center mt-1">
              <span className="text-theme-dynamic-secondary-text text-xs">💧 {hour.precipitation}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default HourlyForecast;
