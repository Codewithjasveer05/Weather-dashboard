const inputbox =document.querySelector('.input-box');
const searchBtn= document.getElementById('searchBtn');
const  weather_img=document.querySelector('.weather-img');
const temperature =document.querySelector('.temperature');
const description =document.querySelector('.description');
const humidity =document.getElementById('humidity');
const wind_speed =document.getElementById('wind_speed');
const location_not_found=document.querySelector('.location-not-found');
const weather_body=document.querySelector('.weather-body');

//3.checkweather called function
 async function checkWeather(city){
    const api_key = "6a7a57c5ac15e58eb8cea32f47b56edc";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
      const weather_data = await fetch(`${url}`).then(response => response.json());
       console.log(weather_data);

           //5.if else statement type
           if(weather_data.cod === `404`){
            location_not_found.style.display="flex";
            weather_body.style.display="none";
                        console.log("error");
              return;
          }
  
          location_not_found.style.display="none";
          weather_body.style.display="flex";
  

       //2.degree celcius function
       temperature.innerHTML=`${Math.round(weather_data.main.temp - 273.15)}°C`;
        description.innerHTML=`${weather_data.weather[0].description}`;
        humidity.innerHTML=`${weather_data.main.humidity}%`;
        wind_speed.innerHTML=`${weather_data.wind.speed}km/H`;


    
        //4.for image with  using main function
          switch(weather_data.weather[0].main){
            case 'Clouds':
                weather_img.src="cloud.png";
            break;
            case 'Clear':
                weather_img.src="clear.png";
                break;
            case 'Rain':
                weather_img.src="rain.png";
                break;
            case 'Snow':
                weather_img.src="snow.png";
                break;
        
            }
       
    
    
    }

//1.search button ko click karke img check karna 
searchBtn.addEventListener('click', ()=>{
    checkWeather(inputbox.value);
});