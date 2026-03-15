import { NextResponse } from 'next/server';
import sqlite from '@/db';

export async function GET() {
  const news = sqlite.prepare('SELECT * FROM news WHERE published = 1 ORDER BY published_at DESC').all();
  return NextResponse.json(news);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, excerpt, content, coverImage, slug } = body;
  
  const stmt = sqlite.prepare(`
    INSERT INTO news (title, excerpt, content, cover_image, slug, published, published_at)
    VALUES (?, ?, ?, ?, ?, 1, ?)
  `);
  
  const result = stmt.run(
    title, 
    excerpt, 
    content, 
    coverImage, 
    slug || title.toLowerCase().replace(/\s+/g, '-'),
    Date.now()
  );
  
  return NextResponse.json({ id: result.lastInsertRowid });
}
