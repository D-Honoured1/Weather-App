// ============================
// Weather App Logic
// ============================

// Replace with your OpenWeatherMap API key
const API_KEY = "22eee5d083f9fd5626746b05f8cf2502";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Select DOM elements
const form = document.getElementById("weather-form");
const input = document.getElementById("city-input");
const results = document.getElementById("results");
const loading = document.getElementById("loading");

// Fetch weather data from API
async function fetchWeather(city) {
  try {
    // Show loading
    loading.classList.remove("hidden");
    results.innerHTML = "";

    const response = await fetch(
      `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log("Full API response:", data); // Debugging

    // Process the data
    const processed = processWeatherData(data);
    console.log("Processed Data:", processed); // Debugging

    // Display on UI
    displayWeather(processed);
  } catch (error) {
    results.innerHTML = `<p>${error.message}</p>`;
  } finally {
    loading.classList.add("hidden");
  }
}

// Extract useful weather info
function processWeatherData(data) {
  return {
    location: `${data.name}, ${data.sys.country}`,
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    description: data.weather[0].description,
    icon: data.weather[0].icon, // for optional icons
  };
}

// Render weather to the DOM
function displayWeather(weather) {
  results.innerHTML = `
    <h2>${weather.location}</h2>
    <p><strong>${weather.temperature}°C</strong> (feels like ${weather.feelsLike}°C)</p>
    <p>${weather.description}</p>
    <p>Humidity: ${weather.humidity}%</p>
  `;

  // Optional: add icon
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
  const img = document.createElement("img");
  img.src = iconUrl;
  img.alt = weather.description;
  results.appendChild(img);
}

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (city) {
    fetchWeather(city);
    input.value = "";
  }
});
