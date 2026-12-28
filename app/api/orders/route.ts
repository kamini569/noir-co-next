import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
export const runtime = 'nodejs';
type OrderItemInput = { productId: number; quantity: number };
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const customerName = typeof body.customerName === 'string' ? body.customerName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const address = typeof body.address === 'string' ? body.address.trim() : '';
    const items = body.items as OrderItemInput[];
    if (!customerName || customerName.length > 120 || !phone || phone.length > 30 || !address || address.length > 1000 || !Array.isArray(items) || items.length === 0 || items.length > 30) {
      return NextResponse.json({ error: 'Valid customer details and order items are required.' }, { status: 400 });
    }
    if (items.some(item => !item || !Number.isSafeInteger(item.productId) || item.productId < 1 || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 50)) {
      return NextResponse.json({ error: 'Invalid order item.' }, { status: 400 });
    }
    // A single SQL statement writes the order and all line items atomically.
    const [order] = await sql`
      WITH item_input AS (
        SELECT * FROM jsonb_to_recordset(${JSON.stringify(items)}::jsonb)
          AS x("productId" BIGINT, quantity INTEGER)
      ), priced AS (
        SELECT p.id AS product_id, p.name, p.price_paise, i.quantity
        FROM item_input i JOIN products p ON p.id = i."productId"
        WHERE p.is_available = TRUE
      ), totals AS (
        SELECT COALESCE(SUM(price_paise * quantity), 0)::INTEGER AS total_paise FROM priced
      ), new_order AS (
        INSERT INTO orders (customer_name, phone, delivery_address, total_paise, status)
        SELECT ${customerName}, ${phone}, ${address}, totals.total_paise, 'pending'
        FROM totals
        WHERE (SELECT COUNT(*) FROM priced) = (SELECT COUNT(*) FROM item_input)
        RETURNING id, total_paise, status, created_at
      ), inserted_items AS (
        INSERT INTO order_items (order_id, product_id, product_name, unit_price_paise, quantity)
        SELECT new_order.id, priced.product_id, priced.name, priced.price_paise, priced.quantity
        FROM priced CROSS JOIN new_order RETURNING id
      )
      SELECT new_order.id, new_order.total_paise, new_order.status, new_order.created_at
      FROM new_order
    `;
    if (!order) return NextResponse.json({ error: 'One or more products are unavailable. Refresh your cart and try again.' }, { status: 400 });
    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (error) {
    console.error('POST /api/orders failed:', error);
    return NextResponse.json({ error: 'Unable to place your order.' }, { status: 500 });
  }
}
