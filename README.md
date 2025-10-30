# LIRYGAMES – CMS con Backend (Next.js 14)

Admin en `/admin` (usa `ADMIN_KEY`). Almacenamiento local JSON y Supabase opcional.

## Dev
```
cp .env.example .env
npm install
npm run dev
```

## Producción (Vercel)
- Setea `ADMIN_KEY`.
- (Opcional) `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_TABLE` para persistir.
