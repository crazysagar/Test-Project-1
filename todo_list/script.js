const  input = document.getElementById('inputTask');
const addBtn = document.getElementById('listAddBtn');
const taskList = document.getElementById('taskList');


addBtn.addEventListener('click', function() {
    let task = input.value.trim();
    // if user had added empty todos
    if(task === "") {
        alert("Please write a task");
    } else {
        let li = document.createElement("li");
        li.classList.add("task");
        li.innerText = task;

        let deleteBtn = document.createElement("button")
            deleteBtn.innerText = ("Remove");
            deleteBtn.classList.add('delete-btn');
            
            deleteBtn.addEventListener('click', function() {
                li.remove();
            });
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
            input.value = "";
    }
 });