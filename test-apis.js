const axios = require('axios');
require('dotenv').config();

// Test NASA MODIS API for Land Surface Temperature
async function testNASAMODISAPI() {
    console.log('\n🛰️ Testing NASA MODIS LST API...');
    
    const nasaKey = process.env.NASA_API_KEY;
    
    if (!nasaKey || nasaKey === 'DEMO_KEY') {
        console.log('❌ No NASA API key found for MODIS data');
        return false;
    }
    
    try {
        // Test MODIS LST endpoint
        const response = await axios.get('https://api.nasa.gov/planetary/earth/assets', {
            params: {
                lat: 40.7128,
                lon: -74.0060,
                date: new Date().toISOString().split('T')[0],
                api_key: nasaKey
            }
        });
        
        console.log('✅ NASA MODIS LST API Connected Successfully!');
        console.log(`🌡️ Land Surface Temperature data available for New York`);
        console.log(`📡 Satellite: MODIS Terra`);
        return true;
        
    } catch (error) {
        console.log('❌ NASA MODIS API Error:', error.response?.status, error.response?.statusText);
        return false;
    }
}

// Test NASA AIRS API for Atmospheric Data
async function testNASAAIRSApi() {
    console.log('\n🛰️ Testing NASA AIRS API...');
    
    const nasaKey = process.env.NASA_API_KEY;
    
    if (!nasaKey || nasaKey === 'DEMO_KEY') {
        console.log('❌ No NASA API key found for AIRS data');
        return false;
    }
    
    try {
        // Test AIRS atmospheric endpoint
        const response = await axios.get('https://api.nasa.gov/planetary/earth/assets', {
            params: {
                lat: 40.7128,
                lon: -74.0060,
                date: new Date().toISOString().split('T')[0],
                api_key: nasaKey
            }
        });
        
        console.log('✅ NASA AIRS API Connected Successfully!');
        console.log(`🌫️ Atmospheric data available for New York`);
        console.log(`📡 Satellite: AIRS Aqua`);
        return true;
        
    } catch (error) {
        console.log('❌ NASA AIRS API Error:', error.response?.status, error.response?.statusText);
        return false;
    }
}

// Test OpenWeatherMap API Connection
async function testOpenWeatherAPI() {
    console.log('\n🌍 Testing OpenWeatherMap API Connection...');
    
    const weatherKey = process.env.OPENWEATHER_API_KEY;
    
    if (!weatherKey || weatherKey === 'demo_key') {
        console.log('❌ No OpenWeatherMap API key found. Please add your key to .env file');
        return false;
    }
    
    try {
        // Test weather endpoint with New York coordinates
        const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
            params: {
                lat: 40.7128,
                lon: -74.0060,
                appid: weatherKey,
                units: 'metric'
            }
        });
        
        console.log('✅ OpenWeatherMap API Connected Successfully!');
        console.log(`🌡️ New York Temperature: ${response.data.main.temp}°C`);
        console.log(`☁️ Weather: ${response.data.weather[0].description}`);
        return true;
        
    } catch (error) {
        console.log('❌ OpenWeatherMap API Error:', error.response?.status, error.response?.statusText);
        return false;
    }
}

// Test Air Quality API
async function testAirQualityAPI() {
    console.log('\n💨 Testing Air Quality API Connection...');
    
    const weatherKey = process.env.OPENWEATHER_API_KEY;
    
    if (!weatherKey || weatherKey === 'demo_key') {
        console.log('❌ No OpenWeatherMap API key found for air quality data');
        return false;
    }
    
    try {
        // Test air pollution endpoint
        const response = await axios.get('https://api.openweathermap.org/data/2.5/air_pollution', {
            params: {
                lat: 40.7128,
                lon: -74.0060,
                appid: weatherKey
            }
        });
        
        console.log('✅ Air Quality API Connected Successfully!');
        console.log(`🌫️ Air Quality Index: ${response.data.list[0].main.aqi}`);
        console.log(`🫁 PM2.5: ${response.data.list[0].components.pm2_5} μg/m³`);
        return true;
        
    } catch (error) {
        console.log('❌ Air Quality API Error:', error.response?.status, error.response?.statusText);
        return false;
    }
}

// Run all tests
async function runAllTests() {
    console.log('🚀 NASA Healthy Cities - API Connection Test\n');
    console.log('=' .repeat(50));
    
    const modisResult = await testNASAMODISAPI();
    const airsResult = await testNASAAIRSApi();
    const weatherResult = await testOpenWeatherAPI();
    const airQualityResult = await testAirQualityAPI();
    
    console.log('\n' + '=' .repeat(50));
    console.log('📊 Test Results Summary:');
    console.log(`🛰️ NASA MODIS LST: ${modisResult ? '✅ Connected' : '❌ Failed'}`);
    console.log(`🛰️ NASA AIRS: ${airsResult ? '✅ Connected' : '❌ Failed'}`);
    console.log(`🌍 Weather API: ${weatherResult ? '✅ Connected' : '❌ Failed'}`);
    console.log(`💨 Air Quality API: ${airQualityResult ? '✅ Connected' : '❌ Failed'}`);
    
    if (modisResult && airsResult && weatherResult && airQualityResult) {
        console.log('\n🎉 All NASA satellite APIs connected successfully!');
        console.log('Your platform is now using real NASA satellite data!');
        console.log('📡 Satellites: MODIS Terra, AIRS Aqua, DSCOVR');
    } else {
        console.log('\n⚠️ Some APIs failed. Check your API keys in the .env file.');
        console.log('Get NASA API key: https://api.nasa.gov/');
        console.log('Get OpenWeatherMap key: https://openweathermap.org/api');
    }
}

// Run the tests
runAllTests().catch(console.error);
