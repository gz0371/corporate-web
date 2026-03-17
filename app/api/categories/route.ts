import { NextResponse } from 'next/server';
import sqlite from '@/db';

export async function GET() {
  const categories = sqlite.prepare('SELECT * FROM categories ORDER BY name ASC').all();
  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name } = body;
  
  if (!name) {
    return NextResponse.json({ error: '分类名称不能为空' }, { status: 400 });
  }
  
  const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  
  try {
    const stmt = sqlite.prepare(`
      INSERT INTO categories (name, slug, created_at)
      VALUES (?, ?, ?)
    `);
    
    const result = stmt.run(name, slug, Date.now());
    
    return NextResponse.json({ 
      id: result.lastInsertRowid, 
      name, 
      slug 
    });
  } catch (error: any) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return NextResponse.json({ error: '分类已存在' }, { status: 400 });
    }
    return NextResponse.json({ error: '创建分类失败' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  if (!id) {
    return NextResponse.json({ error: '缺少分类ID' }, { status: 400 });
  }
  
  try {
    // Set products with this category to null
    sqlite.prepare('UPDATE products SET category = NULL WHERE category = (SELECT name FROM categories WHERE id = ?)').run(id);
    sqlite.prepare('DELETE FROM categories WHERE id = ?').run(id);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: '删除分类失败' }, { status: 500 });
  }
}
