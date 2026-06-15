const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const filters = document.querySelectorAll(".filter");

const searchInput = document.getElementById("searchInput");

const darkModeBtn = document.getElementById("darkModeBtn");

const taskCounter =

document.getElementById("taskCounter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks(){

localStorage.setItem(

"tasks",

JSON.stringify(tasks)

);

}

function renderTasks(){

taskList.innerHTML = "";

taskCounter.textContent =

tasks.length + " tasks";

let filteredTasks = tasks.filter(task => {

if(currentFilter === "active"){

return !task.completed;

}

if(currentFilter === "completed"){

return task.completed;

}

return true;

});

filteredTasks = filteredTasks.filter(task =>

task.text.toLowerCase()

.includes(

searchInput.value.toLowerCase()

)

);

filteredTasks.forEach(task => {

const li = document.createElement("li");

li.dataset.id = task.id;

if(task.completed){

li.classList.add("completed");

}

li.innerHTML = `

<div>

<span>${task.text}</span>

<br>

<small>${task.date}</small>

</div>

<div class="actions">

<button class="completeBtn">✓</button>

<button class="editBtn">Edit</button>

<button class="deleteBtn">Delete</button>

</div>

`;

taskList.appendChild(li);

});

}

function addTask(){

let text = taskInput.value.trim();

if(text === "") return;

const newTask = {

id: Date.now(),

text: text,

completed: false,

date: new Date().toLocaleString()

};

tasks.push(newTask);

saveTasks();

renderTasks();

taskInput.value = "";

}

addBtn.addEventListener(

"click",

addTask

);

taskInput.addEventListener(

"keypress",

function(e){

if(e.key === "Enter"){

addTask();

}

}

);

taskList.addEventListener(

"click",

function(e){

const li = e.target.closest("li");

if(!li) return;

const id = Number(li.dataset.id);

const task = tasks.find(

t => t.id === id

);

if(e.target.classList.contains(

"completeBtn"

)){

task.completed = !task.completed;

}

if(e.target.classList.contains(

"editBtn"

)){

const updated = prompt(

"Edit Task",

task.text

);

if(updated !== null){

task.text = updated;

}

}

if(e.target.classList.contains(

"deleteBtn"

)){

tasks = tasks.filter(

t => t.id !== id

);

}

saveTasks();

renderTasks();

}

);
filters.forEach(button => {

button.addEventListener(

"click",

function(){

currentFilter = this.dataset.filter;

filters.forEach(btn => {

btn.classList.remove("active");

});

this.classList.add("active");

renderTasks();

}

);

});

darkModeBtn.addEventListener(

"click",

function(){

document.body.classList.toggle(

"dark"

);

}

);

searchInput.addEventListener(

"input",

renderTasks

);

renderTasks();
