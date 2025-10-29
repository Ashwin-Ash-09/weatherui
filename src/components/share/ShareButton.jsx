import { useState } from 'react';
import { motion } from 'framer-motion';

const ShareButton = ({ weatherData, city }) => {
  const [copied, setCopied] = useState(false);

  const generateForecastText = () => {
    if (!weatherData) return '';
    const current = weatherData.current_weather;
    const today = weatherData.daily;
    const temp = Math.round(current.temperature);
    const condition = getWeatherDescription(current.weathercode);
    const maxTemp = Math.round(today.temperature_2m_max[0]);
    const minTemp = Math.round(today.temperature_2m_min[0]);

    return `🌤️ Weather in ${city || 'Current Location'}:\n` +
           `Current: ${temp}°C, ${condition}\n` +
           `Today: High ${maxTemp}°C, Low ${minTemp}°C\n` +
           `Wind: ${current.windspeed} km/h\n` +
           `#WeatherApp`;
  };

  const handleShare = async () => {
    const text = generateForecastText();
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Weather Forecast',
          text: text,
        });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  const getWeatherDescription = (code) => {
    const descriptions = {
      0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
      45: 'Fog', 48: 'Depositing rime fog', 51: 'Light drizzle', 53: 'Moderate drizzle',
      55: 'Dense drizzle', 61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
      71: 'Slight snow fall', 73: 'Moderate snow fall', 75: 'Heavy snow fall',
      80: 'Slight rain showers', 81: 'Moderate rain showers', 82: 'Violent rain showers',
      95: 'Thunderstorm', 96: 'Thunderstorm with slight hail', 99: 'Thunderstorm with heavy hail',
    };
    return descriptions[code] || 'Unknown';
  };

  return (
    <motion.button
      onClick={handleShare}
      className="px-4 py-2 bg-[var(--theme-background)]/20 text-[var(--theme-text)] rounded-lg hover:bg-[var(--theme-background)]/30 transition-colors flex items-center gap-2"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span>📤</span>
      <span>{copied ? 'Copied!' : 'Share'}</span>
    </motion.button>
  );
};

export default ShareButton;
