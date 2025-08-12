let timerDuration = 25 * 60; 
let timeLeft = timerDuration;
let timer = null;

const display = document.getElementById('timer-display');

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  display.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
  if (timer === null) {
    timer = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
      } else {
        clearInterval(timer);
        timer = null;
        alert("Time's up!");
      }
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  timeLeft = 25 * 60;
  updateDisplay();
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}
function updateShortBreakDisplay() {
    timerDuration = 5 * 60;
    timeLeft = timerDuration;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    display.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateLongBreakDisplay() {
    timerDuration = 15 * 60;
    timeLeft = timerDuration;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    display.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

updateDisplay();
