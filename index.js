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


const getCurrentHour = () =>{
    

}  

setInterval(()=>{
    const date = new Date();
    const fullHour = date.toLocaleTimeString('ro-RO', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12:true
    }).toUpperCase();
    document.querySelector('.time').textContent = fullHour
})