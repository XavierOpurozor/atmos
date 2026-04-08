// Atmos - NXH-branded Futuristic Weather App
const API_KEY = '0e5af7bed24ca51efff3840401c5dbd0'; // <-- Insert your OpenWeatherMap API key

const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherDisplay = document.getElementById('weatherDisplay');
const cityName = document.getElementById('cityName');
const weatherIcon = document.getElementById('weatherIcon');
const description = document.getElementById('description');
const temp = document.getElementById('temp');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const forecastDiv = document.getElementById('forecast');

async function fetchWeather(city){
try{
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
  if(!res.ok) throw new Error('City not found');
  const data = await res.json();

  cityName.textContent = `${data.name}, ${data.sys.country}`;
  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherIcon.alt = data.weather[0].description;
  description.textContent = data.weather[0].description.toUpperCase();

  animateNumber(temp,data.main.temp,"Temperature");
  animateNumber(feelsLike,data.main.feels_like,"Feels Like");
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  wind.textContent = `Wind: ${data.wind.speed} m/s`;

  weatherDisplay.classList.remove('hidden');

  const weatherMain = data.weather[0].main.toLowerCase();
  document.body.className = '';
  if(weatherMain.includes('cloud')) document.body.classList.add('cloudy');
  else if(weatherMain.includes('rain')||weatherMain.includes('drizzle')) document.body.classList.add('rainy');
  else if(weatherMain.includes('clear')) document.body.classList.add('sunny');
  else document.body.classList.add('night');

  fetchForecast(city);

}catch(err){
  alert(err.message);
  weatherDisplay.classList.add('hidden');
  document.body.className='';
}
}

function animateNumber(element,value,label){
  let count=0;
  element.textContent = `${label}: 0`;
  const step = value/50;
  const interval = setInterval(()=>{
    count+=step;
    if(count>=value) count=value;
    element.textContent = `${label}: ${Math.round(count)}`;
    if(count===value) clearInterval(interval);
  },15);
}

async function fetchForecast(city){
  try{
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);
    if(!res.ok) return;
    const data = await res.json();
    forecastDiv.innerHTML='';
    for(let i=0;i<5;i++){
      const f=data.list[i*8]; // every 24h
      const card=document.createElement('div');
      card.className='forecast-card';
      card.innerHTML=`<p>${new Date(f.dt_txt).toLocaleDateString()}</p>
        <img src="https://openweathermap.org/img/wn/${f.weather[0].icon}@2x.png" alt="${f.weather[0].description}">
        <p>${Math.round(f.main.temp)}°C</p>`;
      forecastDiv.appendChild(card);
    }
  }catch(err){console.log(err);}
}

searchBtn.addEventListener('click',()=>{ const city=cityInput.value.trim(); if(city) fetchWeather(city); });
cityInput.addEventListener('keypress',(e)=>{ if(e.key==='Enter'){ const city=cityInput.value.trim(); if(city) fetchWeather(city); } });
