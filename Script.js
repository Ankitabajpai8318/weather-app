async function getWeather() {
  let city = document.getElementById('city').value;
  let apiKey = "d859c01be5c03ea0fc1cbe07ef65f025";

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  let res = await fetch(url);
  let data = await res.json();

  document.getElementById('result').innerHTML = `
    <h3>${data.name}</h3>
    <p>Temperature: ${data.main.temp}°C</p>
    <p>Weather: ${data.weather[0].description}</p>
  `;
}
