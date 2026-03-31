// src/app.js
// Express application setup — CORS, JSON parsing, Swagger, routes, error handler

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const studentsRouter = require('./routes/students.routes');
const errorMiddleware = require('./middlewares/error.middleware');
const logger = require('./utils/logger');

const app = express();

// ---------------------------------------------------------------------------
// CORS
// ---------------------------------------------------------------------------
const allowedOrigins = process.env.FRONTEND_URL
  ? [process.env.FRONTEND_URL]
  : ['*'];

app.use(
  cors({
    origin: allowedOrigins.includes('*') ? '*' : allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

// ---------------------------------------------------------------------------
// Body parsing
// ---------------------------------------------------------------------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------------------------------------------------------------------------
// Request logging middleware
// ---------------------------------------------------------------------------
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} — ${duration}ms`);
  });
  next();
});

// ---------------------------------------------------------------------------
// Swagger
// ---------------------------------------------------------------------------
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Student Management API',
      version: '1.0.0',
      description: 'REST API for managing students — built with Express 4 and Prisma ORM',
    },
    servers: [
      { url: `http://localhost:${process.env.PORT ?? 4000}`, description: 'Local dev server' },
    ],
    components: {
      schemas: {
        Student: {
          type: 'object',
          properties: {
            id:             { type: 'integer', example: 1 },
            firstName:      { type: 'string', example: 'Lucas' },
            lastName:       { type: 'string', example: 'Moreau' },
            email:          { type: 'string', format: 'email', example: 'lucas.moreau@efrei.net' },
            phone:          { type: 'string', example: '0612345678' },
            enrollmentDate: { type: 'string', format: 'date', example: '2023-09-01' },
            createdAt:      { type: 'string', format: 'date-time' },
            updatedAt:      { type: 'string', format: 'date-time' },
          },
        },
        StudentInput: {
          type: 'object',
          required: ['firstName', 'lastName', 'email', 'phone', 'enrollmentDate'],
          properties: {
            firstName:      { type: 'string', maxLength: 100, example: 'Lucas' },
            lastName:       { type: 'string', maxLength: 100, example: 'Moreau' },
            email:          { type: 'string', format: 'email', maxLength: 255, example: 'lucas.moreau@efrei.net' },
            phone:          { type: 'string', maxLength: 20, example: '0612345678' },
            enrollmentDate: { type: 'string', format: 'date', example: '2023-09-01' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error:   { type: 'string' },
            details: { type: 'array', items: { type: 'object' } },
          },
        },
      },
    },
  },
  // Pick up JSDoc annotations from routes
  apis: ['./src/routes/*.routes.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
app.use('/api/students', studentsRouter);

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// ---------------------------------------------------------------------------
// Global error handler (must come last)
// ---------------------------------------------------------------------------
app.use(errorMiddleware);

module.exports = app;
