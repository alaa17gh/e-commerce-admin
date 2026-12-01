# 🛠️ E-commerce Admin Dashboard

An admin panel for managing an online store, built with **React, TypeScript, Tailwind CSS and Supabase**.

🔗 **Live demo:** https://alaa17gh.github.io/e-commerce-admin/ (login required)

## Features
- 🔐 Admin login with Supabase Auth (email + password)
- 🛡️ Protected routes: dashboard pages are only reachable after login
- 📦 Product management: add, edit and delete products stored in a Supabase database
- ⚙️ Store settings: change the store name and upload a logo (Supabase Storage)
- 📱 Responsive layout

## Tech stack
| | |
|---|---|
| UI | React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Supabase (Postgres database, Auth, Storage) |
| Routing | React Router |
| Build | Vite |

## Project structure
```
src/
├── components/   # Layout, ProtectedRoute
├── lib/          # Supabase client
└── pages/        # Login, Products, Settings
```

## Run locally
```bash
git clone https://github.com/alaa17gh/e-commerce-admin.git
cd e-commerce-admin
npm install
# create a .env file with your own Supabase project keys:
# VITE_SUPABASE_URL=...
# VITE_SUPABASE_ANON_KEY=...
npm run dev
```

---
Built by [Alaa Aljanaby](https://alaa17gh.github.io/Alaa-Portfolio) · [LinkedIn](https://www.linkedin.com/in/alaa-aljanaby)
