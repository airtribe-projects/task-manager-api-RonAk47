const taskModel = require('../models/task.model');
const ApiError = require('../errors/ApiError');
const { successResponse } = require('../utils/response.util');
const parseTaskId = require('../utils/helpers.util');

const getTasks = (req, res) => {
    const { completed, sort, order } = req.query;
    const options = {};

    if (sort === 'createdAt') {
        options.sortByCreatedAt = true;
        options.sortOrder = order === 'asc' ? 'asc' : 'desc';
    }

    if (completed !== undefined) {
        options.completed = completed === 'true';
    }

    const tasks =
        options.completed === undefined
            ? taskModel.getAll(options)
            : taskModel.filterByCompleted(options.completed, options);

    return successResponse(res, tasks, 'Tasks retrieved successfully');
};

const getTasksByPriority = (req, res) => {
    const tasks = taskModel.filterByPriority(req.params.level);
    return successResponse(res, tasks, 'Tasks retrieved successfully');
};

const getTaskById = (req, res) => {
    const id = parseTaskId(req.params.id);
    if (id === null) {
        throw new ApiError(400, 'Invalid task id.');
    }

    const task = taskModel.getById(id);
    if (!task) {
        throw new ApiError(404, 'Task not found.');
    }

    return successResponse(res, task, 'Task retrieved successfully');
};

const createTask = (req, res) => {
    const newTask = taskModel.createTask(req.body);
    return successResponse(res, newTask, 'Task created successfully', 201);
};

const updateTask = (req, res) => {
    const id = parseTaskId(req.params.id);
    if (id === null) {
        throw new ApiError(400, 'Invalid task id.');
    }

    const updatedTask = taskModel.updateTask(id, req.body);
    if (!updatedTask) {
        throw new ApiError(404, 'Task not found.');
    }

    return successResponse(res, updatedTask, 'Task updated successfully');
};

const deleteTask = (req, res) => {
    const id = parseTaskId(req.params.id);
    if (id === null) {
        throw new ApiError(400, 'Invalid task id.');
    }

    const deletedTask = taskModel.deleteTask(id);
    if (!deletedTask) {
        throw new ApiError(404, 'Task not found.');
    }

    return successResponse(res, deletedTask, 'Task deleted successfully');
};

module.exports = {
    getTasks,
    getTasksByPriority,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
