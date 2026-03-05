let input = document.querySelector("#input");
let btn = document.querySelector("#search");

btn.addEventListener("click", () => {
  let city = input.value;
  if (city.trim() === "") {
    alert("Please enter a city name");
    return;
  }
  
  console.log("Searching for:", city);
  fetchWeather(city);
  input.value = "";
});

async function fetchWeather(location) {
  const url = `https://api.weatherapi.com/v1/current.json?key=c7236d36debb4636a18170654262201&q=${location}&aqi=no`;
  
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('City not found');
    }
    
    const jsonData = await response.json();
    console.log("Weather data:", jsonData);
    
    // Call updateDOM with the fetched data
    updateDOM(jsonData);
    
  } catch (error) {
    console.error("Error fetching weather:", error);
    alert("Error fetching weather data. Please try again.");
  }
}

function updateDOM(data) {
  // 1. filter required data
  const temp = data.current.temp_c;
  const location = data.location.name;
  const country = data.location.country;
  const timeData = data.location.localtime; // "2026-01-23 12:24"
  const [date, time] = timeData.split(" ");
  const iconUrl = data.current.condition.icon;
  const condition = data.current.condition.text;

  console.log("Updating DOM with:", { temp, location, country, date, time, iconUrl, condition });

  // 2. update the DOM
  const temperatureEl = document.querySelector(".temperature");
  const locationEl = document.querySelector(".location h1");
  const countryEl = document.querySelector(".country");
  const timeEl = document.querySelector(".time");
  const dateEl = document.querySelector(".date");
  const iconImg = document.querySelector(".icon img");
  const conditionEl = document.querySelector(".condition");

  // Update temperature
  temperatureEl.textContent = temp;
  
  // Update location
  locationEl.textContent = location;
  
  // Update country
  countryEl.textContent = country;
  
  // Update time
  timeEl.textContent = time;
  
  // Update date (format: YYYY-MM-DD)
  dateEl.textContent = date;
  
  // Update day (calculate from date)
  const dayName = getDayName(date);
  document.querySelector(".day").textContent = dayName;
  
  // Update weather icon
  iconImg.src = iconUrl;
  
  // Update weather condition text
  conditionEl.textContent = condition;
}

function getDayName(dateString) {
  const date = new Date(dateString);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[date.getDay()];
}
