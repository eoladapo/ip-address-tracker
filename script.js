const API_KEY = 'at_n9BZrxOAl2iyvGA1HYfK28HqaT1vH';

const input = document.getElementById('ip-input');
const ipElement = document.getElementById('ip');
const locationElement = document.getElementById('location');
const timezoneElement = document.getElementById('timezone');
const ispElement = document.getElementById('isp');
const button = document.getElementById('search-btn');

let map = L.map('map').setView([0, 0], 2);
let maker;

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);

// function to fetch api
async function fetchIp(ip = '8.8.8.8') {
  try {
    const response = await fetch(`https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}&ipAddress=${ip}`);
    const data = await response.json();
    console.log(data);

    // update the ui with the data from the geoipfy api
    updateUi(data);
    updateMap(data.location.lat, data.location.lng);
  } catch (error) {
    console.error(error);
  }
}

function updateUi(data) {
  ipElement.textContent = data.ip;
  locationElement.textContent = `${data.location.city}, ${data.location.country}`;
  timezoneElement.textContent = `UTC ${data.location.timezone}`;
  ispElement.textContent = data.isp;
}

function updateMap(lat, lng) {
  map.setView([lat, lng], 13);

  if (maker) {
    maker.remove();
  }

  maker = L.marker([lat, lng]).addTo(map);
}

button.addEventListener('click', function () {
  fetchIp(input.value);
});

fetchIp();
