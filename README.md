# Список задач (React + NestJS, TypeScript)

## Тема и коллекция
Коллекция задач `Task` с полями `id: string`, `title: string`.

- `GET /items` — получить список задач.
- `POST /items` — создать задачу. Тело: `{ "title": "..." }`. Ответ: `{ "id": "...", "title": "..." }`.
- Клиент обращается к `/api/items` (через proxy Vite).

## Источник каркаса
Каркас не использован, проект создан с нуля.

## Требования к окружению
- Node.js 18+
- npm 9+

## Установка и запуск

### Сервер (NestJS)
```bash
cd server
npm install
npm run start
