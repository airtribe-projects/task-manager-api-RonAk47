function isValidTaskPayload(payload) {
    return (
        typeof payload.title === 'string' &&
        payload.title.trim() !== '' &&
        typeof payload.description === 'string' &&
        payload.description.trim() !== '' &&
        typeof payload.completed === 'boolean'
    );
}

function isValidCompletedQuery(value) {
    return value === 'true' || value === 'false';
}

module.exports = {
    isValidTaskPayload,
    isValidCompletedQuery
};
