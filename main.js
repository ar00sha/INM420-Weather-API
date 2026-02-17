console.log("main.js loaded");


const apiKey = "370a4ad1a22c4e72b03232551260302";


function generateWeatherApiUrl(city, apiKey) {
  return `https://api.weatherapi.com/v1/current.json?q=${city}&key=${apiKey}`;
}

// fetch weather
async function getWeatherDetails(city) {
  const url = generateWeatherApiUrl(city, apiKey);

  try {
    const response = await fetch(url);
    const data = await response.json();

    // If API returns error (invalid city)
    if (data.error) {
      displayError("City not found. Try again.");
      return;
    }

    const name = data.location.name;
    const country = data.location.country;
    const temp = data.current.temp_c;
    const text = data.current.condition.text;
    const icon = data.current.condition.icon;

    displayWeatherInfo(name, country, temp, icon, text);

  } catch (error) {
    displayError("Something went wrong. Please try again.");
    console.error(error);
  }
}

// display weather on page
function displayWeatherInfo(name, country, temp, icon, text) {
  document.querySelector("#location").textContent = `${name}, ${country}`;
  document.querySelector("#temperature").textContent = `${temp}°C`;
  document.querySelector("#description").textContent = text;
  document.querySelector("#weather-icon").src = `https:${icon}`;
  document.querySelector("#weather-icon").alt = text;

  document.querySelector("#error-message").textContent = "";
}

// display error
function displayError(message) {
  document.querySelector("#error-message").textContent = message;

  document.querySelector("#location").textContent = "";
  document.querySelector("#temperature").textContent = "";
  document.querySelector("#description").textContent = "";
  document.querySelector("#weather-icon").src = "";
}

// input event
const cityInput = document.querySelector("#city-input");

cityInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();

    if (city !== "") {
      getWeatherDetails(city);
      cityInput.value = "";
    }
  }
});

