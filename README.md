# Wellspring — PM Agency Dashboard

React + Vite + Tailwind web app for property managers to manage repairs, approvals, and payments.

## Project Structure

```
wellspring/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Navigation
│   │   ├── Dashboard.jsx        # Dashboard screen
│   │   ├── Approvals.jsx        # Work + Invoice approvals
│   │   ├── ActiveRepairs.jsx    # Repairs list (WIP)
│   │   ├── Schedule.jsx         # Schedule view (WIP)
│   │   ├── LogRepair.jsx        # Full-screen repair logging modal
│   │   ├── PropertyPreview.jsx  # Property details card
│   │   └── StatCard.jsx         # Stat card component
│   ├── styles/
│   │   └── index.css            # Tailwind + custom components
│   ├── App.jsx                  # Main app with routing
│   └── main.jsx                 # React entry point
├── index.html                   # HTML entry point
├── vite.config.js              # Vite config
├── tailwind.config.js          # Tailwind design tokens
├── postcss.config.js           # PostCSS config
└── package.json                # Dependencies

```

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Run dev server
```bash
npm run dev
```

Opens automatically at `http://localhost:5173`

### 3. Build for production
```bash
npm run build
```

Outputs to `dist/` — ready to deploy to Vercel/Netlify.

## Design Tokens

**Colors:**
- `charcoal` — `#1a1a1a` (primary text)
- `gold` — `#C9A84C` (primary action)
- `wellspring-green` — `#4caf7d` (success/completion)
- `warm-white` — `#F6F4EF` (background)

**Components:**
- `.btn-primary` — Gold hero button
- `.btn-secondary` — Charcoal outline button
- `.input-field` — Text/select/textarea
- `.approval-card` — Approval item
- `.property-card` — Property details

## Architecture

**Routing:** React Router
- `/` — Dashboard
- `/repairs` — Active Repairs (WIP)
- `/schedule` — Schedule (WIP)
- `/approvals` — Work + Invoice Approvals

**State:** React hooks (useState)
- LogRepair modal state in App.jsx
- Tab state in Approvals.jsx
- Form state in LogRepair.jsx

**Data:** Mock data embedded for now
- Properties (prop1–prop4)
- Work approvals
- Invoice approvals
- Repairs list

## Next Steps

1. **Connect Supabase** — Replace mock data with real data
2. **Implement Active Repairs & Schedule screens**
3. **Add approval handlers** — API calls instead of alerts
4. **Build messaging/notifications**
5. **Add approval logs/history**
6. **Deploy to Vercel**

## Notes

- **Modular design** — Each screen is its own component, easy to modify
- **Tailwind + custom CSS** — Design tokens in tailwind.config.js + component utils in index.css
- **No external UI libraries** — Pure React + Tailwind
- **Single source of truth** — All state at component level, can lift to Context/Zustand later if needed
