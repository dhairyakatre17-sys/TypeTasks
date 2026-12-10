import { addTask, advanceTask, deleteTask, filterByStatus } from "./model.js";
const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const taskList = document.getElementById("task-list");
const totalElement = document.getElementById("task-total");
const formMessage = document.getElementById("form-message");
const filterButtons = document.querySelectorAll(".filter-button");
const countElements = document.querySelectorAll("[data-count]");
let tasks = [];
let activeFilter = "all";
const statusLabels = {
    todo: "To do",
    "in-progress": "In progress",
    done: "Done",
};
function isTaskStatus(value) {
    return value === "todo" || value === "in-progress" || value === "done";
}
function makeActionButton(label, className, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.addEventListener("click", onClick);
    return button;
}
function makeTaskRow(task) {
    const item = document.createElement("li");
    item.className = `task-item status-${task.status}`;
    const marker = document.createElement("span");
    marker.className = "task-marker";
    marker.setAttribute("aria-hidden", "true");
    const content = document.createElement("div");
    content.className = "task-content";
    const title = document.createElement("span");
    title.className = task.status === "done" ? "task-title is-done" : "task-title";
    title.textContent = task.title;
    const badge = document.createElement("span");
    badge.className = "status-badge";
    badge.textContent = statusLabels[task.status];
    content.append(title, badge);
    const actions = document.createElement("div");
    actions.className = "task-actions";
    if (task.status !== "done") {
        actions.append(makeActionButton(task.status === "todo" ? "Start" : "Finish", "complete-button", () => {
            tasks = advanceTask(tasks, task.id);
            render();
        }));
    }
    actions.append(makeActionButton("Delete", "delete-button", () => {
        tasks = deleteTask(tasks, task.id);
        render();
    }));
    item.append(marker, content, actions);
    return item;
}
function renderCounts() {
    totalElement.textContent = String(tasks.length);
    for (const countElement of countElements) {
        const filter = countElement.dataset.count;
        const count = filter === "all"
            ? tasks.length
            : isTaskStatus(filter)
                ? filterByStatus(tasks, filter).length
                : 0;
        countElement.textContent = String(count);
    }
}
function render() {
    renderCounts();
    taskList.replaceChildren();
    const visibleTasks = activeFilter === "all"
        ? tasks
        : filterByStatus(tasks, activeFilter);
    if (visibleTasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "empty-state";
        const emptyTitle = document.createElement("strong");
        const emptyCopy = document.createElement("span");
        if (tasks.length === 0) {
            emptyTitle.textContent = "A fresh page.";
            emptyCopy.textContent = "Add one small thing to get started.";
        }
        else {
            emptyTitle.textContent = "Nothing in this lane.";
            emptyCopy.textContent = "Try another filter, or enjoy the quiet.";
        }
        emptyItem.append(emptyTitle, emptyCopy);
        taskList.append(emptyItem);
    }
    else {
        for (const task of visibleTasks)
            taskList.append(makeTaskRow(task));
    }
    for (const button of filterButtons) {
        const isActive = button.dataset.filter === activeFilter;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    }
}
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title.length === 0) {
        formMessage.textContent = "Add a few words so you know what to do.";
        titleInput.focus();
        return;
    }
    tasks = addTask(tasks, title);
    titleInput.value = "";
    formMessage.textContent = "Added to your list.";
    render();
    titleInput.focus();
});
for (const button of filterButtons) {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        if (filter === "all")
            activeFilter = "all";
        else if (isTaskStatus(filter))
            activeFilter = filter;
        render();
    });
}
render();
