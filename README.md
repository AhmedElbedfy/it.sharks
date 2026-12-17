<p align="center">
  <img src="images/logo.png" alt="IT Sharks logo" width="120">
</p>

<h1 align="center">🦈 IT Sharks Community</h1>

<p align="center">
  <em>"We swim into the blue 'screen' ocean of death."</em><br>
  A community for IT professionals and students in Egypt.
</p>

<p align="center">
  <a href="https://ahmedelbedfy.github.io/it.sharks/"><strong>🌐 Visit the live site →</strong></a>
</p>

---

## 📌 About

**IT Sharks** brings together IT professionals and students across Egypt to connect, share knowledge, ask for help, and grow their skills together. This repository holds the community's **landing page**: a bilingual (English / العربية) static site that points members to the community's Discord server and Facebook group.

**Live site:** https://ahmedelbedfy.github.io/it.sharks/

## 🌊 Join the community

| Platform | What it's for | Status |
|---|---|---|
| 🎮 Discord Server | Real-time chat, questions and help | ✅ [Join Discord](https://discord.gg/fEx7JWyGPT) |
| 📘 Facebook Group | Community posts and discussions | ✅ [facebook.com/groups/it.sharks](https://www.facebook.com/groups/it.sharks) |
| 📢 WhatsApp Channel | Updates and announcements | ⛔ Closed for now |
| 💬 WhatsApp Community | Group chat | ⛔ Closed for now |

> Discord and the Facebook group are the only open ways to join right now. The WhatsApp channel and community chat are closed, and the site shows them as unavailable.

## ✨ Site features

- **Bilingual:** one-click switch between English and Arabic, with full right-to-left layout for Arabic.
- **Responsive:** works on phones, tablets and desktops.
- **Light and dark:** follows the visitor's system color scheme.
- **Accessible:** keyboard navigation, focus states, ARIA labels and reduced-motion support.
- **No build step:** plain HTML, CSS and JavaScript, with no frameworks or dependencies.

## 🗂️ Project structure

```text
it.sharks/
├── index.html     # Page markup, with data-en / data-ar text for both languages
├── style.css      # Design tokens, layout, light/dark themes, responsive rules
├── app.js         # Language switcher, animations, accessibility helpers
└── images/        # Logo and favicon
    ├── logo.png
    ├── logo2.png
    └── logo.ico
```

## 🛠️ Run it locally

The site is fully static, so any web server works:

```bash
git clone https://github.com/AhmedElbedfy/it.sharks.git
cd it.sharks
python3 -m http.server 8000
# then open http://localhost:8000
```

## ✏️ Editing text

Every translatable element carries both languages as attributes, and `app.js` swaps them when the language changes:

```html
<h2 data-en="Welcome to IT Sharks Egypt" data-ar="مرحباً بكم في مجتمع IT Sharks مصر">Welcome to IT Sharks Egypt</h2>
```

To change a line, edit both `data-en` and `data-ar` (and the default text inside the tag, which shows before the script runs).

## 🚀 Deployment

The site is published with **GitHub Pages** from the `main` branch root. Any push to `main` updates https://ahmedelbedfy.github.io/it.sharks/ within a minute or two.

---

<p align="center">© 2025 IT Sharks Community</p>
