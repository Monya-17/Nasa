# PowerShell script to update API keys
# Run this script after you get your API keys

Write-Host "🔧 NASA API Key Setup Helper" -ForegroundColor Cyan
Write-Host "=" * 40

# Get NASA API Key
Write-Host "`n🛰️ Enter your NASA API Key:" -ForegroundColor Yellow
Write-Host "Get it from: https://api.nasa.gov/" -ForegroundColor Gray
$nasaKey = Read-Host "NASA API Key"

# Get OpenWeatherMap API Key  
Write-Host "`n🌍 Enter your OpenWeatherMap API Key:" -ForegroundColor Yellow
Write-Host "Get it from: https://openweathermap.org/api" -ForegroundColor Gray
$weatherKey = Read-Host "OpenWeatherMap API Key"

# Update .env file
if ($nasaKey -and $weatherKey) {
    $envContent = @"
# NASA API Configuration
NASA_API_KEY=$nasaKey

# OpenWeatherMap API Configuration  
OPENWEATHER_API_KEY=$weatherKey

# Server Configuration
PORT=3000
"@
    
    $envContent | Out-File -FilePath .env -Encoding UTF8
    
    Write-Host "`n✅ API keys updated successfully!" -ForegroundColor Green
    Write-Host "🔄 Please restart your server with: npm start" -ForegroundColor Yellow
    Write-Host "🧪 Test your connections with: node test-apis.js" -ForegroundColor Yellow
} else {
    Write-Host "`n❌ Please provide both API keys" -ForegroundColor Red
}

Write-Host "`nPress any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")








