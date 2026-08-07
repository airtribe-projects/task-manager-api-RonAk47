const taskModel = require('../models/task.model');
const ApiError = require('../errors/ApiError');
const { successResponse } = require('../utils/response.util');

const getTasks = (req, res) => {
    try {
        const tasks =
            req.completedFilter === undefined
                ? taskModel.getAll({ sortByCreatedAt: req.sortByCreatedAt })
                : taskModel.filterByCompleted(req.completedFilter, {
                      sortByCreatedAt: req.sortByCreatedAt
                  });

        return successResponse(res, tasks, 'Tasks retrieved successfully');
    } catch (err) {
        throw err;
    }
};

const getTasksByPriority = (req, res) => {
    try {
        const tasks = taskModel.filterByPriority(req.priorityLevel);
        return successResponse(res, tasks, 'Tasks retrieved successfully');
    } catch (err) {
        throw err;
    }
};

const getTaskById = (req, res) => {
    try {
        const task = taskModel.getById(req.taskId);
        if (!task) {
            throw new ApiError(404, 'Task not found.');
        }

        return successResponse(res, task, 'Task retrieved successfully');
    } catch (err) {
        throw err;
    }
};

const createTask = (req, res) => {
    try {
        const newTask = taskModel.createTask(req.body);
        return successResponse(res, newTask, 'Task created successfully', 201);
    } catch (err) {
        throw err;
    }
};

const updateTask = (req, res) => {
    try {
        const updatedTask = taskModel.updateTask(req.taskId, req.body);
        if (!updatedTask) {
            throw new ApiError(404, 'Task not found.');
        }

        return successResponse(res, updatedTask, 'Task updated successfully');
    } catch (err) {
        throw err;
    }
};

const deleteTask = (req, res) => {
    try {
        const deletedTask = taskModel.deleteTask(req.taskId);
        if (!deletedTask) {
            throw new ApiError(404, 'Task not found.');
        }

        return successResponse(res, deletedTask, 'Task deleted successfully');
    } catch (err) {
        throw err;
    }
};

module.exports = {
    getTasks,
    getTasksByPriority,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
