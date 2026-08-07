const path = require('path');
const {
    DEFAULT_PRIORITY,
    normalizePriority
} = require('../utils/task.constants');
const ApiError = require('../errors/ApiError');
const { getTaskPayloadErrors } = require('../validators/task.validator');

// Seed once from task.json; create/update/delete only mutate this in-memory array.
const taskData = require(path.join(__dirname, '../task.json'));
const tasks = taskData.tasks.map((task, index) => normalizeTask(task, index));
let nextTaskId =
    tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;

// Fills missing priority/createdAt so seed tasks support sort and priority filters.
function normalizeTask(task, index = 0) {
    return {
        ...task,
        priority: resolvePriority(task.priority),
        createdAt:
            task.createdAt ||
            new Date(
                Date.now() - (index + 1) * 24 * 60 * 60 * 1000
            ).toISOString()
    };
}

function resolvePriority(priority) {
    if (priority === undefined || priority === null) {
        return DEFAULT_PRIORITY;
    }

    return normalizePriority(priority) ?? DEFAULT_PRIORITY;
}

function sortByCreatedAt(taskList, sortOrder = 'desc') {
    const direction = sortOrder === 'asc' ? 1 : -1;

    return [...taskList].sort(
        (a, b) =>
            direction *
            (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    );
}

// Optional completed filter + createdAt sort in one place.
function getAll(options = {}) {
    let taskList = tasks;

    if (typeof options.completed === 'boolean') {
        taskList = taskList.filter(
            (task) => task.completed === options.completed
        );
    }

    if (options.sortByCreatedAt) {
        taskList = sortByCreatedAt(taskList, options.sortOrder);
    }

    return taskList.map((task) => ({ ...task }));
}

function getById(id) {
    const task = tasks.find((item) => item.id === id);
    return task ? { ...task } : null;
}

function filterByCompleted(completed, options = {}) {
    return getAll({ ...options, completed });
}

function filterByPriority(level, options = {}) {
    const normalizedLevel = normalizePriority(level);
    if (normalizedLevel === null) {
        return [];
    }

    let taskList = tasks.filter((task) => task.priority === normalizedLevel);

    if (options.sortByCreatedAt) {
        taskList = sortByCreatedAt(taskList, options.sortOrder);
    }

    return taskList.map((task) => ({ ...task }));
}

function createTask(taskData = {}) {
    // Extra guard if a caller bypasses route middleware.
    const errors = getTaskPayloadErrors(taskData);
    if (Object.keys(errors).length > 0) {
        throw new ApiError(400, 'Invalid task data.', errors);
    }

    const newTask = {
        id: nextTaskId++,
        title: taskData.title.trim(),
        description: taskData.description.trim(),
        completed: taskData.completed,
        priority:
            taskData.priority === undefined
                ? DEFAULT_PRIORITY
                : normalizePriority(taskData.priority),
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    return { ...newTask };
}

function updateTask(id, taskData = {}) {
    const index = tasks.findIndex((item) => item.id === id);
    if (index === -1) {
        return null;
    }

    // Keep existing values when a field is omitted so partial calls can't wipe data.
    const currentTask = tasks[index];
    const nextTask = {
        ...currentTask,
        title:
            taskData.title !== undefined ? taskData.title : currentTask.title,
        description:
            taskData.description !== undefined
                ? taskData.description
                : currentTask.description,
        completed:
            taskData.completed !== undefined
                ? taskData.completed
                : currentTask.completed,
        priority:
            taskData.priority === undefined
                ? currentTask.priority
                : normalizePriority(taskData.priority)
    };

    const errors = getTaskPayloadErrors(nextTask);
    if (Object.keys(errors).length > 0) {
        throw new ApiError(400, 'Invalid task data.', errors);
    }

    if (typeof nextTask.title === 'string') {
        nextTask.title = nextTask.title.trim();
    }
    if (typeof nextTask.description === 'string') {
        nextTask.description = nextTask.description.trim();
    }

    tasks[index] = nextTask;
    return { ...tasks[index] };
}

function deleteTask(id) {
    const index = tasks.findIndex((item) => item.id === id);
    if (index === -1) {
        return null;
    }

    const [deletedTask] = tasks.splice(index, 1);
    return { ...deletedTask };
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
