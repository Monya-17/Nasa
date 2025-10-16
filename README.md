# NASA Healthy Cities Platform
## Data Pathways to Healthy Cities and Human Settlements

A comprehensive platform developed for the **NASA Space Apps Challenge 2025** that leverages NASA's Earth Science data to analyze and improve urban health and sustainable human settlements.

## 🚀 Features

- **Real-time Air Quality Monitoring**: Track air pollution levels using NASA Earth observation data
- **Weather Analysis**: Monitor temperature, humidity, and atmospheric conditions
- **Urban Heat Island Detection**: Analyze temperature differences between urban and rural areas
- **City Health Scoring**: Comprehensive health assessment based on multiple environmental factors
- **Actionable Recommendations**: Data-driven suggestions for improving city health
- **Interactive Dashboard**: Modern, responsive web interface

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **APIs**: NASA Earth Science APIs, OpenWeatherMap API
- **Styling**: Modern CSS with gradients and animations

## 📊 Data Sources

1. **NASA Earth Imagery API**: Satellite imagery and Earth observation data
2. **OpenWeatherMap Air Pollution API**: Real-time air quality measurements
3. **OpenWeatherMap Weather API**: Current weather conditions
4. **Simulated Urban Heat Island Data**: Temperature analysis for urban planning

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- NASA API key (optional, demo key available)
- OpenWeatherMap API key (optional, demo data available)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nasa-healthy-cities-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your API keys:
   ```
   NASA_API_KEY=your_nasa_api_key_here
   OPENWEATHER_API_KEY=your_openweather_api_key_here
   PORT=3000
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🌍 How to Use

1. **Enter City Information**: Input city name and coordinates
2. **Quick Demo**: Use the demo buttons for major cities (New York, London, Tokyo, Los Angeles)
3. **Analyze**: Click "Analyze City" to fetch comprehensive health data
4. **Review Results**: View air quality, weather, heat island effects, and overall health score
5. **Follow Recommendations**: Implement suggested improvements for healthier cities

## 📈 Health Score Calculation

The platform calculates a comprehensive health score (0-100) based on:

- **Air Quality Index (AQI)**: Primary air pollution measurements
- **Temperature Extremes**: Impact of extreme heat/cold
- **Urban Heat Island Effect**: Temperature difference between urban and rural areas
- **Environmental Factors**: Humidity, pressure, and other atmospheric conditions

## 🎯 NASA Space Apps Challenge Alignment

This platform directly addresses the **"Data Pathways to Healthy Cities and Human Settlements"** challenge by:

- **Leveraging NASA Data**: Utilizing Earth Science Division data for urban analysis
- **Promoting Sustainability**: Providing insights for sustainable city planning
- **Improving Human Health**: Monitoring environmental factors affecting urban populations
- **Data-Driven Solutions**: Creating actionable pathways for healthier cities

## 🔧 API Endpoints

- `GET /api/earth-imagery` - NASA Earth imagery data
- `GET /api/air-quality` - Air quality measurements
- `GET /api/weather` - Current weather conditions
- `GET /api/urban-heat-island` - Urban heat island analysis
- `GET /api/city-health-score` - Comprehensive health assessment

## 🌟 Key Features

### Real-time Monitoring
- Live air quality data
- Current weather conditions
- Urban heat island tracking

### Comprehensive Analysis
- Multi-factor health scoring
- Environmental impact assessment
- Trend analysis capabilities

### Actionable Insights
- Personalized recommendations
- Sustainability suggestions
- Health improvement strategies

## 🤝 Contributing

This project was developed for the NASA Space Apps Challenge 2025. Contributions are welcome to enhance the platform's capabilities and expand its data sources.

## 📄 License

MIT License - See LICENSE file for details

## 🏆 NASA Space Apps Challenge 2025

Developed as part of the NASA Space Apps Challenge 2025, focusing on using NASA's Earth Science data to create pathways for healthier cities and human settlements.

---

**Built with ❤️ for NASA Space Apps Challenge 2025**






