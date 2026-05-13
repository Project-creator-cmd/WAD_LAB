import React, { useState } from "react";
import { getCurrentWeather } from "../services/weatherService";

import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend
);

export default function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);

    const fetchWeather = async () => {
        const data = await getCurrentWeather(city);
        setWeather(data);
    };

    // 🌡️ Dummy historical data (for assignment purpose)
    const chartData = {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
            {
                label: "Temperature (°C)",
                data: [28, 30, 29, 32, 31, 33, 34],
                borderColor: "blue",
                tension: 0.4
            }
        ]
    };

    return (
        <div>
            <h2>Weather App 🌦️</h2>

            <input
                type="text"
                placeholder="Enter city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button onClick={fetchWeather}>Get Weather</button>

            {weather && (
                <div>
                    <h3>{weather.name}</h3>
                    <p>Temperature: {weather.main.temp} °C</p>
                    <p>Weather: {weather.weather[0].description}</p>
                </div>
            )}

            <hr />

            <h3>Weekly Temperature Graph 📊</h3>

            <div style={{ width: "500px", margin: "auto" }}>
                <Line data={chartData} />
            </div>
        </div>
    );
}