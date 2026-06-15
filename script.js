console.log("Script Loaded");
document.addEventListener("DOMContentLoaded", () =>{
    const container = document.querySelector('.container');
    const searchButton = document.querySelector('#search-button');
    const searchInput = document.querySelector('.search-bar input');
    const weatherBox = document.querySelector('.weatherbox');    
    const weatherdetails = document.querySelector('.weather-info');
    const weatherImage = document.querySelector('.weatherbox img');

    searchButton.addEventListener('click', () => {
        console.log("Button Clicked")
        const apikey = "c09fbcc6b34643719e371443261006";
        const location = searchInput.value.trim();

        if(location === '') return;

        weatherImage.src ='';

        console.log("Location:", location);
        fetch(`https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${location}`)
              .then(response => response.json())
              .then(data => handleWeatherData(data))
              .catch(error =>{
                console.error('error fetching weather data:',error);
              })
              .finally(() => console.log('done'));
});

    function handleWeatherData(data) {
        if(data.error){
            console.log(data.error.message);
            return;
        }else{
            updateWeatherUi(data);
        }
    }

    function updateWeatherUi(data){

        const temperature = document.querySelector('.weatherbox .temperature')
        const description = document.querySelector('.weatherbox .description')
        const Humidity = document.querySelector('.weather-info .Humidity span')
        const wind = document.querySelector('.weather-info .wind span')

        weatherImage.src = "https:" + data.current.condition.icon;

        temperature.innerHTML = `${data.current.temp_c}°C`;
        description.innerHTML = data.current.condition.text;
        Humidity.innerHTML = `${data.current.humidity}%`;
        wind.innerHTML = `${data.current.wind_kph} km/h`;

        weatherBox.style.display = '';
        weatherdetails.style.display = '';

        weatherBox.classList.add('fadeIn');
        weatherdetails.classList.add('fadeIn');

        container.style.height = '570px';
    }
});