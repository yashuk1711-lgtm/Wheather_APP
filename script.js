async function fetchWeather() {

  let city =
    document.getElementById("search").value;

  const weatherData =
    document.getElementById("weather-data");

  if(city === "")
  {
    weatherData.style.display = "block";

    weatherData.innerHTML =
      "<h2>Please enter a city.</h2>";

    return;
  }

  const apiKey = "05cd71c8c3c9f8b41a2f2b8af4105d42";

  const url =
  `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  const response =
    await fetch(url);

  const data =
    await response.json();

  weatherData.style.display = "block";

  weatherData.innerHTML = `
    <h2>${data.name}</h2>

    <p>
      Temperature:
      ${Math.round(data.main.temp - 273.15)}°C
    </p>

    <p>
      ${data.weather[0].description}
    </p>
  `;
}
