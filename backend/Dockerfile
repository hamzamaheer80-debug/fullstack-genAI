# Backend image for Railway (or any Docker host).
# Includes Chromium + fonts so Puppeteer can generate the resume PDF.
FROM node:22-slim

# Chromium and the system libraries/fonts it needs
RUN apt-get update \
    && apt-get install -y --no-install-recommends chromium fonts-liberation fonts-noto-color-emoji ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Use the system Chromium instead of downloading Chrome during npm install
ENV PUPPETEER_SKIP_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium \
    NODE_ENV=production

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .

# Railway gives the port in $PORT (server.js already reads it)
EXPOSE 4010
CMD ["node", "server.js"]
