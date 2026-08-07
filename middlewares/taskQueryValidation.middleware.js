const {
    isValidCompletedQuery,
    isValidSortQuery,
    isValidSortOrder,
    parseCompletedQuery,
    parseSortOrder
} = require('../validators/task.validator');

function validateTaskQuery(req, res, next) {
    const { completed, sort, order } = req.query;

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

    if (order !== undefined && !isValidSortOrder(order)) {
        return res
            .status(400)
            .json({ message: 'Order query must be asc or desc' });
    }

    if (order !== undefined && sort === undefined) {
        return res.status(400).json({
            message: 'Order requires sort=createdAt'
        });
    }

    // Normalize accepted values so the controller can do simple comparisons.
    if (completed !== undefined) {
        req.query.completed = String(parseCompletedQuery(completed));
    }

    if (sort !== undefined) {
        req.query.sort = 'createdAt';
        req.query.order = parseSortOrder(order);
    }

    next();
}

module.exports = {
    validateTaskQuery
};
