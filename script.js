const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const text = taskInput.value.trim();
    const date = dateInput.value;

    if (text === "" || date === "") return;

    const parts = date.split("-");
    const formattedDate = `${parts[2]}.${parts[1]}.${parts[0]}`;

    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    const dateDiv = document.createElement("div");
    dateDiv.classList.add("task-date");
    dateDiv.textContent = formattedDate;

    const descDiv = document.createElement("div");
    descDiv.classList.add("task-desc");
    descDiv.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function() {
        taskDiv.remove();
    });

    taskDiv.appendChild(dateDiv);
    taskDiv.appendChild(descDiv);
    taskDiv.appendChild(deleteBtn);

    taskList.appendChild(taskDiv);

    taskInput.value = "";
    dateInput.value = "";
});