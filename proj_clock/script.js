const timeH1 = document.getElementById("timeH1");

getTime();

setInterval(getTime, 1000);

function getTime()
{
    const date = new Date();
    const rawHours = date.getHours();

    const prefix = rawHours < 12 ? "AM" : "PM";

    let hours12 = rawHours % 12;
    if (hours12 === 0) {
        hours12 = 12; 
    }
    
    const hours = String(hours12).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    timeH1.textContent = `${hours}:${minutes}:${seconds} ${prefix}`;
}