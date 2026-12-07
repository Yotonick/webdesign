/* Лабораторная работа № 8. DOM — список задач (To-Do List) */

// Находим нужные элементы страницы
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const filterButtons = document.querySelectorAll(".filter-btn");

// Массив задач. Каждая задача — объект { text: "...", completed: false }
let tasks = [];

// Текущий фильтр: "all", "completed" или "uncompleted"
let currentFilter = "all";


/* ---------- Сохранение в localStorage ---------- */

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);
    }
}


/* ---------- Создание элемента списка ---------- */

function createTaskElement(task, index) {
    const li = document.createElement("li");
    if (task.completed) {
        li.classList.add("completed");
    }

    // Текст задачи: клик отмечает задачу выполненной / невыполненной
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;
    span.title = "Нажмите, чтобы отметить выполненной";
    span.addEventListener("click", function () {
        toggleTask(index);
    });

    // Кнопка удаления
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Удалить";
    deleteBtn.addEventListener("click", function () {
        deleteTask(index);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    return li;
}


/* ---------- Отрисовка списка ---------- */

function renderTasks() {
    // Очищаем список и строим его заново по массиву tasks
    taskList.innerHTML = "";

    let shown = 0;
    tasks.forEach(function (task, index) {
        if (currentFilter === "completed" && !task.completed) return;
        if (currentFilter === "uncompleted" && task.completed) return;

        taskList.appendChild(createTaskElement(task, index));
        shown++;
    });

    // Если показывать нечего — выводим подсказку
    if (shown === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = tasks.length === 0 ? "Задач пока нет" : "Нет задач в этом разделе";
        taskList.appendChild(empty);
    }

    // Счётчик задач
    const done = tasks.filter(function (t) { return t.completed; }).length;
    counter.textContent = "Всего: " + tasks.length + ", выполнено: " + done;
}


/* ---------- Действия с задачами ---------- */

function addTask() {
    const text = taskInput.value.trim();

    // Проверка: пустую задачу не добавляем
    if (text === "") {
        taskInput.classList.add("error");
        alert("Введите текст задачи!");
        taskInput.focus();
        return;
    }

    tasks.push({ text: text, completed: false });
    taskInput.value = "";
    taskInput.classList.remove("error");
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}


/* ---------- Фильтр ---------- */

function setFilter(filter, button) {
    currentFilter = filter;
    filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
    });
    button.classList.add("active");
    renderTasks();
}


/* ---------- Обработчики событий ---------- */

addTaskBtn.addEventListener("click", addTask);

// Добавление по клавише Enter
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Убираем красную подсветку, когда пользователь начал печатать
taskInput.addEventListener("input", function () {
    taskInput.classList.remove("error");
});

document.getElementById("filterAll").addEventListener("click", function () {
    setFilter("all", this);
});
document.getElementById("filterCompleted").addEventListener("click", function () {
    setFilter("completed", this);
});
document.getElementById("filterUncompleted").addEventListener("click", function () {
    setFilter("uncompleted", this);
});


// При открытии страницы загружаем сохранённые задачи
loadTasks();
renderTasks();
