import { NextResponse } from 'next/server';
import sqlite from '@/db';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, subject, message } = body;

  // Save to database
  const stmt = sqlite.prepare(`
    INSERT INTO contacts (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `);
  const result = stmt.run(name, email, subject, message);

  // Send email
  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.126.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER || 'gz0371@126.com',
        pass: process.env.SMTP_PASS || '',
      },
    });

    await transporter.sendMail({
      from: '"企业网站" <gz0371@126.com>',
      to: 'gz0371@126.com',
      replyTo: email,
      subject: `新留言: ${subject || '来自企业网站'}`,
      html: `
        <h3>收到新留言</h3>
        <p><strong>姓名:</strong> ${name}</p>
        <p><strong>邮箱:</strong> ${email}</p>
        <p><strong>主题:</strong> ${subject || '无'}</p>
        <p><strong>留言内容:</strong></p>
        <p>${message}</p>
      `,
    });
  } catch (error) {
    console.error('Email error:', error);
  }

  return NextResponse.json({ success: true, id: result.lastInsertRowid });
}

export async function GET() {
  const contacts = sqlite.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all();
  return NextResponse.json(contacts);
}
