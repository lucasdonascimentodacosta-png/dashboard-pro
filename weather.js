const API_KEY = "SUA_API_AQUI";
const CIDADE = "Vitoria,BR";

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CIDADE}&appid=${API_KEY}&units=metric&lang=pt_br`)
  .then(r => r.json())
  .then(d => {
    document.getElementById("clima").innerText =
      `${d.main.temp}°C`;
  })
  .catch(() => {
    document.getElementById("clima").innerText = "Clima indisponível";
  });
