var hours = document.querySelector(".hr");
var minutes = document.querySelector(".min");
var seconds = document.querySelector(".sec");

setInterval(() => {
    var now = new Date();
    var hrs = Math.floor(now.getHours()/2);
    var min = now.getMinutes();
    var sec = now.getSeconds();

    hours.innerText = hrs;
    minutes.innerText = min;
    seconds.innerText = sec;
}, 1000);