const PRIORITY_LEVELS = ['low', 'medium', 'high'];
const DEFAULT_PRIORITY = 'medium';

function normalizePriority(priority) {
    if (
        typeof priority === 'string' &&
        PRIORITY_LEVELS.includes(priority.toLowerCase())
    ) {
        return priority.toLowerCase();
    }

    return DEFAULT_PRIORITY;
}

module.exports = {
    PRIORITY_LEVELS,
    DEFAULT_PRIORITY,
    normalizePriority
};
