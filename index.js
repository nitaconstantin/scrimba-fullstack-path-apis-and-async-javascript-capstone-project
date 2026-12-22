/**
 * Challenge part 2: Display the image's author
 * 
 * With the data you've already fetched, display the name of the 
 * image author on the page. They show up as the "user" in the data
 * returned from the API.
 * 
 * Don't worry about positioning the author in the lower-left yet.
 */

async function getBackgroundImage(){
    const response = await fetch(`https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=nature`)
    const data = await response.json();
    const backgroundImage = data.urls.full
    console.log(data);
    document.querySelector('body').style.backgroundImage = `url("${backgroundImage}")`
    document.getElementById('author').textContent = `By: ${data.user.name}`
}   

window.addEventListener('load', getBackgroundImage);