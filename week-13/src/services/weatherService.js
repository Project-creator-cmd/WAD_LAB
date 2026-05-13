import axios from "axios";

const API_KEY = "2e330e6a6707948713a5aa5665bc2b10";

export const getCurrentWeather = async (city) => {
    const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    return response.data;
};