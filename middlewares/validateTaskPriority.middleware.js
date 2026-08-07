const { isValidPriority } = require('../validators/task.validator');

function validateTaskPriority(req, res, next) {
    const level = req.params.level;

    if (!isValidPriority(level)) {
        return res
            .status(400)
            .json({ message: 'Priority level must be low, medium, or high.' });
    }

    req.priorityLevel = level.toLowerCase();
    next();
}

module.exports = {
    validateTaskPriority
};
