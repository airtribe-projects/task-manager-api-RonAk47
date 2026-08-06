const { isValidTaskPayload } = require('../validators/task.validator');

function validateTaskPayload(req, res, next) {
    if (!isValidTaskPayload(req.body)) {
        return res.status(400).json({ message: 'Invalid task data.' });
    }

    next();
}

module.exports = {
    validateTaskPayload
};
