# Chhotta Toofan — refreshed storefront + backend starter

A responsive HTML/CSS/JavaScript storefront and admin starter for a baby, kids and new-mothers shop.

## What's included
- Responsive storefront with Baby, Kids and New Mom collections
- Demo product catalogue and search/category filter
- Local shopping bag
- Checkout UI with COD fee of ₹50 (₹5,000 paise)
- Supabase Auth starter
- Admin page protected by a database role check
- PostgreSQL schema with Row Level Security
- Razorpay Edge Function placeholders (not live payment processing)

## Important: what is and is not live

This refreshed ZIP includes the supplied hero background video, a redesigned responsive storefront, demo product catalogue, search/category filters, and local shopping bag. Supabase product loading, authentication and the admin starter are wired to the project configuration. **The live backend cannot be activated from this ZIP alone**: you must add your own Supabase project URL and anon/publishable key in `config.js` and run `supabase/schema.sql`. No private credentials were included in the upload. The current checkout and Razorpay Edge Functions are intentionally placeholders; they do not create real orders or take payments. Do not accept customer payments until secure server-side order creation, price/stock validation, payment verification and webhook handling have been implemented and tested.

## 1. Run the demo locally
The easiest route is VS Code + the Live Server extension:
1. Unzip this folder.
2. Copy `config.example.js` to `config.js`.
3. Open the folder in VS Code.
4. Right-click `index.html` → Open with Live Server.

Without Supabase credentials, the storefront uses sample products. Account/admin/backend actions remain disabled.

## 2. Create Supabase backend
1. Create a project at https://supabase.com/
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and publishable/anon key.
4. Put those values into `config.js` (copied from `config.example.js`).
5. In Authentication settings, configure your site URL and email confirmation settings.
6. Create your own account from `account.html`.
7. In SQL Editor, find your user UUID in Authentication → Users, then run:
   `update public.profiles set role='admin' where id='YOUR_AUTH_USER_UUID';`
8. Sign in and open `admin.html`.

Never put the Supabase service_role key in `config.js` or any browser JavaScript. Never let public signup choose its own admin role.

## 3. Important launch work still required
This is a starter project, not a production-ready store. Before accepting real orders:
- Implement a server-side order creation function. It must fetch product prices and stock from the database, calculate totals itself, apply the ₹50 COD fee only for COD, and decrement/reserve stock safely in a database transaction.
- Add server-side validation for phone, PIN code, shipping eligibility, quantity limits and product availability.
- Implement Razorpay order creation on the server and verify payment signatures/webhooks. Never trust a “payment successful” message from the browser.
- For COD, create the order server-side and record payment as pending/unpaid.
- Add order confirmation email/SMS, shipping provider integration, cancellation/refund flows and customer order history.
- Configure product image storage, backups, monitoring, privacy policy, terms, shipping/return policy and customer support details.
- Test RLS policies with customer and admin accounts before launch.

## 4. COD rule
The UI displays ₹50 extra for Cash on Delivery. The database stores `cod_fee_paise` and constrains it to 0 or 5000. The final order total must be calculated and written by a trusted server/database function, never by the browser. This starter intentionally does not create real orders yet.

## 5. Suggested next development milestones
1. Connect Supabase and create admin login.
2. Add product CRUD, product images, sizes/colours and stock.
3. Build secure server-side checkout/order creation.
4. Add Razorpay payment creation + webhook verification.
5. Add order status updates, shipping integration and customer order history.
6. Test on mobile and desktop, then deploy using HTTPS hosting.

## Project structure
- `index.html`, `styles.css`, `app.js`: storefront
- `cart.html`, `cart.js`: shopping bag
- `checkout.html`, `checkout.js`: checkout preview
- `account.html`, `account.js`: customer sign-in/sign-up starter
- `admin.html`, `admin.js`: role-protected admin starter
- `supabase/schema.sql`: database schema and RLS
- `supabase/functions/`: secure payment integration starting points

## Demo kids catalogue added
The storefront includes sample listings for girls' clothing, boys' clothing, kids' water bottles, building blocks, puzzles, board games, activity toys and soft toys. Product cards use externally hosted reference photos and sample prices for demonstration only. Internet access is required to load these photos. Before public/commercial launch, replace the demo photos with images you own or have permission to use, and replace sample prices, descriptions and stock with your actual product details.

The products table includes an optional `subcategory` field for the storefront filters. The included ALTER TABLE statement also adds this field when the original schema has already been run.


## Complete demo shopping catalogue added
The storefront now includes demo categories for:
- Baby care: diapers, newborn diaper pants, baby wipes and diaper rash cream
- Kids: girls' and boys' clothing, water bottles, kids skincare, games, blocks, puzzles, activity toys and soft toys
- Mom shopping: everyday clothing, maternity and nursing wear, skincare, bath and personal care

All catalogue prices, descriptions and photos are illustrative demo content. Some images are externally hosted and need an internet connection. Product photos may be generic category references, not exact purchasable products. Replace them with your own licensed product photos, verified descriptions, actual prices, stock and age/safety details before taking real orders. For skincare and baby-care products, verify ingredients, age suitability, manufacturer information and applicable regulations before listing or selling.


## Hero background video
The uploaded video is included at `assets/chhotta-toofan-hero.mp4`. The hero uses muted autoplay, looping and `playsinline`; some mobile browsers may still pause autoplay until the user interacts. A poster/fallback colour remains behind the video.
