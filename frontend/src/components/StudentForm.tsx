// src/components/StudentForm.tsx
// Dual-mode form: CREATE (no student prop) or EDIT (student prop provided)

'use client';

import { useState, useEffect } from 'react';
import type { Student, StudentInput } from '@/types/student';

interface StudentFormProps {
  student?: Student;
  onSubmit: (data: StudentInput) => Promise<void>;
  onCancel: () => void;
}

type FormFields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  enrollmentDate: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

/** Extract YYYY-MM-DD from an ISO string so <input type="date"> works correctly */
function toDateInputValue(iso: string | undefined): string {
  if (!iso) return '';
  return iso.slice(0, 10);
}

export default function StudentForm({ student, onSubmit, onCancel }: StudentFormProps) {
  const isEdit = Boolean(student);

  const [form, setForm] = useState<FormFields>({
    firstName:      student?.firstName      ?? '',
    lastName:       student?.lastName       ?? '',
    email:          student?.email          ?? '',
    phone:          student?.phone          ?? '',
    enrollmentDate: toDateInputValue(student?.enrollmentDate),
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  // Re-populate when editing a different student
  useEffect(() => {
    if (student) {
      setForm({
        firstName:      student.firstName,
        lastName:       student.lastName,
        email:          student.email,
        phone:          student.phone,
        enrollmentDate: toDateInputValue(student.enrollmentDate),
      });
    }
  }, [student]);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!form.firstName.trim())   newErrors.firstName = 'First name is required';
    if (!form.lastName.trim())    newErrors.lastName  = 'Last name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!form.phone.trim())          newErrors.phone          = 'Phone is required';
    if (!form.enrollmentDate.trim()) newErrors.enrollmentDate = 'Enrollment date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof FormFields]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await onSubmit({
        firstName:      form.firstName.trim(),
        lastName:       form.lastName.trim(),
        email:          form.email.trim(),
        phone:          form.phone.trim(),
        enrollmentDate: form.enrollmentDate,
      });
    } finally {
      setLoading(false);
    }
  }

  const inputClass = (field: keyof FormFields) =>
    `block w-full rounded-lg border px-3 py-2.5 text-sm shadow-sm outline-none transition focus:ring-2 ${
      errors[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
        : 'border-gray-300 focus:border-brand-500 focus:ring-brand-200'
    }`;

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="relative z-50 w-full max-w-lg rounded-xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-6 text-xl font-semibold text-gray-900">
          {isEdit ? 'Edit Student' : 'Add Student'}
        </h2>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* First Name + Last Name */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="firstName">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                maxLength={100}
                value={form.firstName}
                onChange={handleChange}
                className={inputClass('firstName')}
                placeholder="Lucas"
              />
              {errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="lastName">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                maxLength={100}
                value={form.lastName}
                onChange={handleChange}
                className={inputClass('lastName')}
                placeholder="Moreau"
              />
              {errors.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="email">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              maxLength={255}
              value={form.email}
              onChange={handleChange}
              className={inputClass('email')}
              placeholder="lucas.moreau@efrei.net"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="phone">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              maxLength={20}
              value={form.phone}
              onChange={handleChange}
              className={inputClass('phone')}
              placeholder="0612345678"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>

          {/* Enrollment Date */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="enrollmentDate">
              Enrollment Date <span className="text-red-500">*</span>
            </label>
            <input
              id="enrollmentDate"
              name="enrollmentDate"
              type="date"
              value={form.enrollmentDate}
              onChange={handleChange}
              className={inputClass('enrollmentDate')}
            />
            {errors.enrollmentDate && (
              <p className="mt-1 text-xs text-red-600">{errors.enrollmentDate}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && (
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              )}
              {loading ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
