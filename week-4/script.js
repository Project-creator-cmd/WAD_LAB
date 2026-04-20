const API_KEY = "2e330e6a6707948713a5aa5665bc2b10";

// Fetch 5-day forecast (async/await)
const getForecast = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );
  return response.json();
};

// Process forecast into daily averages
const processForecast = (forecast) => {
  const dailyTemps = {};
  forecast.list.forEach(item => {
    const date = item.dt_txt.split(" ")[0]; // extract date only
    if (!dailyTemps[date]) dailyTemps[date] = [];
    dailyTemps[date].push(item.main.temp);
  });

  const labels = Object.keys(dailyTemps).map((d, i) => `Day ${i}`);
  const temps = Object.values(dailyTemps).map(arr =>
    arr.reduce((a, b) => a + b, 0) / arr.length
  );

  return { labels, temps };
};

// Display current weather info
const displayWeather = (data) => {
  const infoDiv = document.getElementById("weatherInfo");
  infoDiv.innerHTML = `
    <h2>${data.city.name} Weather</h2>
    <p>Current Temperature: ${data.list[0].main.temp} °C</p>
    <p>Condition: ${data.list[0].weather[0].description}</p>
  `;
};

// Draw chart
const drawChart = (labels, temps) => {
  const ctx = document.getElementById("weatherChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Temperature (°C)",
        data: temps,
        borderColor: "blue",
        fill: false
      }]
    }
  });
};

// Event listener
document.getElementById("fetchBtn").addEventListener("click", async () => {
  const city = document.getElementById("cityInput").value;
  if (!city) return;

  try {
    const forecast = await getForecast(city);
    displayWeather(forecast);

    const { labels, temps } = processForecast(forecast);
    drawChart(labels, temps);
  } catch (err) {
    console.error("Error:", err);
  }
});
