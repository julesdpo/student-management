// src/app/page.tsx
// Main dashboard page — orchestrates state and all CRUD operations

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Student, StudentInput } from '@/types/student';
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from '@/services/students.service';
import StudentTable from '@/components/StudentTable';
import StudentForm from '@/components/StudentForm';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import Toast from '@/components/Toast';

// ---------------------------------------------------------------------------
// Loading skeleton — mimics the table shape
// ---------------------------------------------------------------------------
function TableSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm animate-pulse">
      <div className="bg-gray-100 px-4 py-3 text-xs">
        <div className="h-3 w-1/3 rounded bg-gray-200" />
      </div>
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex gap-4 border-t border-gray-100 px-4 py-3">
          <div className="h-4 w-6 rounded bg-gray-100" />
          <div className="h-4 flex-1 rounded bg-gray-100" />
          <div className="h-4 flex-1 rounded bg-gray-100" />
          <div className="h-4 w-40 rounded bg-gray-100" />
          <div className="h-4 w-28 rounded bg-gray-100" />
          <div className="h-4 w-24 rounded bg-gray-100" />
          <div className="h-4 w-20 rounded bg-gray-100" />
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Toast state helper
// ---------------------------------------------------------------------------
interface ToastState {
  message: string;
  type: 'success' | 'error';
}

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------
export default function HomePage() {
  const [students, setStudents]         = useState<Student[]>([]);
  const [loading, setLoading]           = useState(true);
  const [apiError, setApiError]         = useState<string | null>(null);

  // Modal / form visibility
  const [showForm, setShowForm]         = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | undefined>(undefined);
  const [deletingStudent, setDeletingStudent] = useState<Student | undefined>(undefined);

  // Toast
  const [toast, setToast]               = useState<ToastState | null>(null);

  // ---------------------------------------------------------------------------
  // Data fetching
  // ---------------------------------------------------------------------------
  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setApiError(null);
    try {
      const data = await getAllStudents();
      setStudents(data);
    } catch {
      setApiError('Unable to reach the API. Make sure the backend is running on port 4000.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // ---------------------------------------------------------------------------
  // CRUD handlers
  // ---------------------------------------------------------------------------
  async function handleCreate(data: StudentInput) {
    await createStudent(data);
    setToast({ message: 'Student created successfully!', type: 'success' });
    setShowForm(false);
    await fetchStudents();
  }

  async function handleUpdate(data: StudentInput) {
    if (!editingStudent) return;
    await updateStudent(editingStudent.id, data);
    setToast({ message: 'Student updated successfully!', type: 'success' });
    setEditingStudent(undefined);
    setShowForm(false);
    await fetchStudents();
  }

  async function handleDelete() {
    if (!deletingStudent) return;
    await deleteStudent(deletingStudent.id);
    setToast({ message: 'Student deleted.', type: 'success' });
    setDeletingStudent(undefined);
    await fetchStudents();
  }

  // ---------------------------------------------------------------------------
  // UI helpers
  // ---------------------------------------------------------------------------
  function openCreate() {
    setEditingStudent(undefined);
    setShowForm(true);
  }

  function openEdit(student: Student) {
    setEditingStudent(student);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingStudent(undefined);
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Graduation cap icon */}
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 3.741-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Student Management</h1>
          </div>

          {/* Total badge */}
          {!loading && !apiError && (
            <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
              {students.length} student{students.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">All Students</h2>
            <p className="text-sm text-gray-500">Manage enrolled student records</p>
          </div>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-brand-700 transition"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Student
          </button>
        </div>

        {/* Error banner */}
        {apiError && (
          <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <svg className="mt-0.5 h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
            <div>
              <p className="font-semibold">API Error</p>
              <p>{apiError}</p>
            </div>
          </div>
        )}

        {/* Table / skeleton */}
        {loading ? (
          <TableSkeleton />
        ) : (
          <StudentTable
            students={students}
            onEdit={openEdit}
            onDelete={(s) => setDeletingStudent(s)}
          />
        )}
      </div>

      {/* Student form modal */}
      {showForm && (
        <StudentForm
          student={editingStudent}
          onSubmit={editingStudent ? handleUpdate : handleCreate}
          onCancel={closeForm}
        />
      )}

      {/* Delete confirmation modal */}
      {deletingStudent && (
        <DeleteConfirmModal
          student={deletingStudent}
          onConfirm={handleDelete}
          onCancel={() => setDeletingStudent(undefined)}
        />
      )}

      {/* Toast notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </main>
  );
}
