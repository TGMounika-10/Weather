const container = document.querySelector(".container");
const search = document.querySelector(".search");
const wBox = document.querySelector(".weather-box");
const wDetails = document.querySelector(".weather-details");

search.addEventListener('click', ()=> {
    const APIKey = "a86f179fafe16f0889c1d76b17ee1ed1";
    const city = document.querySelector(".search-box input").value;

    if(city=='') return;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKey}`)
    .then(response => response.json()).then(json =>{
        const image = document.querySelector('.wimg');
        const temp = document.querySelector('.temp');
        const des = document.querySelector('.des');
        const humidity = document.querySelector('.humidity-detail');
        const wind = document.querySelector('.wind-detail');


         if (json.cod == "404") {
                image.src = "img/notfound.png";
                temp.innerHTML = `<span>NA°C</span>`;
                des.innerHTML = "City not found";
                humidity.innerHTML = " NA %";
                wind.innerHTML = "NA km/hr";
                return;
            }
       
            switch(json.weather[0].main){
            case 'Clear':
                image.src = 'img/clear.png';
                break;
            case 'Rain':
                image.src = 'img/rain.png';
                break;
            case 'Snow':
                image.src = 'img/snow.png';
                break;
            case 'Clouds':
                image.src = 'img/cloud.png';
                break;
            case 'Mist':
                image.src = 'img/mist.png';
                break;
            case 'Haze':
                image.src = 'img/mist.png';
                break;
            default :
                image.src = 'img/notfound.png';
                
            
        }
        
        

       
        temp.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`
         des.innerHTML = `${json.weather[0].description}`
          humidity.innerHTML = `${json.main.humidity}%`
           wind.innerHTML = `${parseInt(json.wind.speed)}km/hr`
    })
})