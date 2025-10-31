const cityinput = document.querySelector(".city-input");
const searchBtn = document.querySelector(".search-btn");

const weatherinfosection = document.querySelector('.weather-info')
const notfoundsection = document.querySelector('.not-found')
const searchcitysection = document.querySelector('.search-city') 

const countryTxt = document.querySelector('.country-txt')
const tempTxt = document.querySelector('.temp-txt')
const conditionTxt = document.querySelector('.condition-txt')
const humidityValueTxt = document.querySelector('.Himudity-value-txt')
const windValueTxt = document.querySelector('.Wind-value-txt')
const weatherSummaryimg = document.querySelector('.weather-summary-img')
const currentDataTxt = document.querySelector('.current-date-txt')

const forecastItemsContainer = document.querySelector('.forecast-item-container')

const apikey = '4d52c8a77479868cf071b547b33091ca';

searchBtn.addEventListener("click", () => {
    if (cityinput.value.trim() != '') {
        updateWeatherInfo(cityinput.value);
        cityinput.value = '';
        cityinput.blur();
    }
});

cityinput.addEventListener('keydown', (event) => {
    if (event.key == 'Enter' &&
        cityinput.value.trim() != ''
    ) {
        updateWeatherInfo(cityinput.value);
        cityinput.value = '';
        cityinput.blur();
    }
});

async function getFetchData(endPoint, city) {
   const Apiurl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apikey}&units=metric`;

   const response = await fetch(Apiurl);

   return response.json();
}

function getWeaatherIcon(id){
    if (id <= 232) return 'thunderstorm.svg';
    if (id <= 321) return 'drizzle.svg';
    if (id <= 531) return 'rain.svg';
    if (id <= 622) return 'snow.svg';
    if (id <= 781) return 'atmosphere.svg'; // fixed filename
    if (id <= 800) return 'clear.svg';
    else return 'clouds.svg';
}

function getcurrentDate(){
    const currentDate = new Date();
    const option = {
        weekday: 'short',
        day: '2-digit',
        month: 'short',
    };
    return currentDate.toLocaleDateString('en-GB', option);
}

async function updateWeatherInfo(city) {
   const weatherData = await getFetchData('weather', city);

   if (weatherData.cod != 200){
    showDisplaySection(notfoundsection)
    return
   }

   const {
    name: country,
    main: {temp, humidity},
    weather:[{ id, main }],
    wind: { speed }

   } = weatherData

   countryTxt.textContent = country
   tempTxt.textContent = Math.round(temp) + '°C'
   conditionTxt.textContent = main
   humidityValueTxt.textContent = humidity + '%'
   windValueTxt.textContent = speed + 'M/s'


   currentDataTxt.textContent = getcurrentDate()
   console.log(getcurrentDate());
   
   weatherSummaryimg.src = `assets/weather/${getWeaatherIcon(id)}`

   await updateForecastsinfo(city)
   showDisplaySection(weatherinfosection)

   
}

async function updateForecastsinfo(city){
    const forecastsDate = await getFetchData('forecast', city)
    const timeTaken = '12:00:00'
    const todayDate = new Date().toISOString().split('T')[0]

    forecastItemsContainer.innerHTML = ''
    
    forecastsDate.list.forEach(forecastWeather => {
        if(forecastWeather.dt_txt.includes(timeTaken) &&
           !forecastWeather.dt_txt.includes(todayDate)){
            updateForcastItem(forecastWeather)
        }
    })
    
}

function updateForcastItem(weatherData){
     console.log(weatherData);
     const{
        dt_txt: date,
        weather:[{ id }],
        main: { temp },
     } = weatherData

     const dateTaken = new Date (date)
     const dateoptions = { day: '2-digit', month: 'short' } 
     const dateResult = dateTaken.toLocaleDateString('en-US', dateoptions)    

     const forecastItem = `
       <div class="forecast-item">
            <h5 class="forecast-item-date regular-txt">${dateResult} </h5>
            <img src="assets/weather/${getWeaatherIcon(id)}" class="forecast-item-img">
            <h5 class="forecast-item-temp">${Math.round(temp)} °C</h5>
        </div>
     `
     forecastItemsContainer.insertAdjacentHTML('beforeend', forecastItem)
}

function showDisplaySection(section){
   [weatherinfosection, searchcitysection, notfoundsection]
   .forEach(section => section.style.display = 'none');
   section.style.display = 'flex'; 
}
