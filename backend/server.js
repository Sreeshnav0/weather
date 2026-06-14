const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Mock weather data (replace API_KEY with a real OpenWeatherMap key for live data)
const weatherData = {
  london:    { city: 'London',    temp: 15, feels: 13, humidity: 72, wind: 14, desc: 'Partly Cloudy', icon: '⛅' },
  paris:     { city: 'Paris',     temp: 18, feels: 16, humidity: 65, wind: 10, desc: 'Sunny',         icon: '☀️' },
  tokyo:     { city: 'Tokyo',     temp: 22, feels: 21, humidity: 60, wind: 8,  desc: 'Clear',         icon: '🌤' },
  newyork:   { city: 'New York',  temp: 20, feels: 18, humidity: 55, wind: 18, desc: 'Windy',         icon: '🌬️' },
  sydney:    { city: 'Sydney',    temp: 25, feels: 24, humidity: 50, wind: 12, desc: 'Clear',         icon: '☀️' },
  mumbai:    { city: 'Mumbai',    temp: 32, feels: 36, humidity: 80, wind: 15, desc: 'Humid',         icon: '🌡️' },
  dubai:     { city: 'Dubai',     temp: 38, feels: 42, humidity: 30, wind: 6,  desc: 'Hot & Sunny',   icon: '🔆' },
  toronto:   { city: 'Toronto',   temp: 12, feels: 10, humidity: 68, wind: 20, desc: 'Overcast',      icon: '☁️' },
};

app.get('/weather/:city', (req, res) => {
  const key = req.params.city.toLowerCase().replace(/\s+/g, '');
  const data = weatherData[key];
  if (!data) return res.status(404).json({ error: `No data for "${req.params.city}". Try: London, Paris, Tokyo, New York, Sydney, Mumbai, Dubai, Toronto` });
  res.json({ ...data, timestamp: new Date().toISOString() });
});

app.get('/cities', (req, res) => {
  res.json(Object.values(weatherData).map(d => d.city));
});

app.listen(3002, () => console.log('Weather API running on http://localhost:3002'));
