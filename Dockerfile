# ==========================================
# Stage 1: Build React frontend
# ==========================================
FROM node:18-alpine AS builder

WORKDIR /app

# Copy client package files and install
COPY client/package*.json ./client/
RUN cd client && npm install

# Copy client source and build
COPY client/ ./client/
RUN cd client && npm run build

# ==========================================
# Stage 2: Production server
# ==========================================
FROM node:18-alpine AS production

WORKDIR /app

# Copy server package files and install production deps only
COPY server/package*.json ./server/
RUN cd server && npm install --production

# Copy server source
COPY server/ ./server/

# Copy built React app from builder stage
COPY --from=builder /app/client/dist ./client/dist

# Cloud Run uses PORT env var (defaults to 8080)
ENV PORT=8080
ENV NODE_ENV=production

EXPOSE 8080

CMD ["node", "server/index.js"]
