const map = L.map("map").setView([0, 0], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

let marker;

const API_KEY = "at_UW8BYJOGlByZkyqrqzjHLTDY2je9R";

async function fetchIPData(query = "") {
    const url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}&ipAddress=${query}&domain=${query}`;

    const res = await fetch(url);
    const data = await res.json();

    updateUI(data);
}

function updateUI(data) {
    document.getElementById("ip").textContent = data.ip;
    document.getElementById("location").textContent =
        `${data.location.city}, ${data.location.country}`;
    document.getElementById("timezone").textContent =
        "UTC " + data.location.timezone;
    document.getElementById("isp").textContent = data.isp;

    const { lat, lng } = data.location;

    map.setView([lat, lng], 13);

    if (marker) {
        marker.setLatLng([lat, lng]);
    } else {
        marker = L.marker([lat, lng]).addTo(map);
    }
}

document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const value = document.getElementById("ip-input").value;
    fetchIPData(value);
});

fetchIPData();


