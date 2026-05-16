# URL Shortener API

Production-ready URL shortener backend built with:

- Node.js
- Express
- TypeScript
- PostgreSQL
- Prisma
- JWT
- Docker

## Setup

```bash
npm install
```

## Environment

Create `.env`

```env
DATABASE_URL=
JWT_SECRET=
PORT=5000
```

## Prisma

```bash
npx prisma generate
npx prisma migrate dev
```

## Run

```bash
npm run dev
```

## Docker

```bash
docker-compose up --build
```
