# Weather App 

A simple and interactive **Weather App** built using **HTML, CSS, and JavaScript**.  
The app allows users to search for a city or use their current location to get real-time weather information.

Weather data is fetched using the **Open-Meteo API**, and the background dynamically changes depending on the weather conditions.

---

## Features

- 🌍 Search weather by **city name**
- 📍 Get weather using **your current location**
- 🌡️ Display **temperature**
- 💨 Display **wind speed**
- ☁️ Show **weather condition**
- 🕒 Display **current time**
- 🎨 Dynamic **background images based on weather**
- 🖼️ Weather **icons based on conditions**
- 💾 **Remembers last searched city** using Local Storage
- ⌨️ Press **Enter key to search**

---

## Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (Vanilla JS)**
- **Open-Meteo API**
- **Geolocation API**
- **LocalStorage**

---

## How It Works

1. User enters a **city name**.
2. The app uses the **Open-Meteo Geocoding API** to get the city's coordinates.
3. Using the coordinates, the app fetches **current weather data**.
4. The UI updates with:
   - Temperature
   - Wind speed
   - Weather condition
   - Weather icon
5. The **background image changes** based on the weather.

Users can also click **"Use My Location"** to fetch weather data using their device's GPS.

---
