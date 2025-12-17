const workBtn = document.getElementById('workBtn');
const shortBreakBtn = document.getElementById('s-breakBtn');
const longBreakBtn = document.getElementById('l-breakBtn');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

const minutesEl = document.getElementById('pomodoro-min');
const secondsEl = document.getElementById('pomodoro-sec');

const modeBtns = document.querySelectorAll('#timer-container .modes button');

let totalSeconds = 25 * 60;
let timer = null;
let countdown = false;
let currentMode = 'work';

function updateTime() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    minutesEl.innerText = String(minutes).padStart(2, '0');
    secondsEl.innerText = String(seconds).padStart(2, '0');
}

function startTimer() {
    if (countdown) return;

    countdown = true;

    timer = setInterval(function () {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateTime();
        } else {
            clearInterval(timer);
            countdown = false;
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    countdown = false;
}

function resetTimer() {
    clearInterval(timer);
    countdown = false;

    if (currentMode === 'work') {
        totalSeconds = 25 * 60;
    } else if (currentMode === 'short') {
        totalSeconds = 5 * 60;
    } else if (currentMode === 'long') {
        totalSeconds = 15 * 60;
    }

    updateTime();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        modeBtns.forEach(function (b) {
            b.classList.remove('active');
        });

        btn.classList.add('active');

        clearInterval(timer);
        countdown = false;

        if (btn.id === 'workBtn') {
            currentMode = 'work';
            totalSeconds = 25 * 60;
        } else if (btn.id === 'shortBreakBtn') {
            currentMode = 'short';
            totalSeconds = 5 * 60;
        } else if (btn.id === 'longBreakBtn') {
            currentMode = 'long';
            totalSeconds = 15 * 60;
        }

        updateTime();
    });
});

updateTime();
