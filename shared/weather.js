const weatherContainer = document.getElementById("weather");
if (weatherContainer) (async () => {
   try {
      let latitude, longitude;
      try {
         const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
         });
         let { latitude, longitude } = position.coords;
         if (latitude) latitude = latitude.toFixed(4);
         if (longitude) longitude = longitude.toFixed(4);
      } catch { }
      const weather = await fetch(`https://api.weather.gov/points/${latitude || '42.7298'},${longitude || '-73.6789'}`, {
         headers: {
            "User-Agent": "(nageefrpi.eastus.cloudapp.azure.com, nageef@rpi.edu)"
         }
      })
         .then(response => response.json());
      const forecast = await fetch(weather.properties.forecast, {
         headers: {
            "User-Agent": "(nageefrpi.eastus.cloudapp.azure.com, nageef@rpi.edu)"
         }
      })
         .then(response => response.json());
      const periods = forecast.properties.periods;
      const currentPeriod = periods[0];
      weatherContainer.innerHTML = `
         <h2>Weather in ${weather.properties.relativeLocation.properties.city}, ${weather.properties.relativeLocation.properties.state}</h2>
         <p>${currentPeriod.name.slice(0, 1).toUpperCase() + currentPeriod.name.slice(1).toLowerCase()} it is ${currentPeriod.shortForecast} at ${currentPeriod.temperature}°${currentPeriod.temperatureUnit}.</p>
         <button id="expand-weather">Expand weather</button>
         <div id="additional-weather">${periods.slice(1, 4).map(period => `<p>${period.name}: ${period.temperature}°${period.temperatureUnit} - ${period.shortForecast}</p>`).join('')}</div>
      `;
      const additionalWeatherContainer = document.getElementById("additional-weather");
      document.getElementById("expand-weather").addEventListener("click", () => {
         additionalWeatherContainer.classList.toggle("active");
      });
   } catch (error) {
      weatherContainer.innerHTML = "<p>Error loading weather data. Please try again later.</p>";
      console.error("Error fetching weather data:", error);
   }
})();