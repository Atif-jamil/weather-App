A beautiful and intuitive weather application that provides real-time weather information for cities around the world. Built with HTML, CSS, and JavaScript, this app fetches live weather data using a weather API to deliver accurate and up-to-date forecasts.

weatherbrodcast.netlify.app

✨ Features
🌍 Real-Time Weather Data – Get current weather conditions for any city

🔍 City Search – Easy search functionality to find weather by location

📊 Detailed Information – Temperature, humidity, wind speed, and more

🎨 Dynamic Weather Icons – Visual representation of weather conditions

📱 Fully Responsive – Works seamlessly on desktop, tablet, and mobile

🌡️ Temperature Units – Celsius and Fahrenheit support

🕒 Last Updated – Shows when the weather data was last refreshed

🎭 Background Changes – Dynamic backgrounds based on weather conditions

🛠️ Technologies Used
HTML5 – Structure and semantics

CSS3 – Styling and animations

JavaScript (ES6) – Functionality and API integration

Weather API – OpenWeatherMap / WeatherAPI / Custom API

Font Awesome – Icons and visual elements

Google Fonts – Typography

📁 Project Structure
text
live-weather-app/
├── index.html          # Main HTML file
├── style.css           # All styles and responsive design
├── script.js           # JavaScript logic and API calls
├── assets/             # Images and icons
│   ├── icons/          # Weather icons
│   └── backgrounds/    # Dynamic background images
└── README.md           # Project documentation
🚀 Getting Started
Prerequisites
A modern web browser (Chrome, Firefox, Safari, Edge)

Code editor (VS Code, Sublime Text, etc.)

API key from a weather service provider

Installation
Clone the repository

bash
cd live-weather-app
Get an API Key

Sign up at OpenWeatherMap or your preferred weather API provider

Generate your free API key

Copy the API key for later use

Configure the API

Open script.js

Find the API_KEY variable

Replace 'YOUR_API_KEY_HERE' with your actual API key

javascript
const API_KEY = 'your-actual-api-key-here';
Run the application

Open index.html in your browser

Or use Live Server in VS Code for auto-refresh

💻 Usage
Search for a city

Type any city name in the search box

Press Enter or click the search button

View weather information

Current temperature

Weather condition (Sunny, Cloudy, Rainy, etc.)

Humidity percentage

Wind speed

Feels like temperature

Toggle temperature units (if implemented)

Switch between Celsius and Fahrenheit

🌐 API Integration
This app uses the OpenWeatherMap API (or your chosen API) to fetch:

Current weather data

5-day forecast (optional)

Weather icons

Location-based data
