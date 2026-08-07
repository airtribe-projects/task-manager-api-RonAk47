const path = require('path');
const {
    DEFAULT_PRIORITY,
    normalizePriority
} = require('../utils/task.constants');

const taskData = require(path.join(__dirname, '../task.json'));
const tasks = taskData.tasks.map((task, index) => normalizeTask(task, index));
let nextTaskId =
    tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;

function normalizeTask(task, index = 0) {
    return {
        ...task,
        priority: getPriority(task.priority),
        createdAt:
            task.createdAt ||
            new Date(
                Date.now() - (index + 1) * 24 * 60 * 60 * 1000
            ).toISOString()
    };
}

function getPriority(priority) {
    return normalizePriority(priority);
}

function sortByCreatedAt(taskList) {
    return [...taskList].sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
    );
}

function getAll(options = {}) {
    const taskList = options.sortByCreatedAt ? sortByCreatedAt(tasks) : tasks;
    return taskList.map((task) => ({ ...task }));
}

function getById(id) {
    const task = tasks.find((item) => item.id === id);
    return task ? { ...task } : null;
}

function filterByCompleted(completed, options = {}) {
    const taskList = options.sortByCreatedAt ? sortByCreatedAt(tasks) : tasks;

    return taskList
        .filter((task) => task.completed === completed)
        .map((task) => ({ ...task }));
}

function filterByPriority(level, options = {}) {
    const normalizedLevel = getPriority(level);
    const taskList = options.sortByCreatedAt ? sortByCreatedAt(tasks) : tasks;

    return taskList
        .filter((task) => task.priority === normalizedLevel)
        .map((task) => ({ ...task }));
}

function createTask(taskData) {
    const newTask = {
        id: nextTaskId++,
        title: taskData.title,
        description: taskData.description,
        completed: taskData.completed,
        priority: getPriority(taskData.priority),
        createdAt: new Date().toISOString()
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
        ...tasks[index],
        title: taskData.title,
        description: taskData.description,
        completed: taskData.completed,
        priority:
            taskData.priority === undefined
                ? tasks[index].priority
                : getPriority(taskData.priority)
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
    filterByPriority,
    createTask,
    updateTask,
    deleteTask
};
