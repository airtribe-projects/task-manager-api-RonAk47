const { isValidCompletedQuery } = require('../validators/task.validator');

function validateTaskQuery(req, res, next) {
    const { completed } = req.query;

    if (completed === undefined) {
        return next();
    }

    if (!isValidCompletedQuery(completed)) {
        return res
            .status(400)
            .json({ message: 'Completed query must be true or false' });
    }

    req.completedFilter = completed === 'true';
    next();
}

module.exports = {
    validateTaskQuery
};
