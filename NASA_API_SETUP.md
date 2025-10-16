# 🚀 NASA API Setup Guide

## Step 1: Get Your NASA API Key
1. Visit: **https://api.nasa.gov/**
2. Click **"Generate API Key"**
3. Fill out the form (it's completely free!)
4. Copy your API key

## Step 2: Get Your OpenWeatherMap API Key
1. Visit: **https://openweathermap.org/api**
2. Sign up for a free account
3. Go to your dashboard and copy your API key

## Step 3: Update Your .env File
Open the `.env` file in your project and replace:

```
NASA_API_KEY=DEMO_KEY
```
with:
```
NASA_API_KEY=your_actual_nasa_key_here
```

And replace:
```
OPENWEATHER_API_KEY=demo_key
```
with:
```
OPENWEATHER_API_KEY=your_actual_openweather_key_here
```

## Step 4: Restart Your Server
After updating the keys, restart your server:
```bash
npm start
```

## What You'll Get With Real API Keys:

### 🛰️ Real NASA Data:
- **EPIC Images**: Actual Earth photos from DSCOVR satellite
- **APOD**: Daily astronomy pictures from NASA
- **NEO Data**: Real asteroid information
- **Mars Weather**: Live weather data from Mars InSight

### 🌍 Real Weather Data:
- **Air Quality**: Actual PM2.5, PM10, O3 levels
- **Weather**: Real temperature, humidity, pressure
- **Location-based**: Accurate data for any city worldwide

## Current Status:
- ✅ NASA APIs: Ready to connect (currently in demo mode)
- ✅ OpenWeatherMap: Ready to connect (currently in demo mode)
- ✅ Environment file: Created and ready for your keys

Just add your API keys and restart the server to get real data! 🎯





