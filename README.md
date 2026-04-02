# vibe-coding

Project backend menggunakan ElysiaJS, Drizzle ORM, dan MariaDB.

## Stack
- **Runtime**: Bun
- **Framework**: ElysiaJS
- **ORM**: Drizzle ORM
- **Database**: MariaDB

## Instalasi Dependensi
```bash
bun install
```

## Konfigurasi Environment
Buat file `.env` di root project dengan isi:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=vibe_coding_db
```

## Database Migration
Lakukan sinkronisasi skema database dengan:
```bash
# Generate migration
bun db:generate

# Push schema ke database
bun db:push
```

## Running Server
Jalankan server dalam mode development:
```bash
bun dev
```

Server akan berjalan di `http://localhost:3000`.

## Endpoints
- `GET /`: Health check.
- `GET /ping`: Pong response.
- `GET /users`: List all users.
- `POST /users`: Create a new user.
