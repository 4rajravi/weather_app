// Run when Enter key pressed
function handleKeyPress(event) {
    if (event.key === "Enter") {
        getWeather();
    }
}

// Convert weather code → text
function getWeatherText(code) {

    if (code === 0) return "Clear sky ☀️";
    if (code <= 3) return "Partly cloudy ⛅";
    if (code <= 48) return "Cloudy ☁️";
    if (code <= 67) return "Rain 🌧️";
    if (code <= 77) return "Snow ❄️";
    if (code <= 99) return "Thunderstorm ⛈️";

    return "Unknown";
}

// Convert weather code → icon image (USE YOUR OWN IMAGES HERE)
function getWeatherIcon(code) {

    if (code === 0) return "images/icons/sunny.png";
    if (code <= 3) return "images/icons/partialcloudy.png";
    if (code <= 48) return "images/icons/cloudy.png";
    if (code <= 67) return "images/icons/rain.png";
    if (code <= 77) return "images/icons/snow.png";
    if (code <= 99) return "images/icons/storm.png";

    return "images/icons/default.png";
}

// Change background safely
function changeBackground(weathercode) {

    let image = "";

    if (weathercode === 0)
        image = "images/sunny.jpeg";

    else if (weathercode <= 3)
        image = "images/partialcloudy.jpeg";

    else if (weathercode <= 48)
        image = "images/cloudy.jpeg";

    else if (weathercode <= 67)
        image = "images/rain.jpeg";

    else if (weathercode <= 77)
        image = "images/snow.jpeg";

    else
        image = "images/storm.jpeg";

    // professional safe approach
    document.body.style.backgroundImage = `url("${image}")`;
}


// Main function
async function getWeather() {

    try {

        document.getElementById("error").innerText = "";
        document.getElementById("loading").innerText = "Loading...";
        document.getElementById("weatherBox").style.display = "none";

        const city = document.getElementById("cityInput").value;

        if (!city) {
            throw new Error("Please enter a city");
        }

        // Save city locally
        localStorage.setItem("lastCity", city);

        // Get coordinates
        const geoUrl =
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found");
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;
        const cityName = geoData.results[0].name;

        await fetchWeather(latitude, longitude, cityName);

    }
    catch (error) {

        document.getElementById("loading").innerText = "";
        document.getElementById("error").innerText = error.message;

    }
}


// Fetch weather
async function fetchWeather(latitude, longitude, cityName) {

    const weatherUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const response = await fetch(weatherUrl);
    const data = await response.json();

    const temperature = data.current_weather.temperature;
    const windspeed = data.current_weather.windspeed;
    const weathercode = data.current_weather.weathercode;

    // change background
    changeBackground(weathercode);

    // set icon dynamically
    document.getElementById("weatherIcon").src =
        getWeatherIcon(weathercode);

    // display data
    document.getElementById("cityName").innerText =
        "City: " + cityName;

    document.getElementById("temperature").innerText =
        "Temperature: " + temperature + "°C";

    document.getElementById("windspeed").innerText =
        "Wind Speed: " + windspeed + " km/h";

    document.getElementById("condition").innerText =
        getWeatherText(weathercode);

    // show time
    const now = new Date();

    document.getElementById("time").innerText =
        "Time: " + now.toLocaleString();

    document.getElementById("loading").innerText = "";

    document.getElementById("weatherBox").style.display = "block";
}


// Get user's real location
function getUserLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(async function(position) {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            await fetchWeather(lat, lon, "Your Location");

        });

    }
    else {

        alert("Geolocation not supported");

    }
}


// Auto-load last searched city when app opens
window.onload = function () {

    const lastCity = localStorage.getItem("lastCity");

    if (lastCity) {

        document.getElementById("cityInput").value = lastCity;

        getWeather();
    }
};