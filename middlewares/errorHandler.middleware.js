const ApiError = require('../errors/ApiError');
const { errorResponse } = require('../utils/response.util');

function errorHandler(err, req, res, next) {
    if (err instanceof ApiError) {
        return errorResponse(res, err.statusCode, err.message, err.details);
    }

    console.error(err);
    return errorResponse(res, 500, 'Internal server error.');
}

module.exports = {
    errorHandler
};
