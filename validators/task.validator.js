const { PRIORITY_LEVELS } = require('../utils/task.constants');

function isValidPriority(value) {
    return (
        typeof value === 'string' &&
        PRIORITY_LEVELS.includes(value.toLowerCase())
    );
}

function getTaskPayloadErrors(payload = {}) {
    const errors = {};

    if (typeof payload.title !== 'string' || payload.title.trim() === '') {
        errors.title = 'Title is required and must be a non-empty string.';
    }

    if (
        typeof payload.description !== 'string' ||
        payload.description.trim() === ''
    ) {
        errors.description =
            'Description is required and must be a non-empty string.';
    }

    if (typeof payload.completed !== 'boolean') {
        errors.completed = 'Completed must be a boolean.';
    }

    if (payload.priority !== undefined && !isValidPriority(payload.priority)) {
        errors.priority = 'Priority must be one of: low, medium, high.';
    }

    return errors;
}

function isValidTaskPayload(payload) {
    return Object.keys(getTaskPayloadErrors(payload)).length === 0;
}

function parseCompletedQuery(value) {
    if (typeof value === 'boolean') {
        return value;
    }

    if (typeof value === 'string') {
        const normalized = value.trim().toLowerCase();
        if (normalized === 'true') {
            return true;
        }
        if (normalized === 'false') {
            return false;
        }
    }

    return null;
}

function isValidCompletedQuery(value) {
    return parseCompletedQuery(value) !== null;
}

function isValidSortQuery(value) {
    return (
        typeof value === 'string' && value.trim().toLowerCase() === 'createdat'
    );
}

function parseSortOrder(value) {
    // Default newest-first when sort is requested without an explicit order.
    if (value === undefined || value === null || value === '') {
        return 'desc';
    }

    if (typeof value === 'string') {
        const normalized = value.trim().toLowerCase();
        if (normalized === 'asc' || normalized === 'desc') {
            return normalized;
        }
    }

    return null;
}

function isValidSortOrder(value) {
    return parseSortOrder(value) !== null;
}

module.exports = {
    isValidTaskPayload,
    getTaskPayloadErrors,
    parseCompletedQuery,
    isValidCompletedQuery,
    isValidPriority,
    isValidSortQuery,
    parseSortOrder,
    isValidSortOrder
};
