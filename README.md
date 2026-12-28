# Noir & Co — Midnight Fudge

Next.js + Neon PostgreSQL ordering website. The original homepage HTML, typography, layout, video reel and CSS are retained. Existing homepage calls-to-action now link to the new menu/cart ordering flow.

## Features implemented
- Original homepage preserved in `public/noir-original.html`.
- Menu reads available products from Neon (`GET /api/products`).
- Cart persists in the browser and supports quantity changes.
- Online order form stores customer/order/order-item records in Neon.
- WhatsApp order creates a pre-filled message from the cart.
- Server recalculates product prices; client-submitted prices are not trusted.
- Order and order-item insertion is atomic in one SQL statement.

## Setup
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `DATABASE_URL` to the Neon pooled connection string (hostname should include `-pooler`).
5. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the business WhatsApp number in international format, digits only.
6. Run `npm run dev` and open `http://localhost:3000`.

## Database
The Neon project `noir-co-midnight-fudge` was created and the tables/indexes in `db/schema.sql` were applied. The products table is intentionally empty until the owner provides the real menu, descriptions and prices. No sample products or prices were invented.

## Order behavior
- Online checkout saves a pending order; this version does not charge a card/UPI payment. The business must contact the customer to confirm delivery and payment.
- WhatsApp ordering opens a pre-filled order message. The customer sends it to the configured business number; it is not automatically saved to the database unless an online checkout is submitted separately.

## Deploy to Vercel
Push this folder to GitHub, import the repository in Vercel, and set `DATABASE_URL` and `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel Project Settings → Environment Variables. Deploy. Never commit `.env.local` or expose the Neon connection string.

## Important next setup items
- Add the real product catalogue and prices to `products`.
- Set the business WhatsApp number.
- Decide whether online payments are required (Razorpay/UPI gateway integration requires merchant credentials).
- Add authenticated admin access before exposing product/order management tools.
