# Book Store API (Nest.js)

REST API для книжного магазина на Nest.js с PostgreSQL.

> Изначальная идея взята с Telegram-канала [@mcodeg](https://t.me/mcodeg)

## Стек технологий

- Node.js (TypeScript)
- Nest.js
- PostgreSQL
- PrismaORM
- JWT аутентификация

## Структура проекта

```
js-api/
├── src/
│   ├── auth/                           # Модуль авторизации
│   ├── authors/                        # Модуль авторов
│   ├── users/                          # Модуль пользователей
│   ├── orders/                         # Модуль заказов
│   ├── books/                          # Пример полной структуры модуля (Книги)
│   │   ├── dto/                        # DTO (Аналог schemas.py)
│   │   │   ├── create-book.dto.ts
│   │   │   ├── filter-book.dto.ts
│   │   │   └── update-book.dto.ts
│   │   ├── books.controller.ts         # Маршруты (Аналог routers/books.py)
│   │   ├── books.module.ts             # DI контейнер модуля
│   │   └── books.service.ts            # Логика и БД (Аналог crud.py)
│   ├── generated/                      # Сгенерированный Prisma Client
│   ├── prisma.service.ts               # Подключение к БД (Аналог database.py)
│   ├── main.ts                         # Точка входа (Аналог main.py)
│   └── app.module.ts                   # Главный модуль приложения
├── test/                               # E2E тесты
└── prisma/
    └── schema.prisma                   # Описание БД (Аналог models.py)

```

## Быстрый старт

### С Docker (рекомендуется)

```bash
# Клонировать репозиторий
git clone https://github.com/FORCOSS/Book-Store-API.git
cd Book-Store-API/js-api

# Создать .env файл
cp .env.example .env

# Запустить контейнеры
docker compose up --build
```

API будет доступен по адресу: http://localhost:3000

Swagger UI: http://localhost:3000/docs

### Локально (без Docker)

```bash
# Клонировать репозиторий
git clone https://github.com/FORCOSS/Book-Store-API.git
cd Book-Store-API/js-api

# Установить зависимости
npm i

# Настроить переменные окружения
cp .env.example .env
# Отредактировать .env, указав DATABASE_URL для локальной PostgreSQL

# Синхронизировать БД со схемой
npx prisma db push

# Запустить сервер
npm run start:dev
```

## API Endpoints

### Аутентификация

| Метод | Endpoint | Описание |
|-------|----------|----------|
| POST | /auth/register | Регистрация пользователя |
| POST | /auth/login | Вход (получение JWT токена) |

### Книги

| Метод | Endpoint | Описание | Доступ |
|-------|----------|----------|--------|
| GET | /books | Список книг (пагинация, фильтрация) | Все |
| GET | /books/{id} | Информация о книге | Все |
| POST | /books | Добавить книгу | Admin |
| PATCH | /books/{id} | Обновить книгу | Admin |
| DELETE | /books/{id} | Удалить книгу | Admin |

### Авторы

| Метод | Endpoint | Описание | Доступ |
|-------|----------|----------|--------|
| GET | /authors | Список авторов | Все |
| GET | /authors/{id} | Автор с его книгами | Все |
| POST | /authors | Создать автора | Admin |

### Заказы

| Метод | Endpoint | Описание | Доступ |
|-------|----------|----------|--------|
| POST | /orders | Оформить заказ | Авторизованные |

## Примеры запросов

### Регистрация

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "user1", "email": "user@example.com", "password": "secret123"}'
```

### Вход

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "user1", "password": "secret123"}'
```

### Получение списка книг

```bash
curl http://localhost:3000/books?take=10&skip=0
```

### Создание заказа

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"book_id": 1, "quantity": 2}'
```

## Тестирование

```bash
# Отредактировать .env.test, указав DATABASE_URL для тестовой PostgreSQL

npm run test:e2e
```

## Полезные команды Prisma
```bash
# Открыть GUI для просмотра базы данных
npx prisma studio

# Создать новую миграцию (если меняли schema.prisma)
npx prisma migrate dev --name init

# Полный сброс базы данных (удаление всех данных)
npx prisma migrate reset
```

## Переменные окружения

| Переменная          | Описание | По умолчанию                                                   |
|---------------------|----------|----------------------------------------------------------------|
| DATABASE_URL        | URL подключения к PostgreSQL | postgresql://postgres:postgres@db:5432/bookstore?schema=public |
| SECRET_KEY          | Секретный ключ для JWT | dev-secret-key-change-me                                       |
| ALGORITHM           | Алгоритм JWT | HS256                                                          |
| ACCESS_TOKEN_EXPIRE | Время жизни токена | 30                                                             |