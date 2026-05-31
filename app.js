import getWeatherInfo from "./utils/httpReq.js";
import { showModal } from "./utils/modal.js";
import { getWeekDay } from "./utils/customDate.js";

const searchInput = document.getElementById("search").querySelector("input");
const searchButton = document.getElementById("search").querySelector("button");
const weatherContainer = document.getElementById("weather");
const locationIcon = document.getElementById("location");
const forcastContainer = document.getElementById("forcast");

document.addEventListener("DOMContentLoaded", initHandler);
searchButton.addEventListener("click", searchHandler);
locationIcon.addEventListener("click", locationHandler);

async function initHandler() {
  const weatherInfo = await getWeatherInfo("weather", "Napoli");
  renderCurrentWeather(weatherInfo);
  const forcastInfo = await getWeatherInfo("forecast", "Napoli");
  renderForcastWeather(forcastInfo);
}

function renderCurrentWeather(data) {
  if (!data) return;
  console.log("Current Weather Data", data);
  const showingWeather = `
    <h1> ${data.name}, ${data.sys.country}</h1>
    <div id="main">
        <img alt="weather icon" src="https://api.openweathermap.org/img/w/${
          data.weather[0].icon
        }.png"/>
        <span>${data.weather[0].main}</span>
        <p>${Math.round(data.main.temp)} °C</p>
   
    </div>

     <div id="info">
        <p>Humidity: <span>${data.main.humidity} %</span></p>
        <p>Wind Speed: <span>${data.wind.speed} m/s</span></p>
   
    </div>`;
  weatherContainer.innerHTML = showingWeather;
}

function renderForcastWeather(data) {
  if (!data) return;
  forcastContainer.innerHTML = "";
  console.log("Forcast Weather Data", data);
  const reg = /12:00:00$/;
  const dataAt12noon = data.list.filter((infoForEach3H) =>
    reg.test(infoForEach3H.dt_txt)
  );
  console.log(dataAt12noon);
  dataAt12noon.forEach((i) => {
    const showingForcast = `
    <div>
        <img alt="weather icon" src="https://api.openweathermap.org/img/w/${
          i.weather[0].icon
        }.png"/>
         <h3>${getWeekDay(i)}</h3>
        <p>${Math.round(i.main.temp)} °C</p>
        <span>${i.weather[0].main}</span>
    </div>
`;
    forcastContainer.innerHTML += showingForcast;
  });
}

async function searchHandler() {
  const city = searchInput.value;
  if (!city) {
    showModal("please enter a ciy name");
    return;
  }
  weatherContainer.innerHTML = `<span id="loader"></span>`;
  forcastContainer.innerHTML = "";

  const weatherInfo = await getWeatherInfo("weather", city); //chon tabe getWeatherInfoByName tul mikeshe ta ejra beshe pas searchHandler ro ham bayad async benevisim zira on tori belafasele mire kha bad va chizi vase log gereftan vujud nadare.
  renderCurrentWeather(weatherInfo);
  const forcastInfo = await getWeatherInfo("forecast", city);
  renderForcastWeather(forcastInfo);
  searchInput.value = "";
}

const positionCallback = async (position) => {
  console.log("position.coords", position.coords);
  const weatherInfo = await getWeatherInfo("weather", position.coords);
  renderCurrentWeather(weatherInfo);
  const forcastInfo = await getWeatherInfo("forecast", position.coords);
  renderForcastWeather(forcastInfo);
};

const errorCallback = (error) => {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      showModal("User denied geolocation prompt");
      break;
    case error.POSITION_UNAVAILABLE:
      showModal("Location unavailable");
      break;
    case error.TIMEOUT:
      showModal("Geolocation request timed out");
      break;
    default:
      showModal("Unknown error acquiring position");
      console.log(error.message);
  }
};

function locationHandler() {
  searchInput.value = "";
  if (!navigator.onLine) {
    showModal("No Internet Connection");
    return;
  }
  if (!navigator.geolocation) {
    showModal("your browser does not support geolocation");
  } else {
    weatherContainer.innerHTML = `<span id="loader"></span>`;
    forcastContainer.innerHTML = "";
    navigator.geolocation.getCurrentPosition(positionCallback, errorCallback);
  }
}
