const API_KEY = "95d668433cda1c4abbc5efa92eaac31c";

const WEATHER_API =
`https://api.openweathermap.org/data/2.5/weather?appid=${API_KEY}&units=metric&q=`;

const FORECAST_API =
`https://api.openweathermap.org/data/2.5/forecast?appid=${API_KEY}&units=metric&q=`;

const userLocation = document.getElementById("userLocation");
const converter = document.getElementById("converter");

const weatherIcon = document.querySelector(".weatherIcon");
const temperature = document.querySelector(".temperature");
const feelsLike = document.querySelector(".feelsLike");
const description = document.querySelector(".description");
const date = document.querySelector(".date");
const city = document.querySelector(".city");

const HValue = document.getElementById("HValue");
const WValue = document.getElementById("WValue");
const SRValue = document.getElementById("SRValue");
const SSValue = document.getElementById("SSValue");
const CValue = document.getElementById("CValue");
const UVValue = document.getElementById("UVValue");
const PValue = document.getElementById("PValue");

const Forecast = document.querySelector(".Forecast");

function findUserLocation() {

    if (userLocation.value.trim() === "") {
        alert("Please enter a city.");
        return;
    }

    fetch(WEATHER_API + userLocation.value)

        .then(response => response.json())

        .then(data => {

            if (Number(data.cod) !== 200) {
                alert(data.message);
                return;
            }

            city.innerHTML = `${data.name}, ${data.sys.country}`;

            weatherIcon.innerHTML =
            `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">`;

            temperature.innerHTML =
            TemperatureConverter(data.main.temp);

            feelsLike.innerHTML =
            "Feels Like " +
            TemperatureConverter(data.main.feels_like);

            description.innerHTML =
            data.weather[0].description;

            date.innerHTML =
            new Date().toLocaleString();

            HValue.innerHTML =
            data.main.humidity + "%";

            WValue.innerHTML =
            data.wind.speed + " m/s";

            PValue.innerHTML =
            data.main.pressure + " hPa";

            CValue.innerHTML =
            data.clouds.all + "%";

            UVValue.innerHTML =
            "N/A";

            SRValue.innerHTML =
            formatTime(data.sys.sunrise);

            SSValue.innerHTML =
            formatTime(data.sys.sunset);

            loadForecast(userLocation.value);

        })

        .catch(error => {
            console.log(error);
            alert("Unable to fetch weather.");
        });

}
//================ FORECAST =================//

function loadForecast(cityName) {

    Forecast.innerHTML = "";

    fetch(FORECAST_API + cityName)

        .then(response => response.json())

        .then(data => {

            const dailyForecast = {};

            data.list.forEach(item => {

                const day = item.dt_txt.split(" ")[0];

                if (!dailyForecast[day] && item.dt_txt.includes("12:00:00")) {
                    dailyForecast[day] = item;
                }

            });

            Object.values(dailyForecast).forEach(weather => {

                const div = document.createElement("div");

                div.innerHTML = `
                    <h3>${new Date(weather.dt_txt).toLocaleDateString("en-US", {
                        weekday: "long"
                    })}</h3>

                    <img src="https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png">

                    <p class="forecast-desc">
                        ${weather.weather[0].description}
                    </p>

                    <h2>${TemperatureConverter(weather.main.temp)}</h2>
                `;

                Forecast.appendChild(div);

            });

        })

        .catch(error => console.log(error));

}

//================ TEMPERATURE =================//

function TemperatureConverter(temp) {

    temp = Math.round(temp);

    if (converter.value === "°F") {

        return `${Math.round((temp * 9 / 5) + 32)}<span>°F</span>`;

    }

    return `${temp}<span>°C</span>`;

}

//================ TIME =================//

function formatTime(unix) {

    return new Date(unix * 1000).toLocaleTimeString([], {

        hour: "2-digit",
        minute: "2-digit"

    });

}

//================ EVENTS =================//

converter.addEventListener("change", () => {

    if (city.innerHTML !== "") {

        findUserLocation();

    }

});

userLocation.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        findUserLocation();

    }

});