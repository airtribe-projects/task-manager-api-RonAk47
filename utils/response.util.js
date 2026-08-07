function successResponse(res, data, message = 'Success', statusCode = 200) {
    if (data === undefined) {
        return res.status(statusCode).json({
            status: 'success',
            statusCode,
            message
        });
    }

    return res.status(statusCode).json(data);
}

function errorResponse(res, statusCode, message, details = null) {
    const payload = {
        status: 'error',
        statusCode,
        message
    };

    if (details) {
        payload.details = details;
    }

    return res.status(statusCode).json(payload);
}

module.exports = {
    successResponse,
    errorResponse
};
