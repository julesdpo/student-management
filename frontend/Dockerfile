# frontend/Dockerfile
# Multi-stage build — NEXT_PUBLIC_API_URL is injected as a build ARG,
# never hardcoded. Final image is alpine-only.

# ─────────────────────────────────────────────
# Stage 1 — deps
# Install all dependencies (dev + prod) needed by the Next.js build.
# ─────────────────────────────────────────────
FROM node:18-alpine AS deps

WORKDIR /app

# Install libc compat layer required by some native modules on alpine
RUN apk add --no-cache libc6-compat

COPY package*.json ./

RUN npm ci

# ─────────────────────────────────────────────
# Stage 2 — builder
# Compile the Next.js application.
# NEXT_PUBLIC_* vars are inlined at build time by the Next.js compiler,
# so they must be present here (not just at runtime).
# ─────────────────────────────────────────────
FROM node:18-alpine AS builder

WORKDIR /app

# Bring in dependencies from the deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy the full source tree
COPY . .

# Receive the API base URL as a build argument
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

RUN npm run build

# Ensure public/ exists even when the project has no static assets
RUN mkdir -p public

# ─────────────────────────────────────────────
# Stage 3 — runner
# Standard Next.js production server.
# (Standalone output is not enabled in next.config.js, so we use the
#  classic approach: node_modules + .next + public + package.json.)
# ─────────────────────────────────────────────
FROM node:18-alpine AS runner

WORKDIR /app

RUN apk add --no-cache libc6-compat

ENV NODE_ENV=production

# Built application
COPY --from=builder /app/.next ./.next

# Static assets served by Next.js
COPY --from=builder /app/public ./public

# package.json needed for `npm start` → `next start`
COPY --from=builder /app/package.json ./package.json

# Production node_modules (includes next binary)
COPY --from=deps /app/node_modules ./node_modules

EXPOSE 3000

CMD ["npm", "start"]
