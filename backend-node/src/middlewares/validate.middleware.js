// src/middlewares/validate.middleware.js
// Reusable express-validator rule sets for student routes

const { body } = require('express-validator');

/**
 * Full validation — used on POST (create).
 */
const studentCreateRules = [
  body('firstName')
    .trim()
    .notEmpty().withMessage('firstName is required')
    .isString().withMessage('firstName must be a string')
    .isLength({ max: 100 }).withMessage('firstName max length is 100'),

  body('lastName')
    .trim()
    .notEmpty().withMessage('lastName is required')
    .isString().withMessage('lastName must be a string')
    .isLength({ max: 100 }).withMessage('lastName max length is 100'),

  body('email')
    .trim()
    .notEmpty().withMessage('email is required')
    .isEmail().withMessage('email must be a valid email address')
    .isLength({ max: 255 }).withMessage('email max length is 255'),

  body('phone')
    .trim()
    .notEmpty().withMessage('phone is required')
    .isString().withMessage('phone must be a string')
    .isLength({ max: 20 }).withMessage('phone max length is 20'),

  body('enrollmentDate')
    .trim()
    .notEmpty().withMessage('enrollmentDate is required')
    .isISO8601().withMessage('enrollmentDate must be a valid ISO 8601 date (YYYY-MM-DD)'),
];

/**
 * Partial validation — used on PUT (update). All fields optional but validated when present.
 */
const studentUpdateRules = [
  body('firstName')
    .optional()
    .trim()
    .isString().withMessage('firstName must be a string')
    .isLength({ max: 100 }).withMessage('firstName max length is 100'),

  body('lastName')
    .optional()
    .trim()
    .isString().withMessage('lastName must be a string')
    .isLength({ max: 100 }).withMessage('lastName max length is 100'),

  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('email must be a valid email address')
    .isLength({ max: 255 }).withMessage('email max length is 255'),

  body('phone')
    .optional()
    .trim()
    .isString().withMessage('phone must be a string')
    .isLength({ max: 20 }).withMessage('phone max length is 20'),

  body('enrollmentDate')
    .optional()
    .trim()
    .isISO8601().withMessage('enrollmentDate must be a valid ISO 8601 date (YYYY-MM-DD)'),
];

module.exports = { studentCreateRules, studentUpdateRules };
