# PostgreSQL Database Setup Guide

This guide will help you connect your NestJS application to PostgreSQL.

## Prerequisites

- PostgreSQL installed and running on your system
- Node.js and npm installed

## Installation Done ✓

The following packages have been installed:
- `pg` - PostgreSQL client for Node.js
- `typeorm` - ORM framework
- `@nestjs/typeorm` - NestJS TypeORM integration
- `@nestjs/config` - NestJS configuration module
- `dotenv` - Environment variable loader

## Configuration Files Created

1. **`.env`** - Local environment variables (add to .gitignore, don't commit)
2. **`.env.example`** - Template for environment variables (commit to repo)
3. **`src/config/database.config.ts`** - Database configuration module

## Setup Steps

### 1. Install PostgreSQL

**Windows:**
- Download from https://www.postgresql.org/download/windows/
- Run the installer and follow the setup wizard
- Remember the password you set for the `postgres` user
- Default port is 5432

**Mac:**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 2. Create Database and User

Open PostgreSQL command line (psql) and run:

```sql
-- Create database
CREATE DATABASE receipts_db;

-- Verify the database was created
\l
```

Or use a GUI tool like pgAdmin4:
1. Install pgAdmin4
2. Right-click "Databases" → Create → Database
3. Name: `receipts_db`
4. Click Save

### 3. Update `.env` File

Edit the `.env` file in your project root with your PostgreSQL credentials:

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=your_postgres_password
DATABASE_NAME=receipts_db
PORT=3000
```

Replace `your_postgres_password` with the password you set during PostgreSQL installation.

### 4. Run Your Application

```bash
npm run start:dev
```

You should see output indicating the database connection was successful.

### 5. Test the Connection

Make a test API call:

```bash
curl http://localhost:3000/receipts
```

The application will:
- Automatically create the `receipts` table from the Receipt entity
- Sync your entities with the database (due to `synchronize: true`)

## What's Configured

- **Entity Syncing**: Tables are automatically created/updated from your TypeORM entities
- **Environment Variables**: Database credentials are loaded from `.env`
- **Connection Pooling**: Handled automatically by TypeORM
- **Logging**: Currently disabled (set `logging: true` in database.config.ts to debug)

## Database Schema

The `receipts` table will be created with the following columns:

```
receipts
├── receiptId (UUID, Primary Key)
├── issuedAt (Date/Timestamp)
├── name (Text)
└── price (Numeric)
```

## Troubleshooting

### Connection Failed Error
- Verify PostgreSQL is running: `psql -U postgres`
- Check DATABASE_HOST, DATABASE_PORT in `.env`
- Ensure database `receipts_db` exists
- Verify username/password credentials

### Table Not Created
- Check if `synchronize: true` in `database.config.ts`
- Verify entity decorators are correct in `Receipt` class
- Check application logs for errors

### Port Already in Use
- Change `PORT=3000` in `.env` to another port
- Or kill process: `lsof -ti:3000 | xargs kill -9` (Mac/Linux) or use Task Manager (Windows)

## Production Notes

For production:
1. Set `synchronize: false` in database.config.ts
2. Use database migrations instead of auto-sync
3. Use environment-specific `.env` files
4. Enable SSL for database connections
5. Use connection pooling with appropriate limits

## Next Steps

1. Add more entities as needed
2. Create repositories for type-safe database queries
3. Add migrations for database version control
4. Set up database backups
