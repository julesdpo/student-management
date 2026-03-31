// src/services/students.service.js
// Business logic layer — all DB operations via Prisma

const prisma = require('../config/database');

/**
 * Retrieve all students ordered by creation date descending.
 * @returns {Promise<Student[]>}
 */
async function findAll() {
  return prisma.student.findMany({
    orderBy: { createdAt: 'desc' },
  });
}

/**
 * Retrieve a single student by id.
 * @param {number} id
 * @returns {Promise<Student|null>}
 */
async function findById(id) {
  return prisma.student.findUnique({ where: { id } });
}

/**
 * Create a new student record.
 * @param {{ firstName: string, lastName: string, email: string, phone: string, enrollmentDate: string }} data
 * @returns {Promise<Student>}
 */
async function create(data) {
  return prisma.student.create({
    data: {
      firstName:      data.firstName,
      lastName:       data.lastName,
      email:          data.email,
      phone:          data.phone,
      enrollmentDate: new Date(data.enrollmentDate),
    },
  });
}

/**
 * Update an existing student record.
 * @param {number} id
 * @param {Partial<{ firstName: string, lastName: string, email: string, phone: string, enrollmentDate: string }>} data
 * @returns {Promise<Student>}
 */
async function update(id, data) {
  const payload = { ...data };
  if (payload.enrollmentDate) {
    payload.enrollmentDate = new Date(payload.enrollmentDate);
  }
  return prisma.student.update({ where: { id }, data: payload });
}

/**
 * Delete a student record.
 * @param {number} id
 * @returns {Promise<Student>}
 */
async function remove(id) {
  return prisma.student.delete({ where: { id } });
}

module.exports = { findAll, findById, create, update, remove };
