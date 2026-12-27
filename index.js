fetch("https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=nature")
    .then(res => res.json())
    .then(data => {
        console.log(data.urls.regular)
        document.body.style.backgroundImage = `url(${data.urls.regular})`
		document.getElementById("author").textContent = `By: ${data.user.name}`
    })
    .catch(err => {
        document.body.style.backgroundImage = `url('https://images.unsplash.com/photo-1462400362591-9ca55235346a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxNDI0NzB8MHwxfHJhbmRvbXx8fHx8fHx8fDE3OTc5NjYyNTh8&ixlib=rb-4.1.0&q=80&w=1080)`
    })


fetch('https://api.coingecko.com/api/v3/coins/dogecoin')
    .then(res => res.json())
    .then(data => {
        console.log(data);
        document.getElementById('crypto-img').innerHTML = `<img src="${data.image.small}"/>`
        document.getElementById('crypto-name').textContent = data.name

        document.getElementById('current-price'). innerHTML = `🎯 $${data.market_data.current_price.usd}`
        document.getElementById('high-24').innerHTML = `👆 $${data.market_data.high_24h.usd}`
        document.getElementById('low-24').innerHTML = `👇 $${data.market_data.low_24h.usd}`
    })
    .catch(err => console.log(err))

let isLoadingHour = true
if(isLoadingHour){
        document.querySelector('.time').textContent = "Loading"
    }
const getCurrentHour = () =>{
    const date = new Date();
    const fullHour = date.toLocaleTimeString('ro-RO', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12:true
    }).toUpperCase();
   
    isLoading = false;
    document.querySelector('.time').textContent = fullHour
    }
    

 

setInterval(getCurrentHour, 1000)

/**
 * Challenge: Get the user's current weather for their area and 
 * log it to the console
 * 
 * BaseURL: https://apis.scrimba.com/openweathermap/data/2.5/weather
 * Queries to include: 
 *     - lat (latitude)
 *     - lon (longitude)
 *     - units (imperial or metric)
 */
let long;
let lat; 
let isLoadingWeather = true;

if(isLoadingWeather){
    document.getElementById('weather-data').style.display = 'none;'
}
navigator.geolocation.getCurrentPosition(position => {
    
    lat =position.coords.latitude
    long = position.coords.longitude

     
    fetch(`https://apis.scrimba.com/openweathermap/data/2.5/weather?lat=${lat}&lon=${long}&units=imperial`)
       
        .then(res =>{
            if(!res.ok){
                throw Error('Something went wrong');
            }
            isLoadingWeather = false;
            return res.json()
        })
        .then(data =>{
            isLoadingWeather = false;
            document.getElementById('weather-loading').style.display = 'none';
            const icon = data.weather[0].icon;
            console.log(icon);
            const iconUrl = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
            const celsiusDegree = Math.round((data.main.temp -32) / 1.8); 
            document.getElementById('weather-icon').innerHTML = `
                <img src="${iconUrl}"/>
               
            `
            document.getElementById('weather-location').textContent = data.name 
            document.getElementById('weather-temperature').innerHTML = `${celsiusDegree}&deg;C`
        })
        .catch(err => console.error(err))
        .finally(()=> {
            isLoadingWeather = false;
        })
})