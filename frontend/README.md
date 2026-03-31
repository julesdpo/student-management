# Student Management — Frontend (Next.js)

Next.js 14 (App Router) dashboard for managing student records.

## Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Framework  | Next.js 14 (App Router)           |
| Library    | React 18                          |
| Styling    | Tailwind CSS 3                    |
| HTTP       | Axios 1.6+                        |
| Language   | TypeScript 5 (strict mode)        |

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Copy env template and configure API URL
cp .env.local.example .env.local

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable               | Description                     | Default                   |
|------------------------|---------------------------------|---------------------------|
| `NEXT_PUBLIC_API_URL`  | Base URL of the Node.js backend | `http://localhost:4000`   |

## Scripts

```bash
npm run dev    # Start development server (port 3000)
npm run build  # Production build
npm start      # Serve production build
npm run lint   # ESLint
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + global CSS
│   └── page.tsx            # Main dashboard page
├── components/
│   ├── StudentTable.tsx    # Responsive data table
│   ├── StudentForm.tsx     # Create / Edit modal form
│   ├── DeleteConfirmModal.tsx
│   └── Toast.tsx           # Success / error notifications
├── services/
│   └── students.service.ts # Axios API wrapper
└── types/
    └── student.ts          # Student TypeScript interface
```
