# Production в Docker Compose

Требуются Docker Engine и Docker Compose v2.

Из корня репозитория:

```sh
cp .env.example .env
# Если .env уже существует, не копируйте поверх него — измените нужные значения.
docker compose up --build -d
```

Приложение: http://localhost:8080

```sh
docker compose ps
docker compose logs --tail=100 web
curl --fail http://localhost:8080/healthz
docker compose down
```

## Конфигурация

В `.env`:

```dotenv
# Доверенный сервер инстанса GREEN-API, без завершающего слеша.
GREEN_API_TARGET=https://api.green-api.com
HOST_IP=127.0.0.1
PORT=8080
```

`GREEN_API_TARGET` применяется при запуске контейнера, а не при сборке фронтенда.
После изменения выполните `docker compose up -d --force-recreate web`.
В браузере клиент всегда обращается к `/api`. Nginx удаляет префикс и проксирует запросы к GREEN-API.
Не указывайте токены в Dockerfile, Compose или аргументах сборки: пользователь вводит их в интерфейсе.
Файлы `.env`, локальные зависимости и сгенерированный SDK исключены из контекста сборки.
SDK генерируется внутри build-стадии. Финальный образ содержит Nginx и статические файлы, без Node.js.

## Публичное развёртывание

По умолчанию порт доступен только на loopback. Для доступа извне рекомендуется оставить эту настройку
и поставить перед приложением HTTPS reverse proxy (например, Caddy или Nginx).
Не передавайте реальные учётные данные через публичный HTTP.
`HOST_IP=0.0.0.0` открывает порт на всех интерфейсах — используйте только за надлежащим TLS-прокси/фаерволом.

Прокси `/api` не аутентифицирует пользователей и не ограничивает частоту запросов.
Для публичного доступа настройте эти ограничения на внешнем reverse proxy при необходимости.
Access log Nginx отключён, уровень error log — `crit`, поскольку URL GREEN-API содержат токены.
Проверяйте также настройки журналирования внешнего прокси.

## Проверка после сборки

```sh
docker compose config --quiet
docker compose up --build -d
curl --fail http://localhost:8080/healthz
curl --fail http://localhost:8080/
docker compose exec web nginx -t
```

Реальные API-запросы проверяются в интерфейсе с тестовым инстансом.
