# Mohana Priya – React Portfolio with Admin Panel

## 🚀 Quick Start

```bash
cd mohana-portfolio
npm install
npm start
```

Opens at **http://localhost:3000**

---

## ✨ Features

| Feature | Details |
|---|---|
| **Admin Panel** | Click the ⚙️ Admin button (bottom-right) to open |
| **Theme Colors** | Change accent, navbar gradient, background, card colors |
| **About Section** | Name, typewriter roles, bio, resume link, profile photo upload |
| **Skills** | Add/remove/edit skills with icon URLs (Frontend / Backend / Others) |
| **Experience** | Add/remove work experience with details |
| **Projects** | Upload project images, add tags, live & code links |
| **Education** | Add/remove education entries |
| **Certificates** | Upload certificate images with title & issuer |
| **Contact/Footer** | Email, phone, LinkedIn, GitHub, Instagram |
| **Persistent** | All changes saved to localStorage automatically |
| **Reset** | Reset to default data anytime |

---

## 📂 Structure

```
src/
├── App.jsx              # Root with portfolio/admin toggle
├── App.css              # All styles (CSS variables for theming)
├── defaultData.js       # Default portfolio content
├── index.js             # React entry point
├── context/
│   └── PortfolioContext.jsx  # Global state + localStorage
└── pages/
    ├── Portfolio.jsx    # Full portfolio UI
    └── AdminPanel.jsx   # Admin panel with all editors
```

---

## 🖼️ Adding Images

**Profile Photo:** Admin → About → Upload Image (or paste URL)

**Project Images:** Admin → Projects → each project has image upload

**Certificate Images:** Admin → Certificates → each cert has image upload

Supports: JPG, PNG, WebP, SVG — converted to base64 and stored locally.

---

## 🎨 Changing Colors

Admin → Colors & Theme → pick any color with the color picker or type a hex code.
Changes apply live when you click **Save Changes**.

---

## 🏗️ Build for Production

```bash
npm run build
```

Output in `build/` folder — deploy to Vercel, Netlify, GitHub Pages, etc.
