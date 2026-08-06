require('dotenv').config();
const express = require('express');
const app = express();
const taskRoutes = require('./routes/task.route');
const { errorResponse } = require('./utils/response.util');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/tasks', taskRoutes);

app.use((req, res) => {
    return errorResponse(res, 404, 'Route not found.');
});

const { errorHandler } = require('./middlewares/errorHandler.middleware');
app.use(errorHandler);

module.exports = app;
