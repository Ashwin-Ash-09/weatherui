
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const LocationHandler = ({ setLocation, setCurrentCity }) => {
  const [error, setError] = useState(null);
  const hasFetched = useRef(false); // Prevent multiple API calls

  useEffect(() => {
    if (hasFetched.current) return; // Skip if already fetched
    hasFetched.current = true;

    const getLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setLocation({
              lat: position.coords.latitude,
              lon: position.coords.longitude,
            });
            setCurrentCity("Current Location");
          },
          (err) => {
            setError(`Unable to access your location. Please enable location services or search for a city manually.`);
            fetchLocationByIp();
          }
        );
      } else {
        setError('Location services are not supported by this browser. Please search for a city manually.');
        fetchLocationByIp();
      }
    };

    const fetchLocationByIp = async () => {
      try {
        // Using Cloudflare's IP geolocation API (supports CORS, no token needed)
        const response = await axios.get('https://ipv4-check-perf.radar.cloudflare.com/api/info', { timeout: 5000 });
        setLocation({
          lat: response.data.latitude,
          lon: response.data.longitude,
          city: response.data.city,
        });
        setCurrentCity(response.data.city || "Unknown Location");
      } catch (ipError) {
        setError(`Unable to determine your location automatically. Please search for a city manually.`);
      }
    };

    getLocation();
  }, [setLocation]);

  return null; // This component does not render anything
};

export default LocationHandler;
