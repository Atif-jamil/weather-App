// API Configuration
const API_KEY = '86932600638e8485ee5183121c31f431'; // Replace with your API key
const CURRENT_WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const mainWeather = document.getElementById('mainWeather');
const forecastSection = document.getElementById('forecastSection');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const searchHistory = document.getElementById('searchHistory');

// Search History
let history = JSON.parse(localStorage.getItem('weatherHistory')) || [];

// Initialize
window.addEventListener('load', () => {
    updateSearchHistory();
    displayCurrentDate();
});

// Event Listeners
searchBtn.addEventListener('click', () => searchWeather());
locationBtn.addEventListener('click', getCurrentLocation);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchWeather();
});

// Display current date
function displayCurrentDate() {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    document.getElementById('currentDate').textContent =
        new Date().toLocaleDateString('en-US', options);
}

// Get current location
function getCurrentLocation() {
    if (navigator.geolocation) {
        loading.classList.add('show');
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeatherByCoords(latitude, longitude);
            },
            (error) => {
                showError('Unable to get your location. Please search manually.');
                loading.classList.remove('show');
            }
        );
    } else {
        showError('Geolocation is not supported by your browser.');
    }
}

// Fetch weather by coordinates
async function fetchWeatherByCoords(lat, lon) {
    try {
        const [currentData, forecastData] = await Promise.all([
            fetch(`${CURRENT_WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
            fetch(`${FORECAST_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
        ]);

        if (!currentData.ok || !forecastData.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const current = await currentData.json();
        const forecast = await forecastData.json();

        displayWeather(current);
        displayForecast(forecast);
        addToHistory(current.name);
        changeBackground(current.weather[0].main, current.weather[0].icon);
    } catch (err) {
        showError(err.message);
    } finally {
        loading.classList.remove('show');
    }
}

// Search weather
async function searchWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        showError('Please enter a city name');
        return;
    }

    loading.classList.add('show');
    error.classList.remove('show');
    mainWeather.classList.remove('show');
    forecastSection.classList.remove('show');

    try {
        const [currentData, forecastData] = await Promise.all([
            fetch(`${CURRENT_WEATHER_URL}?q=${city}&appid=${API_KEY}&units=metric`),
            fetch(`${FORECAST_URL}?q=${city}&appid=${API_KEY}&units=metric`)
        ]);

        if (!currentData.ok) {
            if (currentData.status === 404) {
                throw new Error('City not found. Please check the spelling.');
            } else if (currentData.status === 401) {
                throw new Error('Invalid API key. Please check your configuration.');
            } else {
                throw new Error('Failed to fetch weather data.');
            }
        }

        const current = await currentData.json();
        const forecast = await forecastData.json();

        displayWeather(current);
        displayForecast(forecast);
        addToHistory(city);
        changeBackground(current.weather[0].main, current.weather[0].icon);

    } catch (err) {
        showError(err.message);
    } finally {
        loading.classList.remove('show');
    }
}

// Display current weather
function displayWeather(data) {
    document.getElementById('cityName').textContent =
        `${data.name}, ${data.sys.country}`;

    const iconCode = data.weather[0].icon;
    document.getElementById('weatherIcon').src =
        `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

    document.getElementById('temperature').textContent =
        `${Math.round(data.main.temp)}°C`;

    document.getElementById('description').textContent =
        data.weather[0].description;

    document.getElementById('feelsLike').textContent =
        `Feels like ${Math.round(data.main.feels_like)}°C`;

    document.getElementById('humidity').textContent =
        `${data.main.humidity}%`;

    document.getElementById('windSpeed').textContent =
        `${data.wind.speed} m/s`;

    document.getElementById('pressure').textContent =
        `${data.main.pressure} hPa`;

    document.getElementById('visibility').textContent =
        `${(data.visibility / 1000).toFixed(1)} km`;

    document.getElementById('clouds').textContent =
        `${data.clouds.all}%`;

    document.getElementById('windDirection').textContent =
        getWindDirection(data.wind.deg);

    document.getElementById('sunrise').textContent =
        formatTime(data.sys.sunrise, data.timezone);

    document.getElementById('sunset').textContent =
        formatTime(data.sys.sunset, data.timezone);

    mainWeather.classList.add('show');
}

// Display 5-day forecast
function displayForecast(data) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';

    // Get one forecast per day (at 12:00)
    const dailyForecasts = data.list.filter(item =>
        item.dt_txt.includes('12:00:00')
    ).slice(0, 5);

    dailyForecasts.forEach(day => {
        const date = new Date(day.dt * 1000);
        const card = document.createElement('div');
        card.className = 'forecast-card';

        card.innerHTML = `
                    <div class="forecast-date">
                        ${date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </div>
                    <img class="forecast-icon" 
                         src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" 
                         alt="${day.weather[0].description}">
                    <div class="forecast-temp">${Math.round(day.main.temp)}°C</div>
                    <div class="forecast-desc">${day.weather[0].description}</div>
                    <div class="temp-range">
                        <span>↑ ${Math.round(day.main.temp_max)}°</span>
                        <span>↓ ${Math.round(day.main.temp_min)}°</span>
                    </div>
                `;

        forecastContainer.appendChild(card);
    });

    forecastSection.classList.add('show');
}

// Helper functions
function formatTime(timestamp, timezone) {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toUTCString().slice(-12, -7);
}

function getWindDirection(deg) {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(deg / 45) % 8;
    return directions[index];
}

function changeBackground(weather, icon) {
    document.body.className = '';

    if (icon.includes('n')) {
        document.body.classList.add('night');
    } else if (weather === 'Clear') {
        document.body.classList.add('clear-sky');
    } else if (weather === 'Clouds') {
        document.body.classList.add('cloudy');
    } else if (weather === 'Rain' || weather === 'Drizzle') {
        document.body.classList.add('rainy');
    } else if (weather === 'Snow') {
        document.body.classList.add('snowy');
    }
}

function showError(message) {
    error.textContent = message;
    error.classList.add('show');
    setTimeout(() => error.classList.remove('show'), 5000);
}

// Search history functions
function addToHistory(city) {
    const capitalizedCity = city.charAt(0).toUpperCase() + city.slice(1);

    if (!history.includes(capitalizedCity)) {
        history.unshift(capitalizedCity);
        history = history.slice(0, 5); // Keep only last 5
        localStorage.setItem('weatherHistory', JSON.stringify(history));
        updateSearchHistory();
    }
}

function updateSearchHistory() {
    searchHistory.innerHTML = '';

    if (history.length > 0) {
        history.forEach(city => {
            const tag = document.createElement('div');
            tag.className = 'history-tag';
            tag.innerHTML = `
                        ${city}
                        <span class="remove" data-city="${city}">×</span>
                    `;

            tag.addEventListener('click', (e) => {
                if (e.target.classList.contains('remove')) {
                    removeFromHistory(e.target.dataset.city);
                } else {
                    cityInput.value = city;
                    searchWeather();
                }
            });

            searchHistory.appendChild(tag);
        });
    }
}

function removeFromHistory(city) {
    history = history.filter(c => c !== city);
    localStorage.setItem('weatherHistory', JSON.stringify(history));
    updateSearchHistory();
}