type TaskStatus = "todo" | "in-progress" | "done";

interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

/** Add a task with an ID one greater than the largest existing ID (or 1 when empty). */
function addTask(tasks: Task[], title: string): Task[] {
  const nextId = tasks.reduce((largestId, task) => Math.max(largestId, task.id), 0) + 1;
  const newTask: Task = { id: nextId, title, status: "todo" };
  return [...tasks, newTask];
}

/** Mark the matching task as done, leaving all other tasks unchanged. */
function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, status: "done" } : task,
  );
}

/** Move one task through todo → in-progress → done. */
function advanceTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) => {
    if (task.id !== id || task.status === "done") return task;
    const nextStatus: TaskStatus = task.status === "todo" ? "in-progress" : "done";
    return { ...task, status: nextStatus };
  });
}

/** Return only tasks with the requested status. */
function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

/** Extra operation: remove the task with the requested ID. */
function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export type { Task, TaskStatus };
export { addTask, advanceTask, completeTask, deleteTask, filterByStatus };
