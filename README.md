#  Find — Apple-Inspired Lost & Found Board

A premium, commercial-grade Lost & Found web application inspired by Apple's design philosophy (Apple.com, Apple Find My, iCloud, and Apple Store).

---

## ✦ Key Highlights & Design Philosophy

- **Apple Visual Language:** 
  - Precision color tokens: `#F5F5F7` primary background, `#FFFFFF` cards, `#1D1D1F` expressive typography, `#86868B` subtle subtext, `#0071E3` signature accent blue, and `#D2D2D7` hairline borders.
  - Distinctive soft red (`#FEF2F2` / `#B91C1C`) for **Lost** items and soft green (`#F0FDF4` / `#15803D`) for **Found** items.
  - Native typography hierarchy with Inter, SF Pro-inspired weights, and generous Apple whitespace.
- **Interactive Find My Radar:**
  - Real-time animated radar sweep simulating Bluetooth Low Energy (BLE), encrypted AirTag beacon pings, and proximity estimation.
  - Live interactive node selection, distance measurement, and radar telemetry HUD.
- **Zero-Knowledge Ownership Challenge:**
  - Secret verification questions prevent fraudulent claims. Claimants must provide proof before sensitive contact details or physical vaults are unlocked.
- **Dual Storage Engine (Supabase + Local Fallback):**
  - Seamlessly integrates with Supabase PostgreSQL backend.
  - Gracefully falls back to high-fidelity local persistence with rich pre-seeded realistic items so reviewers can experience all features out-of-the-box without manual database setup.
- **Full Workflow Capabilities:**
  - Multi-step reporting wizard for Lost and Found items.
  - Photo gallery with preset high-res photography and custom image URL support.
  - Status progression tracking: `Reported` → `Signal Logged` → `Claim In Progress` → `Reunited`.
  - Filter by Lost, Found, Category, Keyword, Status, and Bounty Rewards.
  - Personal tracking dashboard ("My Reports").

---

## 🛠 Technology Stack

- **Frontend:** React.js 18, Vite 6, Tailwind CSS 3.4
- **Icons:** Lucide React
- **Animations:** Framer Motion & Apple CSS keyframe transforms
- **Celebrations:** Canvas Confetti
- **Database & Backend:** Supabase (`@supabase/supabase-js`)
- **Hosting Configuration:** Vercel (`vercel.json` SPA rewrites)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```

---

## 🗄 Supabase Setup (Optional)

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor** and execute the contents of [`supabase/schema.sql`](./supabase/schema.sql).
3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Fill in your project credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
*Note: If no Supabase environment variables are provided, the application runs automatically using its built-in local persistence engine with full functionality.*

---

## 🌐 Deploy to Vercel

1. Push this repository to GitHub.
2. In [Vercel](https://vercel.com), click **Add New Project** and import your repository.
3. Keep the default settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. If using Supabase, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Environment Variables.
5. Click **Deploy**.

---

## 📄 License
MIT License. Inspired by Apple's human interface guidelines.
