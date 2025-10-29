import { useState, useEffect, useContext } from 'react';
import Background from './components/layout/Background';
import Navbar from './components/layout/Navbar';
import WeatherCard from './components/weather/WeatherCard';
import HourlyForecast from './components/weather/HourlyForecast';
import WeeklyForecast from './components/weather/WeeklyForecast';
import LocationHandler from './components/handlers/LocationHandler';
import useWeather from './hooks/useWeather';
import { ThemeProvider, ThemeContext } from './contexts/ThemeContext';
import SkeletonLoader from './components/ui/SkeletonLoader';

function AppContent() {
  const [location, setLocation] = useState(null);
  const { weatherData, loading, error, currentCity, setCurrentCity, fetchWeatherByCity, fetchWeatherByLocation } = useWeather();
  const { updateThemeBasedOnTime } = useContext(ThemeContext);

  useEffect(() => {
    if (location && location.lat && location.lon) {
      fetchWeatherByLocation(location.lat, location.lon);
    }
  }, [location, fetchWeatherByLocation]);

  useEffect(() => {
    if (weatherData?.daily?.sunrise?.[0] && weatherData?.daily?.sunset?.[0]) {
      updateThemeBasedOnTime(weatherData.daily.sunrise[0], weatherData.daily.sunset[0]);
    }
  }, [weatherData, updateThemeBasedOnTime]);

  const handleSearch = (city) => {
    fetchWeatherByCity(city);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center font-sans px-4 sm:px-6 lg:px-8">
      <Background weathercode={weatherData?.current_weather?.weathercode} />
      <Navbar onSearch={handleSearch} />
      <main className="z-10 flex flex-col items-center w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl pt-20">
        <LocationHandler setLocation={setLocation} setCurrentCity={setCurrentCity} />

        {loading && <SkeletonLoader />}
        {!loading && error && (
          <div className="bg-theme-dynamic-glassmorphic rounded-3xl p-4 sm:p-6 text-center max-w-xs sm:max-w-sm mx-auto mb-4 sm:mb-6">
            <p className="text-red-400 text-base sm:text-lg">{error}</p>
          </div>
        )}
        {!loading && weatherData && (
          <div className="flex flex-col items-center space-y-6 pt-[30px] sm:space-y-8 w-full">
            <WeatherCard weatherData={weatherData} city={currentCity} />
            <HourlyForecast hourly={weatherData.hourly} />
            <WeeklyForecast daily={weatherData.daily} />
          </div>
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
