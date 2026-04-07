# Offline clone of vodabois.fi 2e Spells

This workspace contains an editable, static/offline clone of the AD&D 2e spells from vodabois.fi (https://vodabois.fi/2eSpells/).

What’s included
- `src/` — a lightweight editable HTML/CSS/JS version (vanilla) of the spells viewer.
- `react-app/` — a Vite + React app that loads the JSON spell assets from `react-app/public/assets` and can be built statically.

Credits
- Spell data originally provided by vodabois.fi (https://vodabois.fi/2eSpells/) — this repository contains a mirrored copy for offline use. Please credit and respect the original site when using or publishing data.

Running locally (React)

1. Start dev server:

```bash
npm install
npm run dev
```

2. Build for production:

```bash
npm run build
npm run preview
```

Running the simple `src/` version

```bash
bash scripts/copy_assets.sh
python3 -m http.server --directory src 8000
# then open http://localhost:8000
```

License & notes
- This mirror is provided for convenience and offline editing. Give appropriate credit to vodabois.fi for the original data. Do not republish the data without checking the original site's terms.
