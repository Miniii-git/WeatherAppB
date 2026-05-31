const API_KEY = "bd5777ed53492aae91bc5b36a984852b";
const BASE_URL = `https://api.openweathermap.org/data/2.5/`;

import { showModal } from "./modal.js";

async function getWeatherInfo(type, input) {
  let url = null;

  switch (type) {
    case "weather":
      if (typeof input === "string") {
        url = `${BASE_URL}weather?q=${input}&appid=${API_KEY}&units=metric`;
      } else {
        const { latitude, longitude } = input;
        url = `${BASE_URL}weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
      }
      break;

    case "forecast":
      if (typeof input === "string") {
        url = `${BASE_URL}forecast?q=${input}&appid=${API_KEY}&units=metric`;
      } else {
        const { latitude, longitude } = input;
        url = `${BASE_URL}forecast?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;
      }
      break;

    default:
      url = `${BASE_URL}weather?q=Napoli&appid=${API_KEY}&units=metric`;

      break;
  }
  try {
    const res = await fetch(url);
    //console.log("res", res);
    if (!res.ok) {
      console.error(`HTTP error! statussssssss: ${res.status}`);
      showModal("city not found");
      return;
    }
    const data = await res.json();

    if (+res.status == 200) return data;
    else {
      showModal("city not found");
    }
  } catch (error) {
    showModal("No Internet Connection");
  }
}

export default getWeatherInfo;
