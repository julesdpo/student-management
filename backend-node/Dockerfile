# backend-node/Dockerfile
# Multi-stage build — final image is alpine-only, no secrets baked in

# ─────────────────────────────────────────────
# Stage 1 — deps
# Install production dependencies and generate the Prisma client.
# Both outputs are reused by the runner stage to avoid rebuilding.
# ─────────────────────────────────────────────
FROM node:18-alpine AS deps

WORKDIR /app

# Install openssl (required by Prisma on alpine)
RUN apk add --no-cache openssl

# Copy only what npm ci and prisma generate need
COPY package*.json ./
COPY prisma/schema.prisma ./prisma/schema.prisma

RUN npm ci --only=production

# Generate the Prisma client into node_modules/@prisma/client
RUN npx prisma generate

# ─────────────────────────────────────────────
# Stage 2 — builder
# Assemble the full application tree.
# No compilation needed (plain Node.js / CommonJS).
# ─────────────────────────────────────────────
FROM node:18-alpine AS builder

WORKDIR /app

# Reuse the already-installed node_modules from deps
COPY --from=deps /app/node_modules ./node_modules

# Copy the full source (src/ and prisma/)
COPY . .

# ─────────────────────────────────────────────
# Stage 3 — runner
# Minimal production image: only runtime artefacts, no build tools.
# All secrets (DATABASE_URL, etc.) are injected at container start
# via environment variables — nothing is baked into the image.
# ─────────────────────────────────────────────
FROM node:18-alpine AS runner

WORKDIR /app

# Install openssl so the Prisma query engine can run
RUN apk add --no-cache openssl

ENV NODE_ENV=production

# Production node_modules (includes generated Prisma client)
COPY --from=deps /app/node_modules ./node_modules

# Prisma schema — needed by the client at runtime for type info
COPY --from=builder /app/prisma ./prisma

# Application source
COPY --from=builder /app/src ./src

EXPOSE 4000

CMD ["node", "src/server.js"]
