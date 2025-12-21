const themeToggle = document.getElementById('themeToggle');
const greeting = document.getElementById('greeting');
const body = document.body;

function updateGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) greeting.textContent = "Good Morning 🌅";
    else if (hour >= 12 && hour < 18) greeting.textContent = "Good Afternoon ☀️";
    else if (hour >= 18 && hour < 22) greeting.textContent = "Good Evening 🌆";
    else greeting.textContent = "Good Night 🌙";
}

function toggleTheme() {
    body.classList.toggle('light-mode');
    
    const isLight = body.classList.contains('light-mode');
    
    themeToggle.textContent = isLight ? "🌙" : "🌞";
    
    localStorage.setItem('theme-pref', isLight ? 'light' : 'dark');
}

const savedTheme = localStorage.getItem('theme-pref');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.textContent = "🌙";
}

themeToggle.addEventListener('click', toggleTheme);

updateGreeting();
