# ===== Build Stage =====
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (dev + prod) for building
RUN npm install

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# ===== Production Stage =====
FROM node:20-alpine

WORKDIR /app

# Copy only production dependencies
COPY package*.json ./
RUN npm install --production

# Copy built JS files from build stage
COPY --from=build /app/dist ./dist

# Expose port
ENV PORT=5000
EXPOSE $PORT

# Start app
CMD ["node", "dist/server.js"]
