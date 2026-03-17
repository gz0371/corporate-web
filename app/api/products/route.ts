import { NextResponse } from 'next/server';
import sqlite from '@/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const all = searchParams.get('all');
  
  let products;
  if (all === '1') {
    products = sqlite.prepare('SELECT * FROM products ORDER BY created_at DESC').all();
  } else {
    products = sqlite.prepare('SELECT * FROM products WHERE published = 1 ORDER BY created_at DESC').all();
  }
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description, content, price, category, imageUrl, slug } = body;
  
  const stmt = sqlite.prepare(`
    INSERT INTO products (title, description, content, price, category, image_url, slug, published)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1)
  `);
  
  const result = stmt.run(title, description, content, price, category, imageUrl, slug || title.toLowerCase().replace(/\s+/g, '-'));
  
  return NextResponse.json({ id: result.lastInsertRowid });
}
