const hourEl = document.getElementById('hour');
const minuteEl = document.getElementById('minutes');
const secondEl = document.getElementById('seconds');

const dayOfWeekEl = document.getElementById('dayOfWeek');
const monthEl = document.getElementById('month');
const dayEl = document.getElementById('day');
const yearEl = document.getElementById('year');

const days = [
  "Sunday", "Monday", "Tuesday",
  "Wednesday", "Thursday", "Friday", "Saturday"
];

const months = [
  "January", "February", "March",
  "April", "May", "June",
  "July", "August", "September",
  "October", "November", "December"
];

function setTime() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  hours = hours % 12 || 12;

  hourEl.innerText = hours;
  minuteEl.innerText = String(minutes).padStart(2, '0');
  secondEl.innerText = String(seconds).padStart(2, '0');

  dayOfWeekEl.innerText = days[now.getDay()];
  monthEl.innerText = months[now.getMonth()];
  dayEl.innerText = now.getDate();
  yearEl.innerText = now.getFullYear();
}

setInterval(setTime, 1000);
setTime();
