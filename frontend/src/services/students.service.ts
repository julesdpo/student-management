// src/services/students.service.ts
// Axios wrapper for all Student CRUD operations

import axios from 'axios';
import type { Student, StudentInput } from '@/types/student';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000',
  headers: { 'Content-Type': 'application/json' },
});

export async function getAllStudents(): Promise<Student[]> {
  const { data } = await api.get<Student[]>('/api/students');
  return data;
}

export async function getStudent(id: number): Promise<Student> {
  const { data } = await api.get<Student>(`/api/students/${id}`);
  return data;
}

export async function createStudent(input: StudentInput): Promise<Student> {
  const { data } = await api.post<Student>('/api/students', input);
  return data;
}

export async function updateStudent(id: number, input: Partial<StudentInput>): Promise<Student> {
  const { data } = await api.put<Student>(`/api/students/${id}`, input);
  return data;
}

export async function deleteStudent(id: number): Promise<void> {
  await api.delete(`/api/students/${id}`);
}
