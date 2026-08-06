const path = require('path');

const taskData = require(path.join(__dirname, '../task.json'));
const tasks = taskData.tasks.map((task) => ({ ...task }));
let nextTaskId =
    tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;

function getAll() {
    return tasks.map((task) => ({ ...task }));
}

function getById(id) {
    const task = tasks.find((item) => item.id === id);
    return task ? { ...task } : null;
}

function filterByCompleted(completed) {
    return tasks
        .filter((task) => task.completed === completed)
        .map((task) => ({ ...task }));
}

function createTask(taskData) {
    const newTask = {
        id: nextTaskId++,
        title: taskData.title,
        description: taskData.description,
        completed: taskData.completed
    };

    tasks.push(newTask);
    return { ...newTask };
}

function updateTask(id, taskData) {
    const index = tasks.findIndex((item) => item.id === id);
    if (index === -1) {
        return null;
    }

    tasks[index] = {
        id,
        title: taskData.title,
        description: taskData.description,
        completed: taskData.completed
    };

    return { ...tasks[index] };
}

function deleteTask(id) {
    const index = tasks.findIndex((item) => item.id === id);
    if (index === -1) {
        return null;
    }
    return tasks.splice(index, 1)[0];
}

module.exports = {
    getAll,
    getById,
    filterByCompleted,
    createTask,
    updateTask,
    deleteTask
};
