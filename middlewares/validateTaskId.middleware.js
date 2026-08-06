const parseTaskId = require('../utils/helpers.util');

function validateTaskId(req, res, next) {
    const id = parseTaskId(req.params.id);
    if (id === null) {
        return res.status(400).json({ message: 'Invalid task id.' });
    }

    req.taskId = id;
    next();
}

module.exports = {
    validateTaskId
};
