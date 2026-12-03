const taskForm = document.querySelector("#task-form");
const newtaskLabel = document.querySelector("#task-label");
const newTaskText = document.querySelector("#task-text");
const taskList = document.querySelector("#task-list");


function createTask(taskLabel, taskText) {
    const taskItem = document.createElement("li");
    taskItem.className = "task-item";

    const label = document.createElement("h2");
    label.textContent = taskLabel;
    const text = document.createElement("p");
    text.textContent = taskText;

    const actions = document.createElement("div");
    actions.className = "button-task-div"

    const redirectButton = document.createElement("button");
    redirectButton.dataset.action = "edit";
    redirectButton.textContent = "Редактировать";
    redirectButton.className = "edit-button";

    const deleteButton = document.createElement("button");
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Удалить";
    deleteButton.className = "delete-button";

    actions.append(redirectButton, deleteButton);
    taskItem.append(label, text, actions);
    return taskItem;
}


function editTask(taskItem, button) {
    const label = taskItem.querySelector("h2");
    const text = taskItem.querySelector("p");

    const labelInput = document.createElement("input");
    labelInput.type = "text";
    labelInput.value = label.textContent;

    const textInput = document.createElement("textarea");
    textInput.value = text.textContent;

    label.replaceWith(labelInput);
    text.replaceWith(textInput);
    
    button.dataset.action = "save";
    button.textContent = "Сохранить";
    button.className = "save-button";
}


function saveTask(taskItem, button) {
    const labelInput = taskItem.querySelector("input");
    const textInput = taskItem.querySelector("textarea");

    const newLabel = labelInput.value.trim();
    const newText = textInput.value.trim();

    if (!newLabel || !newText) {
        alert("Поля не должны быть пустыми!")
        return;
    }

    const label = document.createElement("h2");
    label.textContent = newLabel;
    const text = document.createElement("p");
    text.textContent = newText;

    labelInput.replaceWith(label);
    textInput.replaceWith(text);

    button.dataset.action = "edit";
    button.textContent = "Редактировать";
    button.className = "edit-button";
}


taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskLabel = newtaskLabel.value.trim();
    const taskText = newTaskText.value.trim();

    if (!taskLabel || !taskText) {
        alert("Неправильный ввод!");
        return;
    }
    newTask = createTask(taskLabel, taskText);
    taskList.append(newTask);
    newtaskLabel.value = "";
    newTaskText.value = "";
    updateEmptyMessage();
})


function updateEmptyMessage() {
    const hasTasks = document.querySelector(".task-item");
    if (!hasTasks) {
        const message = document.createElement("li");
        message.className = "empty-message";
        message.textContent = "Пока задач нет";
        taskList.append(message);
    }
    else {
        const message = taskList.querySelector(".empty-message");
        if (message) {
            message.remove();
        }
    }
}


taskList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || !taskList.contains(button)) {
        return;
    }
    
    const task = button.closest(".task-item");
    if (!task || !task.contains(button)) {
        return;
    }

    if (button.dataset.action == "delete") {
        task.remove();
    }
    else if (button.dataset.action == "edit") {
        editTask(task, button);
    }
    else if (button.dataset.action == "save") {
        saveTask(task, button);
    }
    updateEmptyMessage();
})