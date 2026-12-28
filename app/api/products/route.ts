import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const products = await sql`
      SELECT id, name, slug, description, price_paise, image_url, category, is_available
      FROM products WHERE is_available = true ORDER BY created_at DESC
    `;
    return NextResponse.json({ products });
  } catch (error) {
    console.error('GET /api/products failed:', error);
    return NextResponse.json({ error: 'Unable to load products' }, { status: 500 });
  }
}
