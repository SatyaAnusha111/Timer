let isRunning = false;
let hours = 0, minutes = 0, seconds = 0;
let interval;

const timeDisplay = document.getElementById("time-display");
const startStopButton = document.getElementById("start-stop");
const resetButton = document.getElementById("reset");

function formatTime() {
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function pad(unit) {
    return unit < 10 ? `0${unit}` : unit;
}

function startStopwatch() {
    interval = setInterval(function () {
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
            if (minutes === 60) {
                minutes = 0;
                hours++;
            }
        }
        timeDisplay.textContent = formatTime();
    }, 1000);
}

function stopStopwatch() {
    clearInterval(interval);
}

startStopButton.addEventListener('click', function () {
    if (isRunning) {
        stopStopwatch();
        startStopButton.textContent = 'Start';
    } else {
        startStopwatch();
        startStopButton.textContent = 'Stop';
    }
    isRunning = !isRunning;
});

resetButton.addEventListener('click', function () {
    stopStopwatch();
    isRunning = false;
    hours = 0;
    minutes = 0;
    seconds = 0;
    timeDisplay.textContent = formatTime();
    startStopButton.textContent = 'Start';
});