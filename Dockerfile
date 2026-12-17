FROM node:26-bookworm-slim AS dependencies
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund

FROM node:26-bookworm-slim AS runtime
ENV NODE_ENV=production
WORKDIR /app
RUN groupadd --system --gid 10001 tfn && useradd --system --uid 10001 --gid tfn --home-dir /app tfn
COPY --from=dependencies --chown=tfn:tfn /app/node_modules ./node_modules
COPY --chown=tfn:tfn package.json ./
COPY --chown=tfn:tfn server ./server
COPY --chown=tfn:tfn db ./db
COPY --chown=tfn:tfn scripts ./scripts
COPY --chown=tfn:tfn index.html app.js styles.css ./
USER 10001:10001
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD node -e "fetch('http://127.0.0.1:3000/api/v1/health/live').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server/index.js"]
