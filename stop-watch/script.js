let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

document.getElementById("startBtn").addEventListener("click", startStopwatch);
document.getElementById("pauseBtn").addEventListener("click", pauseStopwatch);
document.getElementById("resetBtn").addEventListener("click", resetStopwatch);
document.getElementById("lapBtn").addEventListener("click", lapTime);

function formatTime(ms) {
    let milliseconds = ms % 1000;
    let totalSeconds = Math.floor(ms / 1000);
    let seconds = totalSeconds % 60;
    let minutes = Math.floor(totalSeconds / 60) % 60;
    let hours = Math.floor(totalSeconds / 3600);

    return (
        `${hours.toString().padStart(2, '0')}:` +
        `${minutes.toString().padStart(2, '0')}:` +
        `${seconds.toString().padStart(2, '0')}.` +
        `${milliseconds.toString().padStart(3, '0')}`
    );
}

function updateDisplay() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    display.textContent = formatTime(elapsedTime);
}

function startStopwatch() {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        running = true;
    }
}

function pauseStopwatch() {
    clearInterval(timerInterval);
    running = false;
}

function resetStopwatch() {
    clearInterval(timerInterval);
    running = false;
    startTime = 0;
    elapsedTime = 0;
    display.textContent = "00:00:00.000";
    laps.innerHTML = "";
}

function lapTime() {
    if (running) {
        let lapItem = document.createElement("li");
        lapItem.textContent = display.textContent;
        laps.appendChild(lapItem);
    }
}
// Initial display setup
display.textContent = "00:00:00.000";