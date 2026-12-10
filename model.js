/** Add a task with an ID one greater than the largest existing ID (or 1 when empty). */
function addTask(tasks, title) {
    const nextId = tasks.reduce((largestId, task) => Math.max(largestId, task.id), 0) + 1;
    const newTask = { id: nextId, title, status: "todo" };
    return [...tasks, newTask];
}
/** Mark the matching task as done, leaving all other tasks unchanged. */
function completeTask(tasks, id) {
    return tasks.map((task) => task.id === id ? { ...task, status: "done" } : task);
}
/** Move one task through todo → in-progress → done. */
function advanceTask(tasks, id) {
    return tasks.map((task) => {
        if (task.id !== id || task.status === "done")
            return task;
        const nextStatus = task.status === "todo" ? "in-progress" : "done";
        return { ...task, status: nextStatus };
    });
}
/** Return only tasks with the requested status. */
function filterByStatus(tasks, status) {
    return tasks.filter((task) => task.status === status);
}
/** Extra operation: remove the task with the requested ID. */
function deleteTask(tasks, id) {
    return tasks.filter((task) => task.id !== id);
}
export { addTask, advanceTask, completeTask, deleteTask, filterByStatus };
