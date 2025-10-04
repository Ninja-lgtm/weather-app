const apiKey = "baa088e83a60cf0f94d54e09efabad8b";

// Elements 
const weatherDiv = document.getElementById("weather");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

// Function: Fetch weather by coordinates
async function getWeatherByCoords(lat, lon) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );
    if (!response.ok) {
      throw new Error('Weather data not found');
    }
    const data = await response.json();
    displayWeather(data);
  } catch (err) {
    weatherDiv.innerHTML = "Error fetching weather ❌";
    console.error(err);
  }
}

// Function: Fetch weather by city 
async function getWeatherByCity(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    if (!response.ok) {
      throw new Error('City not found');
    }
    const data = await response.json();
    displayWeather(data);
  } catch (err) {
    weatherDiv.innerHTML = "City not found ❌";
    console.error(err);
  }
}

// Function: Display weather
function displayWeather(data) {
  const { name } = data;
  const { icon, description } = data.weather[0];
  const { temp, humidity, feels_like } = data.main;

  weatherDiv.innerHTML = `
    <h2>${name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
    <p>🌡️ Temp: ${Math.round(temp)}°C (feels like ${Math.round(feels_like)}°C)</p>
    <p>💧 Humidity: ${humidity}%</p>
    <p>🌥️ Condition: ${description}</p>
  `;
}

// Event: Get weather by location
getWeatherBtn.addEventListener("click", () => {
  weatherDiv.innerHTML = "Getting location...";
  
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        getWeatherByCoords(latitude, longitude);
      },
      (error) => {
        weatherDiv.innerHTML = "Location access denied ❌";
        console.error(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  } else {
    weatherDiv.innerHTML = "Geolocation not supported ❌";
  }
});

// Event: Get weather by city
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    weatherDiv.innerHTML = "Searching...";
    getWeatherByCity(city);
  }
});

// Also allow search on Enter key
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) {
      weatherDiv.innerHTML = "Searching...";
      getWeatherByCity(city);
    }
  }
});