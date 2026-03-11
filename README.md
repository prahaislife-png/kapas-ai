# Kapas.ai — Farm Intelligence

Satellite + AI farm risk reports for Indian banks, NBFCs and crop insurers.

## Stack
- **Next.js 14** (Pages Router)
- **Claude API** (via server-side API route — key never exposed to browser)
- **Leaflet** + **OpenStreetMap** (free map)
- **Nominatim** (free reverse geocoding)
- **Simulated satellite data** (replace with Farmonaut API later)

---

## Deploy to Vercel (5 minutes)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "initial kapas.ai mvp"
git remote add origin https://github.com/YOUR_USERNAME/kapas-ai.git
git push -u origin main
```

### 2. Import to Vercel
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repo
3. Framework: **Next.js** (auto-detected)
4. Click **Deploy** — it will fail on first try (missing env var), that's expected

### 3. Add Environment Variable
In Vercel → Project → Settings → Environment Variables:
```
ANTHROPIC_API_KEY = sk-ant-xxxxxxxxxxxxxxxxxx
```

### 4. Redeploy
Vercel → Deployments → Redeploy. Done.

---

## Run Locally

```bash
cp .env.local.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

npm install
npm run dev
# Open http://localhost:3000
```

---

## Project Structure

```
kapas-ai/
├── pages/
│   ├── index.js          # Main page
│   ├── _app.js           # CSS import
│   ├── _document.js      # HTML head / meta
│   └── api/
│       └── analyze.js    # Claude API proxy (server-side)
├── components/
│   ├── MapPanel.js       # Leaflet map (client-only)
│   ├── ProductPanel.js   # Homepage content + sample modals
│   ├── Report.js         # English bank report
│   ├── HindiReport.js    # Hindi farmer report modal
│   └── Ring.js           # SVG score ring
├── lib/
│   └── farmData.js       # Simulated data + risk calc + sample data
├── styles/
│   └── globals.css       # All styles
├── .env.local.example
├── next.config.js
└── package.json
```

---

## Roadmap — APIs to Add Later

| What | API | Cost |
|------|-----|------|
| Real NDVI / crop health | Farmonaut API | ~₹3–6/call |
| Real rainfall / temp | Open-Meteo | Free |
| Groundwater depth | India-WRIS | Free |
| Soil type | ISRIC SoilGrids | Free |
| Mandi prices | Agmarknet | Free |

To add Farmonaut: replace `simFarmData()` in `lib/farmData.js` with a real API call.

---

## Contact
hello@kapas.ai
