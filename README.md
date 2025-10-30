# NextCommerce (Final) - With MongoDB support

## Quick Start (Windows)

1. Extract the ZIP to a folder (preferably not Downloads). Example: `C:\Users\Barfa\Desktop\nextcommerce_final`
2. Copy `.env.example` to `.env` and fill `MONGODB_URI` and optionally change `ADMIN_KEY`.
   ```
   cp .env.example .env
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Seed the database (optional):
   ```bash
   npm run seed
   ```
   This will insert `data/products.json` into MongoDB.
5. Start development server:
   ```bash
   npm run dev
   ```
6. Open in browser: the terminal will show `Local: http://localhost:3001` (or 3000 if available).

## Notes
- Admin-protected routes expect header `x-admin-key` equal to `ADMIN_KEY` in server `.env`.
- `NEXT_PUBLIC_BASE_URL` is set to `http://localhost:3001` by default to match dev port if 3000 is busy.
- If port changes, update `.env` accordingly.

