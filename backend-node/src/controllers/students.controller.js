// src/controllers/students.controller.js
// HTTP layer — delegates to service, maps results to HTTP responses

const { validationResult } = require('express-validator');
const service = require('../services/students.service');

/**
 * GET /api/students
 * Returns all students.
 */
async function getAll(req, res, next) {
  try {
    const students = await service.findAll();
    res.json(students);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/students/:id
 * Returns a single student or 404.
 */
async function getOne(req, res, next) {
  try {
    const student = await service.findById(Number(req.params.id));
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/students
 * Creates a student; returns 201 on success.
 */
async function createOne(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  try {
    const student = await service.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/students/:id
 * Updates a student; returns 200 or 404/400.
 */
async function updateOne(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  try {
    const student = await service.update(Number(req.params.id), req.body);
    res.json(student);
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/students/:id
 * Deletes a student; returns 204 or 404.
 */
async function deleteOne(req, res, next) {
  try {
    await service.remove(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getOne, createOne, updateOne, deleteOne };
