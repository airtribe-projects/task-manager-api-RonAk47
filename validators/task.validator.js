const { PRIORITY_LEVELS } = require('../utils/task.constants');

function isValidPriority(value) {
    return (
        typeof value === 'string' &&
        PRIORITY_LEVELS.includes(value.toLowerCase())
    );
}

function isValidTaskPayload(payload) {
    const hasValidPriority =
        payload.priority === undefined || isValidPriority(payload.priority);

    return (
        typeof payload.title === 'string' &&
        payload.title.trim() !== '' &&
        typeof payload.description === 'string' &&
        payload.description.trim() !== '' &&
        typeof payload.completed === 'boolean' &&
        hasValidPriority
    );
}

function isValidCompletedQuery(value) {
    return value === 'true' || value === 'false';
}

function isValidSortQuery(value) {
    return value === 'createdAt';
}

module.exports = {
    isValidTaskPayload,
    isValidCompletedQuery,
    isValidPriority,
    isValidSortQuery
};
