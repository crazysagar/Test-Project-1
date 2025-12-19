const goalName = document.getElementById('goalName');
const goalCurrent = document.getElementById('goalCurrent');
const goalTarget = document.getElementById('goalTarget');
const goalPercent = document.getElementById('goal-percent');
const goalBarFill = document.getElementById('goal-bar-fill');
const addGoalBtn = document.getElementById('addGoalBtn');

let currentValue = 6;

goalCurrent.value = currentValue;
goalTarget.value = 10;

addGoalBtn.addEventListener('click', function () {
    currentValue++;
    if(currentValue > 10) {
     currentValue = 1 ;  
    }
    goalCurrent.value = currentValue;
    const percent = currentValue * 10;
    goalPercent.textContent = percent + "%";
    goalBarFill.style.width = percent + "%";

    if(goalName.value.trim() !== "") {
        document.getElementById('goal-title').textContent = goalName.value;
    };
    
    });
