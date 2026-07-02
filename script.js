// ===== Elements =====
const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");
const priority = document.getElementById("priority");
const category = document.getElementById("category");
const dueDate = document.getElementById("dueDate");
const dueTime = document.getElementById("dueTime");
const addTaskBtn = document.getElementById("addTask");
const tasksContainer = document.getElementById("tasksContainer");
const searchTask = document.getElementById("searchTask");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const overdueTasks = document.getElementById("overdueTasks");
const completionRate = document.getElementById("completionRate");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

// ===== Local Storage =====
let tasks = JSON.parse(localStorage.getItem("internTasks")) || [];

// ===== Save =====
function saveTasks() {
    localStorage.setItem("internTasks", JSON.stringify(tasks));
}

// ===== Dashboard =====
function updateDashboard() {

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;
    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;

    const overdue = tasks.filter(task =>
        !task.completed &&
        task.date &&
        new Date(task.date) < new Date()
    ).length;

    overdueTasks.textContent = overdue;

    let percent = tasks.length === 0 ? 0 :
        Math.round((completed / tasks.length) * 100);

    completionRate.textContent = percent + "%";

    progressFill.style.width = percent + "%";

    progressText.textContent = percent + "% Completed";
}
// ===== Add Task =====

addTaskBtn.addEventListener("click", () => {

    if (taskTitle.value.trim() === "") {
        alert("Please enter a task title.");
        return;
    }

    const task = {

        id: Date.now(),

        title: taskTitle.value,

        description: taskDescription.value,

        priority: priority.value,

        category: category.value,

        date: dueDate.value,

        time: dueTime.value,

        completed: false,

        pinned: false,

        favorite: false

    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    clearForm();

});

// ===== Clear Form =====

function clearForm(){

taskTitle.value="";

taskDescription.value="";

priority.selectedIndex=0;

category.selectedIndex=0;

dueDate.value="";

dueTime.value="";

}

// ===== Display Tasks =====

function displayTasks(){

tasksContainer.innerHTML="";

tasks.forEach(task=>{

const card=document.createElement("div");

card.className="card";

card.innerHTML=`

<h3>${task.title}</h3>

<p>${task.description}</p>

<p><strong>Priority:</strong> ${task.priority}</p>

<p><strong>Category:</strong> ${task.category}</p>

<p><strong>Due:</strong> ${task.date} ${task.time}</p>

<p>

Status:

${task.completed ?

"<span style='color:green;'>Completed</span>"

:

"<span style='color:red;'>Pending</span>"

}

</p>

<div class="task-buttons">

<button onclick="completeTask(${task.id})">

✔

</button>

<button onclick="editTask(${task.id})">

✏

</button>

<button onclick="deleteTask(${task.id})">

🗑

</button>

</div>

`;

tasksContainer.appendChild(card);

});

updateDashboard();

}

// ===== Delete =====

function deleteTask(id){

tasks=tasks.filter(task=>task.id!==id);

saveTasks();

displayTasks();

}

// ===== Complete =====

function completeTask(id){

tasks=tasks.map(task=>{

if(task.id===id){

task.completed=!task.completed;

}

return task;

});

saveTasks();

displayTasks();

}

// ===== Edit =====

function editTask(id){

const task=tasks.find(t=>t.id===id);

const newTitle=prompt("Edit Task",task.title);

if(newTitle){

task.title=newTitle;

saveTasks();

displayTasks();

}

}

// ===== Load =====

displayTasks();
// ===== Search Tasks =====

searchTask.addEventListener("keyup", () => {

const keyword = searchTask.value.toLowerCase();

document.querySelectorAll("#tasksContainer .card").forEach(card => {

const text = card.innerText.toLowerCase();

card.style.display = text.includes(keyword) ? "block" : "none";

});

});

// ===== Filters =====

document.querySelectorAll(".filter-btn").forEach(button => {

button.addEventListener("click", () => {

const filter = button.dataset.filter;

document.querySelectorAll("#tasksContainer .card").forEach(card => {

const text = card.innerText.toLowerCase();

if(filter==="all"){

card.style.display="block";

}

else if(filter==="completed"){

card.style.display=text.includes("completed")?"block":"none";

}

else if(filter==="pending"){

card.style.display=text.includes("pending")?"block":"none";

}

else if(filter==="high"){

card.style.display=text.includes("high")?"block":"none";

}

});

});

});

// ===== Dark Mode =====

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀";

}else{

themeBtn.innerHTML="🌙";

}

});

// ===== Congratulations =====

function checkCompletion(){

if(tasks.length>0 && tasks.every(task=>task.completed)){

setTimeout(()=>{

alert("🎉 Congratulations! All internship tasks are completed.");

},300);

}

}

const oldUpdateDashboard = updateDashboard;

updateDashboard = function(){

oldUpdateDashboard();

checkCompletion();

}