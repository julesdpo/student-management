// src/app/layout.tsx
// Root layout — applies Tailwind base styles and sets metadata

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Student Management',
  description: 'Admin dashboard for managing student records',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
