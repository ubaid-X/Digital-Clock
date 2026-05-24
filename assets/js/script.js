let currentTime = () => {
    let curTime = new Date().toLocaleTimeString();
    document.getElementById('time').innerText = curTime;
}

currentTime();

setInterval(currentTime, 1000);