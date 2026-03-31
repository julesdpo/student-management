-- database/init.sql
-- Creates and seeds all 3 databases (Dev / UAT / PRD) on first container start.
-- This file is mounted at /docker-entrypoint-initdb.d/ and runs automatically.

-- ─────────────────────────────────────────────────────────────────────────────
-- DATABASE CREATION
-- ─────────────────────────────────────────────────────────────────────────────

CREATE DATABASE IF NOT EXISTS StudentManagement_Dev
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS StudentManagement_UAT
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE DATABASE IF NOT EXISTS StudentManagement_PRD
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ─────────────────────────────────────────────────────────────────────────────
-- DEV
-- ─────────────────────────────────────────────────────────────────────────────

USE StudentManagement_Dev;

CREATE TABLE IF NOT EXISTS students (
  id             INT           AUTO_INCREMENT PRIMARY KEY,
  firstName      VARCHAR(100)  NOT NULL,
  lastName       VARCHAR(100)  NOT NULL,
  email          VARCHAR(255)  NOT NULL UNIQUE,
  phone          VARCHAR(20)   NOT NULL,
  enrollmentDate DATE          NOT NULL,
  createdAt      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updatedAt      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email          (email),
  INDEX idx_enrollmentDate (enrollmentDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO students (firstName, lastName, email, phone, enrollmentDate) VALUES
  ('Lucas',   'Moreau',   'lucas.moreau@efrei.net',    '0612345678', '2023-09-01'),
  ('Camille', 'Dupont',   'camille.dupont@efrei.net',  '0623456789', '2023-09-01'),
  ('Antoine', 'Lefebvre', 'antoine.lefebvre@efrei.net','0634567890', '2022-09-01'),
  ('Chloe',   'Bernard',  'chloe.bernard@efrei.net',   '0645678901', '2024-09-01'),
  ('Thomas',  'Girard',   'thomas.girard@efrei.net',   '0656789012', '2022-09-01');

-- ─────────────────────────────────────────────────────────────────────────────
-- UAT
-- ─────────────────────────────────────────────────────────────────────────────

USE StudentManagement_UAT;

CREATE TABLE IF NOT EXISTS students (
  id             INT           AUTO_INCREMENT PRIMARY KEY,
  firstName      VARCHAR(100)  NOT NULL,
  lastName       VARCHAR(100)  NOT NULL,
  email          VARCHAR(255)  NOT NULL UNIQUE,
  phone          VARCHAR(20)   NOT NULL,
  enrollmentDate DATE          NOT NULL,
  createdAt      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updatedAt      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email          (email),
  INDEX idx_enrollmentDate (enrollmentDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO students (firstName, lastName, email, phone, enrollmentDate) VALUES
  ('Lucas',   'Moreau',   'lucas.moreau@efrei.net',    '0612345678', '2023-09-01'),
  ('Camille', 'Dupont',   'camille.dupont@efrei.net',  '0623456789', '2023-09-01'),
  ('Antoine', 'Lefebvre', 'antoine.lefebvre@efrei.net','0634567890', '2022-09-01'),
  ('Chloe',   'Bernard',  'chloe.bernard@efrei.net',   '0645678901', '2024-09-01'),
  ('Thomas',  'Girard',   'thomas.girard@efrei.net',   '0656789012', '2022-09-01');

-- ─────────────────────────────────────────────────────────────────────────────
-- PRD
-- ─────────────────────────────────────────────────────────────────────────────

USE StudentManagement_PRD;

CREATE TABLE IF NOT EXISTS students (
  id             INT           AUTO_INCREMENT PRIMARY KEY,
  firstName      VARCHAR(100)  NOT NULL,
  lastName       VARCHAR(100)  NOT NULL,
  email          VARCHAR(255)  NOT NULL UNIQUE,
  phone          VARCHAR(20)   NOT NULL,
  enrollmentDate DATE          NOT NULL,
  createdAt      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updatedAt      TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email          (email),
  INDEX idx_enrollmentDate (enrollmentDate)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO students (firstName, lastName, email, phone, enrollmentDate) VALUES
  ('Lucas',   'Moreau',   'lucas.moreau@efrei.net',    '0612345678', '2023-09-01'),
  ('Camille', 'Dupont',   'camille.dupont@efrei.net',  '0623456789', '2023-09-01'),
  ('Antoine', 'Lefebvre', 'antoine.lefebvre@efrei.net','0634567890', '2022-09-01'),
  ('Chloe',   'Bernard',  'chloe.bernard@efrei.net',   '0645678901', '2024-09-01'),
  ('Thomas',  'Girard',   'thomas.girard@efrei.net',   '0656789012', '2022-09-01');
