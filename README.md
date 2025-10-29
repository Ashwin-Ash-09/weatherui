# WeatherUI - Modern Weather Application

A beautiful, modern weather application built with React, Tailwind CSS, and Framer Motion.

## Features

- 🌍 Automatic location detection (GPS + IP fallback)
- 🎨 Glassmorphism UI design
- 🌤️ Dynamic weather-based backgrounds
- ⚡ Smooth Framer Motion animations
- 🔍 City search functionality
- 📱 Fully responsive design
- ☀️ Animated weather icons
- 🌡️ Real-time weather data from Open-Meteo API

## Installation

1. Extract the ZIP file
2. Navigate to the project directory:
   ```bash
   cd weatherui
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit: `http://localhost:3000`

## Build for Production

To create an optimized production build:

```bash
npm run build
```

The build files will be in the `dist` folder.

## Technologies Used

- React 18
- Vite (Build tool)
- Tailwind CSS
- Framer Motion
- Lottie React (for animations)
- Open-Meteo API
- ipinfo.io API

## Usage

- The app automatically detects your location on load
- Search for any city using the search bar
- View current temperature, weather conditions, humidity, and wind speed
- Enjoy dynamic backgrounds that change based on weather conditions

## API Information

This app uses free APIs:
- **Open-Meteo Weather API**: No API key required
- **Open-Meteo Geocoding API**: For city search
- **ipinfo.io**: For IP-based location fallback

## License

This project is open source and available for personal use.
