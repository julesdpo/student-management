// src/middlewares/error.middleware.js
// Global error handler — maps Prisma errors to appropriate HTTP status codes

const logger = require('../utils/logger');

/**
 * Express global error middleware (4 params required by Express).
 */
// eslint-disable-next-line no-unused-vars
function errorMiddleware(err, req, res, next) {
  logger.error(err.message, { stack: err.stack, path: req.path, method: req.method });

  // Prisma: unique constraint violation
  if (err.code === 'P2002') {
    const field = err.meta?.target?.join(', ') ?? 'field';
    return res.status(409).json({ error: `Conflict: ${field} already exists` });
  }

  // Prisma: record not found
  if (err.code === 'P2025') {
    return res.status(404).json({ error: 'Student not found' });
  }

  // Default 500
  const status = err.status ?? err.statusCode ?? 500;
  const message = status < 500 ? err.message : 'Internal server error';
  res.status(status).json({ error: message });
}

module.exports = errorMiddleware;
