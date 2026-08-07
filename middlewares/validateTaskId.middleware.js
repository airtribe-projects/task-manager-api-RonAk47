const parseTaskId = require('../utils/helpers.util');

function validateTaskId(req, res, next) {
    if (parseTaskId(req.params.id) === null) {
        return res.status(400).json({ message: 'Invalid task id.' });
    }

    next();
}

module.exports = {
    validateTaskId
};
