import React from 'react';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import Lottie from 'lottie-react';
import sunny from '../../assets/animations/sunny.json';
import cloudy from '../../assets/animations/cloudy.json';
import rainy from '../../assets/animations/rainy.json';
import snowy from '../../assets/animations/snowy.json';

const WeeklyForecast = ({ daily }) => {
  if (!daily || !daily.time) return null;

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

  const getDayName = (date, index) => {
    if (index === 0) return 'Today';
    if (index === 1) return 'Tomorrow';
    return format(date, 'EEEE');
  };

  // Get next 7 days
  const next7Days = daily.time.slice(0, 7).map((time, index) => ({
    date: parseISO(time),
    maxTemp: daily.temperature_2m_max[index],
    minTemp: daily.temperature_2m_min[index],
    weatherCode: daily.weathercode[index],
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-theme-dynamic-glassmorphic rounded-3xl w-full p-4 sm:p-6"
    >
      <h3 className="text-lg sm:text-xl font-semibold text-theme-dynamic-text mb-3 sm:mb-4 text-center">7-Day Forecast</h3>
      <div className="space-y-2 sm:space-y-3">
        {next7Days.map((day, index) => (
          <motion.div
            key={index}
            className="flex items-center justify-between p-3 sm:p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors touch-manipulation"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="text-left">
                <p className="text-theme-dynamic-text font-medium text-sm">{getDayName(day.date, index)}</p>
                <p className="text-theme-dynamic-secondary-text text-xs">{format(day.date, 'MMM d')}</p>
              </div>
              {isValidAnimation(getWeatherAnimation(day.weatherCode)) ? (
                <Lottie
                  animationData={getWeatherAnimation(day.weatherCode)}
                  loop={true}
                  style={{ width: 28, height: 28 }}
                />
              ) : (
                <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center text-lg sm:text-xl">
                  {getWeatherIcon(day.weatherCode)}
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-theme-dynamic-text font-semibold text-sm">{Math.round(day.maxTemp)}°</span>
              <span className="text-theme-dynamic-secondary-text text-sm">{Math.round(day.minTemp)}°</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default WeeklyForecast;
