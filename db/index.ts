import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import * as schema from './schema';

const sqlite = new Database('corporate.db');
export const db = drizzle(sqlite, { schema });

// Initialize tables
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT,
    price TEXT,
    category TEXT,
    image_url TEXT,
    published INTEGER DEFAULT 0,
    created_at INTEGER,
    updated_at INTEGER
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    created_at INTEGER
  );

  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    excerpt TEXT,
    content TEXT,
    cover_image TEXT,
    published INTEGER DEFAULT 0,
    published_at INTEGER,
    created_at INTEGER
  );

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'admin'
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    subject TEXT,
    message TEXT,
    created_at INTEGER
  );
`);

// Create default admin if not exists (only run on server start, not during build)
if (process.env.NEXT_RUNTIME === 'nodejs') {
  import('bcryptjs').then((bcrypt) => {
    try {
      const adminExists = sqlite.prepare('SELECT id FROM users WHERE email = ?').get('admin@company.com');
      if (!adminExists) {
        const hash = bcrypt.default.hashSync('admin123', 10);
        sqlite.prepare('INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)').run('admin@company.com', hash, 'admin');
        console.log('Default admin created: admin@company.com / admin123');
      }
    } catch (e) {
      // Ignore errors during build
    }
  });
}

export default sqlite;
