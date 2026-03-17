import { NextResponse } from 'next/server';
import sqlite from '@/db';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id);
  const product = sqlite.prepare('SELECT * FROM products WHERE id = ?').get(id);
  
  if (!product) {
    return NextResponse.json({ error: '产品不存在' }, { status: 404 });
  }
  
  return NextResponse.json(product);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id);
  const body = await request.json();
  const { title, description, content, price, category, imageUrl, published } = body;
  
  const stmt = sqlite.prepare(`
    UPDATE products 
    SET title = ?, description = ?, content = ?, price = ?, category = ?, image_url = ?, published = ?, updated_at = ?
    WHERE id = ?
  `);
  
  stmt.run(
    title, 
    description, 
    content, 
    price, 
    category, 
    imageUrl, 
    published !== undefined ? (published ? 1 : 0) : 1,
    Date.now(),
    id
  );
  
  return NextResponse.json({ success: true });
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id);
  
  try {
    sqlite.prepare('DELETE FROM products WHERE id = ?').run(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: '删除失败' }, { status: 500 });
  }
}
