# The NonG website (React + Vite)

## Environment
Copy `.env.example` to `.env` and set your Supabase project URL and anon key.
These are used by the waitlist form.

## Run
npm install
npm run dev      # development
npm run build    # production build

## Images
Put images in `public/`. Paths are defined in `src/data/images.js`
(currently `public/logo.png`, used in the header, hero card, mission block and favicon).


## Legal pages
- `src/content/legal/*.md`: the text of each policy.
- `src/data/legalPages.js`: titles, URLs and dates. Update the date when you change a policy.
- `src/data/businessDetails.js`: legal entity, Grievance Officer, address and GSTIN. Rows set to `null` are hidden; fill them in before launch.

`npm run build` writes a real HTML file for each URL (for example `/privacy-policy/`), so no rewrite rules are needed.
