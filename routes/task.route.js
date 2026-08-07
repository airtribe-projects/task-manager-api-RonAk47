const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const {
    validateTaskPayload
} = require('../middlewares/taskValidation.middleware');
const { validateTaskId } = require('../middlewares/validateTaskId.middleware');
const {
    validateTaskQuery
} = require('../middlewares/taskQueryValidation.middleware');
const {
    validateTaskPriority
} = require('../middlewares/validateTaskPriority.middleware');

router.get('/', validateTaskQuery, taskController.getTasks);
router.get(
    '/priority/:level',
    validateTaskPriority,
    taskController.getTasksByPriority
);
router.get('/:id', validateTaskId, taskController.getTaskById);
router.post('/', validateTaskPayload, taskController.createTask);
router.put(
    '/:id',
    validateTaskId,
    validateTaskPayload,
    taskController.updateTask
);
router.delete('/:id', validateTaskId, taskController.deleteTask);

module.exports = router;
