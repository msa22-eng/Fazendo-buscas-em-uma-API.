const apiKey = "d03b964a7a981bccb8f4e7746ba9c275";
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

const weatherResult = document.getElementById("weather-result");
const errorMessage = document.getElementById("error-message");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (city !== "") {
    getWeather(city);
  }
});

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=pt_br`
    );

    if (!response.ok) {
      throw new Error("Cidade não encontrada");
    }

    const data = await response.json();

    document.getElementById("city-name").textContent =
      `${data.name}, ${data.sys.country}`;

    document.getElementById("weather-icon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("weather-icon").alt =
      data.weather[0].description;

    document.getElementById("temperature").textContent =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("condition").textContent =
      data.weather[0].description;

    document.getElementById("feels-like").textContent =
      `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("humidity").textContent =
      `${data.main.humidity}%`;

    document.getElementById("wind-speed").textContent =
      `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

    document.getElementById("pressure").textContent =
      `${data.main.pressure} hPa`;

    document.getElementById("visibility").textContent =
      `${(data.visibility / 1000).toFixed(1)} km`;

    document.getElementById("uv-index").textContent =
      "Indisponível";

    if (document.getElementById("local-time")) {
      document.getElementById("local-time").textContent =
        "Hora local indisponível";
    }

    weatherResult.classList.remove("hidden");
    errorMessage.classList.add("hidden");

  } catch (error) {
    weatherResult.classList.add("hidden");
    errorMessage.classList.remove("hidden");
  }
}
