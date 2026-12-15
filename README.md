# Nathan A. Cruz Portfolio

Personal portfolio built with React, Vite, and Tailwind CSS. The Resume page presents experience in business data analysis, data quality, data governance, and cloud migration.

## Local development

Requires Node.js 22 or newer.

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
```

The generated site is written to `dist/`.

## GitHub Pages

The GitHub Actions workflow builds the site and publishes `dist/`. The optional MLB dashboard needs the public Supabase URL and anonymous key configured as repository variables named `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
