const apiKey = "bc81010e7cc0c6f6709d41e69c9c4a13";



function getWeather() {
  const city = document.getElementById("cityInput").value;

  // Current Weather
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("currentWeather").innerHTML = `
        <h2>${data.name}</h2>
        <p>${data.weather[0].description}</p>
        <p>Temp: ${data.main.temp}°C</p>
        <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
      `;
    });

  // 5-Day Forecast
  fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      let forecastHTML = "";
      // Show one forecast per day (every 8th item = 24h)
      for (let i = 0; i < data.list.length; i += 8) {
        let day = data.list[i];
        forecastHTML += `
          <div class="forecast-day">
            <h3>${new Date(day.dt_txt).toLocaleDateString()}</h3>
            <p>${day.weather[0].description}</p>
            <p>Temp: ${day.main.temp}°C</p>
            <img src="http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">
          </div>
        `;
      }
      document.getElementById("forecast").innerHTML = forecastHTML;
    });
}
