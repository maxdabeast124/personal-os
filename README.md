# personal-os

A dark-mode personal dashboard built with React + Vite, Tailwind CSS, and Supabase.

## Features

- WHOOP daily recovery snapshot + 7-day trend sparkline
- Daily checklist with live completion ring and Supabase write-back
- Assignment urgency board with color-coded due windows
- Food logger with USDA FoodData Central search and macro totals

## Tech Stack

- React 19 + Vite 7
- Tailwind CSS 3
- Supabase (`@supabase/supabase-js`)
- Recharts
- date-fns
- lucide-react

## Environment Variables

Create `.env` in project root:

```bash
VITE_SUPABASE_URL=https://bomjvvcyivzgqtunnqol.supabase.co
VITE_SUPABASE_ANON_KEY=...
VITE_USDA_API_KEY=...
```

## Supabase SQL (run in SQL Editor)

Use your SQL script, with these fixes applied:

- `ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;`
- `ALTER TABLE food_log ENABLE ROW LEVEL SECURITY;`

Then seed assignments:

```sql
INSERT INTO assignments (course, title, due_date, points, status) VALUES
  ('CS 101', 'Lab 3 — Sorting Algorithms', CURRENT_DATE + 1, 100, 'pending'),
  ('MATH 201', 'Problem Set 7', CURRENT_DATE + 3, 50, 'pending'),
  ('ENG 110', 'Essay Draft', CURRENT_DATE - 1, 75, 'in_progress');
```

## Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import project in Vercel as a Vite app.
3. Add environment variables in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_USDA_API_KEY`
4. Deploy.

## Notes

- All Supabase read/write operations are isolated in `src/hooks/*`.
- UI components never call Supabase directly.
- If `daily_checklist` column names differ, `useChecklist` performs key mapping from live rows.
