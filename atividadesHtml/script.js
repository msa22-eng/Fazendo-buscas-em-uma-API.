
const apiKey = "d03b964a7a981bccb8f4e7746ba9c275";
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");

const weatherResult = document.getElementById("weather-result");
const errorMessage = document.getElementById("error-message");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  }
});

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=pt`
    );

    if (!response.ok) {
      throw new Error("Cidade não encontrada");
    }

    const data = await response.json();

    document.getElementById("city-name").textContent = `${data.location.name}, ${data.location.country}`;
    document.getElementById("local-time").textContent = `Hora local: ${data.location.localtime}`;

    document.getElementById("weather-icon").src = `https:${data.current.condition.icon}`;
    document.getElementById("temperature").textContent = `${data.current.temp_c}°C`;
    document.getElementById("condition").textContent = data.current.condition.text;

    document.getElementById("feels-like").textContent = `${data.current.feelslike_c}°C`;
    document.getElementById("humidity").textContent = `${data.current.humidity}%`;
    document.getElementById("wind-speed").textContent = `${data.current.wind_kph} km/h`;
    document.getElementById("pressure").textContent = `${data.current.pressure_mb} hPa`;
    document.getElementById("visibility").textContent = `${data.current.vis_km} km`;
    document.getElementById("uv-index").textContent = data.current.uv;

    weatherResult.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  } catch (error) {
    weatherResult.classList.add("hidden");
    errorMessage.classList.remove("hidden");
  }
}
