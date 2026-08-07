const {
    isValidCompletedQuery,
    isValidSortQuery
} = require('../validators/task.validator');

function validateTaskQuery(req, res, next) {
    const { completed, sort } = req.query;

    if (completed !== undefined && !isValidCompletedQuery(completed)) {
        return res
            .status(400)
            .json({ message: 'Completed query must be true or false' });
    }

    if (sort !== undefined && !isValidSortQuery(sort)) {
        return res
            .status(400)
            .json({ message: 'Sort query must be createdAt' });
    }

    if (completed !== undefined) {
        req.completedFilter = completed === 'true';
    }
    req.sortByCreatedAt = sort === 'createdAt';
    next();
}

module.exports = {
    validateTaskQuery
};
