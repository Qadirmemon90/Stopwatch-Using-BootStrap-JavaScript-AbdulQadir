var [hours, minutes, seconds] = [0, 0, 0];
var timer = null;
var isRunning = false;

var timeDisplay = document.getElementById("time");
var savedTimes = document.getElementById("savedTimes");
var deleteAllBtn = document.getElementById("deleteAllBtn");

function ShowTime() {
  var h = String(hours).padStart(2, "0");
  var m = String(minutes).padStart(2, "0");
  var s = String(seconds).padStart(2, "0");
  timeDisplay.textContent = `${h}:${m}:${s}`;
}

function stopwatch() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
  }
  ShowTime();
}

document.getElementById("startBtn").addEventListener("click", () => {
  if (!isRunning) {
    timer = setInterval(stopwatch, 1000);
    isRunning = true;
  }
});

document.getElementById("stopBtn").addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  [hours, minutes, seconds] = [0, 0, 0];
  ShowTime();
});

document.getElementById("saveBtn").addEventListener("click", () => {
  if (!isRunning) {
    var li = document.createElement("li");
    li.textContent = `Saved Time: ${timeDisplay.textContent}`;
    savedTimes.appendChild(li);
  }
});

deleteAllBtn.addEventListener("click", () => {
  savedTimes.innerHTML = ""; // Clears all saved times
});
