const goalsContainer = document.querySelector('.goals-container');
const goalNameInput = document.querySelector('.goal-name');
const goalCurrentInput = document.querySelector('.goal-current');
const goalTargetInput = document.querySelector('.goal-target');
const addGoalBtn = document.querySelector('.add-goal-btn');

let goals = JSON.parse(localStorage.getItem('goals')) || [
  { name: 'Complete Portfolio', current: 6, target: 10 },
  { name: 'Learn JavaScript', current: 3, target: 4 }
];

function saveGoals() {
  localStorage.setItem('goals', JSON.stringify(goals));
}

function renderGoals() {
  goalsContainer.innerHTML = '';

  goals.forEach(goal => {
    const percent = Math.round((goal.current / goal.target) * 100);

    const goalItem = document.createElement('div');
    goalItem.className = 'goal-item';

    goalItem.innerHTML = `
      <div class="goal-top">
        <span>${goal.name}</span>
        <span class="goal-percent">${percent}%</span>
      </div>
      <div class="goal-bar-bg">
        <div class="goal-bar-fill" style="width:${percent}%"></div>
      </div>
    `;

    goalsContainer.appendChild(goalItem);
  });
}

addGoalBtn.addEventListener('click', () => {
  const name = goalNameInput.value.trim();
  const current = Number(goalCurrentInput.value);
  const target = Number(goalTargetInput.value);

  if (!name || current <= 0 || target <= 0 || current > target) return;

  goals.push({ name, current, target });
  saveGoals();
  renderGoals();

  goalNameInput.value = '';
  goalCurrentInput.value = '';
  goalTargetInput.value = '';
});

renderGoals();
