FROM node:26-alpine AS deps
WORKDIR /app

# Instalar pnpm
COPY --from=ghcr.io/pnpm/pnpm:12.29.0-alpine /opt/pnpm /opt/pnpm
RUN for bin in pnpm pn pnpx pnx; do ln -s "/opt/pnpm/$bin" "/usr/local/bin/$bin"; done

# Instalar dependencias
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --production --frozen-lockfile

FROM node:26-alpine AS prod
WORKDIR /app

# Copiar dependencias
COPY --from=deps /app/node_modules ./node_modules

# Copiar ficheros necesarios para ejecutar la aplicacion
COPY package.json ./
COPY src ./src

# node
USER 1000

ENV NODE_ENV=production

ENV PORT=3000
EXPOSE ${PORT}

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD ["sh", "-c", "wget -q --spider http://localhost:${PORT}/health || exit 1"]

CMD ["node", "src/server.js"]