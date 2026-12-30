FROM node:24-bookworm-slim AS build
WORKDIR /app
RUN npm install --global vite-plus@1.12.0 pnpm@12.31.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .pnpmfile.cjs ./
RUN vp install --frozen-lockfile --ignore-scripts
COPY . .
RUN vp run api:generate && vp run build

FROM nginx:1.28-alpine AS production
RUN apk add --no-cache ca-certificates
ENV GREEN_API_TARGET=https://api.green-api.com
COPY docker/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
