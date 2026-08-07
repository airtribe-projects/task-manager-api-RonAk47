const PRIORITY_LEVELS = ['low', 'medium', 'high'];
const DEFAULT_PRIORITY = 'medium';

// Lowercases valid priorities only; returns null for unsupported values (400 upstream).
function normalizePriority(priority) {
    if (
        typeof priority === 'string' &&
        PRIORITY_LEVELS.includes(priority.toLowerCase())
    ) {
        return priority.toLowerCase();
    }

    return null;
}

module.exports = {
    PRIORITY_LEVELS,
    DEFAULT_PRIORITY,
    normalizePriority
};
