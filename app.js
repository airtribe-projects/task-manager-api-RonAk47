require('dotenv').config();
const express = require('express');
const app = express();
const taskRoutes = require('./routes/task.route');
const ApiError = require('./errors/ApiError');
const { errorHandler } = require('./middlewares/errorHandler.middleware');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/tasks', taskRoutes);

// Forward unknown routes into the shared error handler.
app.use((req, res, next) => {
    next(new ApiError(404, 'Route not found.'));
});

app.use(errorHandler);

module.exports = app;
