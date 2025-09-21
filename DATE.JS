// const d1= new Date();
// const d2= new Date("2025-06-21T11:00:00");

// const d=d2-d1;

// const days= Math.floor( d/(1000 *60*60*24));
// const hour=Math.floor( d/(1000*60*60)%24);
// const min=Math.floor( d/(1000*60)%60);
// const second=Math.floor( d/(1000)%60);

// const message=(`FAREWELL ${days} days ${hour} hours ${min} minutes  ${second} seconds to go .`);
// document.getElementById("countdown").innerText = message;
function updateCountdown() {
    const now = new Date();
    const farewellDate = new Date("2025-09-28T11:00:00");//Sun, 28 Sept, 2025
    const diff = farewellDate - now;

    if (diff <= 0) {
        document.getElementById("countdown").innerText = "🎉 DURGA PUJA HAS ARRIVED! 🎉";
        clearInterval(timer); // stop the timer
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const message = `DURGA PUJA \n ${days}  days ${hours} hours ${minutes} minutes ${seconds} seconds to go.`;
    document.getElementById("countdown").innerText = message;
}

// update immediately, then every second
updateCountdown();
const timer = setInterval(updateCountdown, 1000);
