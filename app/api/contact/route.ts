import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (!name || !email || !message || name.length > 100 || email.length > 254 || message.length > 3000) {
      return NextResponse.json({ error: 'Enter a valid name, email and message.' }, { status: 400 });
    }
    await sql`INSERT INTO contact_messages (name, email, message) VALUES (${name}, ${email}, ${message})`;
    return NextResponse.json({ success: true, message: 'Your message has been received.' }, { status: 201 });
  } catch (error) {
    console.error('POST /api/contact failed:', error);
    return NextResponse.json({ error: 'Unable to submit your message.' }, { status: 500 });
  }
}
