# ⛅ Weather Dashboard

A full-stack weather app with a Node.js/Express backend and a vanilla HTML frontend.

## Stack
- **Backend:** Node.js + Express (mock data, port 3002)
- **Frontend:** Vanilla HTML/CSS/JS

## Quick Start

### 1. Start the Backend
```bash
cd backend
npm install
npm start
```
API runs at: **http://localhost:3002**

### 2. Open the Frontend
Open `frontend/index.html` in your browser.

## API Endpoints

| Method | URL              | Description              |
|--------|------------------|--------------------------|
| GET    | /cities          | List all available cities|
| GET    | /weather/:city   | Get weather for a city   |

## Available Cities
London, Paris, Tokyo, New York, Sydney, Mumbai, Dubai, Toronto

## Features
- Quick-select city chips
- Temperature, humidity, wind speed display
- Clean glassmorphism dark UI

## Going Live
Replace the mock data in `backend/server.js` with a real API call to
[OpenWeatherMap](https://openweathermap.org/api) using your free API key.
