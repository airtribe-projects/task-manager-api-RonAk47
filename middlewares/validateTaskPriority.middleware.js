const { isValidPriority } = require('../validators/task.validator');

function validateTaskPriority(req, res, next) {
    if (!isValidPriority(req.params.level)) {
        return res
            .status(400)
            .json({ message: 'Priority level must be low, medium, or high.' });
    }

    next();
}

module.exports = {
    validateTaskPriority
};
