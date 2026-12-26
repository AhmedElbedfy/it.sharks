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

<p align="center">
  <img src="images/share.png" alt="IT Sharks Community preview" width="640">
</p>

---

## 📌 About

**IT Sharks** brings IT professionals and students across Egypt together to ask questions, share what they know and solve tech problems as a team. This repository holds the community's **landing page**: a bilingual (English / العربية) static site that introduces the community, shows the team, and points members to the Discord server and Facebook group.

**Live site:** https://ahmedelbedfy.github.io/it.sharks/

## 🌊 Join the community

| Platform | What it's for | Status |
|---|---|---|
| 🎮 Discord Server | Live chat, questions and help | ✅ [Join Discord](https://discord.gg/fEx7JWyGPT) |
| 📘 Facebook Group | Posts, discussions and news | ✅ [facebook.com/groups/it.sharks](https://www.facebook.com/groups/it.sharks) |
| 📢 WhatsApp Channel | Updates and announcements | ⛔ Closed for now |
| 💬 WhatsApp Community | Group chat | ⛔ Closed for now |

> Discord and the Facebook group are the only open ways to join right now. The WhatsApp channel and community chat are closed, and the site shows them as unavailable.

## 👥 Team

| Member | Role |
|---|---|
| Ahmed K. Elbedfy | Founder |
| Baher Sallam | System Admin |

### Add a team member

The team cards are built from the list in [`team.js`](team.js). To add someone, copy one block, paste it at the end of the list and change the values:

```js
{
    name: "New Member",
    role: { en: "Moderator", ar: "مشرف" },
    tags: ["Linux", "Help desk"],                       // optional
    photo: "images/team/new-member.webp",                // optional, square image; initials show without it
    links: { linkedin: "https://www.linkedin.com/in/..." }, // optional: linkedin, github, facebook, website
    accent: "violet"                                     // optional: blue, teal, violet, amber
}
```

Remember the comma between blocks. Add the member to the table above too.

## ✨ Site features

- **Fresh deep-ocean design:** animated shark, sonar rings and rising bubbles, glassy cards with a cursor-following glow and a light 3D tilt on hover.
- **Bilingual:** one-click switch between English and Arabic, with a full right-to-left layout. The choice is remembered, and `#ar` opens the Arabic version directly.
- **Team section:** cards built from a simple list, with initials avatars, optional photos and optional profile links.
- **Light and dark:** dark by default, light when the visitor's system uses light mode.
- **Fast:** no frameworks or web fonts; the hero image is a 20 KB WebP.
- **SEO and sharing:** description, canonical URL, Open Graph and Twitter cards with a share image, and Organization structured data.
- **Accessible:** skip link, keyboard focus styles, ARIA labels and reduced-motion support.

## 🗂️ Project structure

```text
it.sharks/
├── index.html     # Page markup, with data-en / data-ar text for both languages
├── style.css      # Theme, layout, animations and responsive rules
├── team.js        # The team list (edit this to add members)
├── app.js         # Language switch, team cards, scroll reveal and hover effects
└── images/
    ├── logo.png / logo2.png     # Logo on blue / transparent
    ├── shark.webp               # Hero image
    ├── logo.ico, favicon-32.png, apple-touch-icon.png, logo-64.png
    └── share.png                # 1200×630 link preview image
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
<h2 data-en="Meet the team" data-ar="تعرّف على الفريق">Meet the team</h2>
```

To change a line, edit both `data-en` and `data-ar` (and the default text inside the tag, which shows before the script runs).

## 🚀 Deployment

The site is published with **GitHub Pages** from the `main` branch root. Any push to `main` updates https://ahmedelbedfy.github.io/it.sharks/ within a minute or two.

---

<p align="center">© 2026 IT Sharks Community</p>

## Visitor stats

Visits are counted with **GoatCounter**, in the same dashboard as Ahmed's other sites (<https://ahmedelbedfy.goatcounter.com>), under the path `/it.sharks/`. One script tag sits at the end of `index.html`.

- **Privacy:** no cookies and no unique IDs are stored in the visitor's browser.
- **Bots:** GoatCounter ignores bots that say they are bots. A bot disguised as a normal browser can still be counted.
- **Outbound calls:** `https://gc.zgo.at/count.js` (script) and `https://ahmedelbedfy.goatcounter.com/count` (count). If a Content-Security-Policy is added, allow `script-src https://gc.zgo.at` and `connect-src`/`img-src https://ahmedelbedfy.goatcounter.com`.
- **Remove:** delete the GoatCounter script tag from `index.html`.

Visits are also counted by **Athar**, Ahmed's own cookie-less analytics app (<https://athar.ahmed-khaled-hussain.workers.dev>, sign in to see it), under the same path. The account script tag sits right after the GoatCounter tag.

- **Privacy:** no cookies, no unique IDs and no fingerprinting. The script only reads one local setting, `athar-ignore`, which stops counting in your own browser.
- **Outbound calls:** `https://athar.ahmed-khaled-hussain.workers.dev/a.js` (script) and `https://athar.ahmed-khaled-hussain.workers.dev/count` (count). If a Content-Security-Policy is added, allow `script-src` and `connect-src https://athar.ahmed-khaled-hussain.workers.dev`.
- **Remove:** delete the Athar script tag from `index.html`.
