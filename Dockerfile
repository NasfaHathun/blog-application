FROM node:20-alpine

WORKDIR /app

# Install backend dependencies first (better caching)
COPY backend/package*.json ./backend/
WORKDIR /app/backend
RUN npm install --omit=dev

# Copy backend and frontend (server.js serves ../frontend)
WORKDIR /app
COPY backend ./backend
COPY frontend ./frontend

WORKDIR /app/backend
ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "server.js"]