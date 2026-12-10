import { addTask, advanceTask, deleteTask, filterByStatus } from "./model.js";
import type { Task, TaskStatus } from "./model.js";

type TaskFilter = TaskStatus | "all";

const form = document.getElementById("task-form") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const taskList = document.getElementById("task-list") as HTMLUListElement;
const totalElement = document.getElementById("task-total") as HTMLSpanElement;
const formMessage = document.getElementById("form-message") as HTMLParagraphElement;
const filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter-button");
const countElements = document.querySelectorAll<HTMLSpanElement>("[data-count]");

let tasks: Task[] = [];
let activeFilter: TaskFilter = "all";

const statusLabels: Record<TaskStatus, string> = {
  todo: "To do",
  "in-progress": "In progress",
  done: "Done",
};

function isTaskStatus(value: string | undefined): value is TaskStatus {
  return value === "todo" || value === "in-progress" || value === "done";
}

function makeActionButton(label: string, className: string, onClick: () => void): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function makeTaskRow(task: Task): HTMLLIElement {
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

function renderCounts(): void {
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

function render(): void {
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
    } else {
      emptyTitle.textContent = "Nothing in this lane.";
      emptyCopy.textContent = "Try another filter, or enjoy the quiet.";
    }
    emptyItem.append(emptyTitle, emptyCopy);
    taskList.append(emptyItem);
  } else {
    for (const task of visibleTasks) taskList.append(makeTaskRow(task));
  }

  for (const button of filterButtons) {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
}

form.addEventListener("submit", (event: SubmitEvent) => {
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
    if (filter === "all") activeFilter = "all";
    else if (isTaskStatus(filter)) activeFilter = filter;
    render();
  });
}

render();


