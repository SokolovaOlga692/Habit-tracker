# Запуск проекта «Трекер привычек»

## Требования
- Docker Engine 24+
- Docker Compose V2 (`docker compose version`)
- Git

## Шаги
1. Клонировать репозиторий:
   git clone <url>
   cd habit_tracker
2. Создать файл окружения:
   cp .env.example .env
   (при необходимости отредактировать DB_NAME, DB_USER, DB_PASSWORD, JWT_SECRET)
3. Собрать и запустить:
   docker compose up --build -d
4. Проверить статус:
   docker compose ps
   Все сервисы Up, db и app — healthy.
5. Открыть приложение:
   frontend — http://localhost:5173
   API/Swagger — http://localhost:8001/docs
6. Остановить:
   docker compose down          (данные БД сохраняются)
   docker compose down -v       (удалить volume с данными)

## Типичные проблемы
| Симптом | Причина | Решение |
|---|---|---|
| 404 на /api/... | Nginx не проксирует /api | Проверить location /api/ в nginx.conf |
| connection refused к db:5432 | Backend стартует раньше PostgreSQL | healthcheck + depends_on: service_healthy |
| port is already allocated | Порт занят | lsof -i :5173 / netstat -ano | findstr :5173, сменить внешний порт |
| warning про version | Устаревший атрибут | Удалить строку version: из docker-compose.yml |