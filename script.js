let minute = 0;
let second = 0;
let millisecond = 0;
let timer = null;
let laps = [];
let lastLapTotalMilliseconds = 0;

const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsContainer = document.getElementById("laps");

function start() {
    if (timer !== null) return;

    startBtn.disabled = true;
    lapBtn.disabled = false;
    stopBtn.disabled = false;

    timer = setInterval(function () {
        millisecond++;
        if (millisecond == 100) {
            millisecond = 0;
            second++;
        }
        if (second == 60) {
            second = 0;
            minute++;
        }
        display();
    }, 10);
}

function formatTime(m, s, ms) {
    return (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s) + "." + (ms < 10 ? "0" + ms : ms);
}

function lap() {
    if (timer === null) return;

    const currentTotalMilliseconds = (minute * 60 * 100) + (second * 100) + millisecond;
    const splitMilliseconds = currentTotalMilliseconds - lastLapTotalMilliseconds;

    const splitM = Math.floor(splitMilliseconds / 6000);
    const splitS = Math.floor((splitMilliseconds % 6000) / 100);
    const splitMs = splitMilliseconds % 100;

    const totalTime = formatTime(minute, second, millisecond);
    const splitTime = formatTime(splitM, splitS, splitMs);

    if (laps.length === 0) {
        lapsContainer.innerHTML = `<div class="lap-header"><span>Lap</span><span>Split</span><span>Total</span></div>`;
    }

    laps.push({ split: splitTime, total: totalTime });
    lastLapTotalMilliseconds = currentTotalMilliseconds;

    const lapDiv = document.createElement("div");
    lapDiv.className = "lap-item";
    lapDiv.innerHTML = `<span>${laps.length}</span> <span>${splitTime}</span> <span>${totalTime}</span>`;
    lapsContainer.insertBefore(lapDiv, lapsContainer.children[1]);
}

function stop() {
    clearInterval(timer);
    timer = null;
    startBtn.disabled = false;
    lapBtn.disabled = true;
    stopBtn.disabled = true;
}

function reset() {
    clearInterval(timer);
    timer = null;
    minute = 0;
    second = 0;
    millisecond = 0;
    lastLapTotalMilliseconds = 0;
    laps = [];
    lapsContainer.innerHTML = "";
    display();
    startBtn.disabled = false;
    lapBtn.disabled = true;
    stopBtn.disabled = true;
}

function display() {
    document.getElementById("time").innerText = formatTime(minute, second, millisecond);
}

stopBtn.disabled = true;
lapBtn.disabled = true;
