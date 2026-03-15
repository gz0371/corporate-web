import { NextResponse } from 'next/server';
import sqlite from '@/db';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;

  const user = sqlite.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;
  
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  // Set session cookie
  cookies().set('admin_session', Buffer.from(JSON.stringify({ id: user.id, email: user.email })).toString('base64'), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24, // 24 hours
  });

  return NextResponse.json({ success: true, email: user.email });
}

export async function GET() {
  const session = cookies().get('admin_session');
  if (!session) {
    return NextResponse.json({ authenticated: false });
  }
  
  try {
    const user = JSON.parse(Buffer.from(session.value, 'base64').toString());
    return NextResponse.json({ authenticated: true, email: user.email });
  } catch {
    return NextResponse.json({ authenticated: false });
  }
}

export async function DELETE() {
  cookies().delete('admin_session');
  return NextResponse.json({ success: true });
}
