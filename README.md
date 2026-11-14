<h1 align="center"><b>Felizardo Lázaro Matola</b></h1>

<p align="center"><b>Portfolio website</b> &mdash; Full Stack Developer based in Mozambique</p>

<p align="center">
  <a href="https://felizardolmatola.github.io/portfolio/">Live site</a> &middot;
  <a href="https://github.com/felizardolmatola">GitHub</a> &middot;
  <a href="https://www.linkedin.com/in/felizardo-matola/">LinkedIn</a>
</p>

---

## About

A single-page personal portfolio built with plain HTML, CSS and JavaScript, with no build step and no framework dependencies. It presents who I am, the technologies I work with, selected projects and a live contact card.

## Features

- Sections for home, about, technologies, experience, projects and contact, switched through hash-based navigation
- Typewriter intro with a staged build animation, and a 3D tilt effect on the headline that follows the pointer
- Portuguese and English language toggle
- Contact card with local time, current weather (Open-Meteo API), availability status and an embedded OpenStreetMap map
- Responsive layout with a mobile menu, safe-area support and `prefers-reduced-motion` handling
- Accessible markup: semantic landmarks, ARIA labels and visible focus states

## Technologies

### Languages

<table><tr><td align="center" width="110"><img src="assets/icons/javascript.svg" width="40" height="40" alt="JavaScript"><br>JavaScript</td><td align="center" width="110"><img src="assets/icons/typescript.svg" width="40" height="40" alt="TypeScript"><br>TypeScript</td><td align="center" width="110"><img src="assets/icons/python.svg" width="40" height="40" alt="Python"><br>Python</td><td align="center" width="110"><img src="assets/icons/html5.svg" width="40" height="40" alt="HTML5"><br>HTML5</td><td align="center" width="110"><img src="assets/icons/css3.svg" width="40" height="40" alt="CSS3"><br>CSS3</td></tr></table>

### Front-end

<table><tr><td align="center" width="110"><img src="assets/icons/react.svg" width="40" height="40" alt="React"><br>React</td><td align="center" width="110"><img src="assets/icons/angular.svg" width="40" height="40" alt="Angular"><br>Angular</td><td align="center" width="110"><img src="assets/icons/tailwindcss.svg" width="40" height="40" alt="Tailwind CSS"><br>Tailwind CSS</td><td align="center" width="110"><img src="assets/icons/vite.svg" width="40" height="40" alt="Vite"><br>Vite</td></tr></table>

### Back-end

<table><tr><td align="center" width="110"><img src="assets/icons/nodejs.svg" width="40" height="40" alt="Node.js"><br>Node.js</td><td align="center" width="110"><img src="assets/icons/express.svg" width="40" height="40" alt="Express"><br>Express</td><td align="center" width="110"><img src="assets/icons/firebase.svg" width="40" height="40" alt="Firebase"><br>Firebase</td><td align="center" width="110"><img src="assets/icons/supabase.svg" width="40" height="40" alt="Supabase"><br>Supabase</td></tr></table>

### Databases

<table><tr><td align="center" width="110"><img src="assets/icons/postgresql.svg" width="40" height="40" alt="PostgreSQL"><br>PostgreSQL</td></tr></table>

### Design

<table><tr><td align="center" width="110"><img src="assets/icons/figma.svg" width="40" height="40" alt="Figma"><br>Figma</td></tr></table>

### Tools

<table><tr><td align="center" width="110"><img src="assets/icons/git.svg" width="40" height="40" alt="Git"><br>Git</td><td align="center" width="110"><img src="assets/icons/github.svg" width="40" height="40" alt="GitHub"><br>GitHub</td><td align="center" width="110"><img src="assets/icons/vscode.svg" width="40" height="40" alt="VS Code"><br>VS Code</td></tr></table>

## Project structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── router.js        # hash-based section navigation
│   ├── ui.js            # mobile menu, headline tilt, card hover effect
│   ├── animations.js    # typewriter intro and scroll build animations
│   ├── contact.js       # clock, weather, availability, copy buttons, card
│   └── i18n.js          # Portuguese / English toggle
├── assets/
│   ├── img/             # profile image
│   ├── icons/           # technology icons (SVG)
│   └── cv/              # place the CV PDF here
├── LICENSE
└── README.md
```

## Running locally

No installation is required. Clone the repository and open `index.html` in a browser, or serve the folder with any static server:

```bash
git clone https://github.com/felizardolmatola/portfolio.git
cd portfolio
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

The site is static and can be published with GitHub Pages:

1. Push the repository to GitHub.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then save.
4. The site will be available at `https://<username>.github.io/<repository>/`.

## Customization

- Text content and links: `index.html`
- Translations (Portuguese to English): the dictionary at the top of `js/i18n.js`
- Colors, typography and layout: `css/style.css`
- Location, timezone and availability hours: the configuration block at the top of `js/contact.js`
- CV: `assets/cv/` holds `Felizardo-Matola-CV-PT.pdf` and `Felizardo-Matola-CV-EN.pdf`; the download button picks one based on the page language

## License

Released under the [MIT License](LICENSE).
