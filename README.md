# Voucher Seat Assignment

A full-stack application for managing voucher seat assignments.

## Tech Stack

### Backend

* Node.js
* TypeScript
* Express.js
* Prisma ORM
* SQLite

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS

## Prerequisites

Make sure you have installed:

* Node.js (v22 or later recommended)
* pnpm
* Git

Check versions:

```bash
node -v
pnpm -v
```

## Installation

Clone the repository:

```bash
git clone https://github.com/mrizkyrn/voucher-seat-assignment.git
cd voucher-seat-assignment
```

### Backend Setup

Go to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
pnpm install
```

Create a `.env` file:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL="file:./prisma/vouchers.db"
```

Generate Prisma client:

```bash
pnpm prisma generate
```

Run database migration:

```bash
pnpm prisma migrate dev
```

Start the backend server:

```bash
pnpm dev
```

Backend will run at:

```
http://localhost:3000
```

### Frontend Setup

Open another terminal and go to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
pnpm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
pnpm dev
```

Frontend will run at:

```
http://localhost:5173
```

## Run With Docker

Make sure Docker and Docker Compose are installed.

From the root directory:

```bash
docker compose up -d --build
```

This will start:

* Backend: `http://localhost:3000`
* Frontend: `http://localhost:5173`

Stop containers:

```bash
docker compose down
```
