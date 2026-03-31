// src/types/student.ts
// TypeScript interface matching the API response shape

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** ISO 8601 date string, e.g. "2023-09-01T00:00:00.000Z" */
  enrollmentDate: string;
  createdAt: string;
  updatedAt: string;
}

export type StudentInput = Omit<Student, 'id' | 'createdAt' | 'updatedAt'>;
