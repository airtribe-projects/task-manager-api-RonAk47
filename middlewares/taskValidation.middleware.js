const { getTaskPayloadErrors } = require('../validators/task.validator');

function validateTaskPayload(req, res, next) {
    const errors = getTaskPayloadErrors(req.body);

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            message: 'Invalid task data.',
            errors
        });
    }

    next();
}

module.exports = {
    validateTaskPayload
};
