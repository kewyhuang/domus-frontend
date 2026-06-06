# ---- STAGE 1: Build ----
FROM node:22-alpine AS builder

WORKDIR /app

# Copia o package.json e instala dependências (camada de cache)
COPY package*.json .
RUN npm install

# Copia o código e compila
COPY . .
RUN npm run build

# ---- STAGE 2: Runtime ----
FROM node:22-alpine

WORKDIR /app

# Copia apenas o necessário do build
COPY --from=builder /app/dist/domus-frontend ./dist/domus-frontend
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 4000

CMD ["node", "dist/domus-frontend/server/server.mjs"]