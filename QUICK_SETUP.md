# 🔧 Quick API Key Update Guide

## Step 1: Get Your API Keys

### NASA API Key (Free)
1. Go to: **https://api.nasa.gov/**
2. Click **"Generate API Key"**
3. Fill out the form (name, email, purpose)
4. Copy your API key

### OpenWeatherMap API Key (Free)
1. Go to: **https://openweathermap.org/api**
2. Click **"Sign Up"** 
3. Verify your email
4. Go to **"API Keys"** in your dashboard
5. Copy your API key

## Step 2: Update Your .env File

Open the `.env` file and replace:

```env
NASA_API_KEY=DEMO_KEY
```
with:
```env
NASA_API_KEY=your_actual_nasa_key_here
```

And replace:
```env
OPENWEATHER_API_KEY=demo_key
```
with:
```env
OPENWEATHER_API_KEY=your_actual_openweather_key_here
```

## Step 3: Test Your Connections

Run the test script:
```bash
node test-apis.js
```

This will test all your API connections and show you if they're working!

## Step 4: Restart Your Server

After updating the keys:
```bash
npm start
```

## What You'll See:

### ✅ With Real API Keys:
- Real NASA satellite images
- Actual weather data
- Live air quality measurements
- Real asteroid information
- Mars weather data

### ❌ With Demo Keys (Current):
- Simulated data
- Demo images
- Fake measurements

## Need Help?

If you get errors:
1. Check your API keys are correct
2. Make sure you've saved the .env file
3. Restart the server after changes
4. Run `node test-apis.js` to debug

Your platform is ready - just add the real API keys! 🚀








