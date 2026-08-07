function parseTaskId(id) {
    const parsed = Number(id);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

module.exports = parseTaskId;
