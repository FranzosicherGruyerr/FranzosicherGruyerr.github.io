# Portfolio — Site personnel (Astro, FR / EN)

Site personnel bilingue (français / anglais) conçu avec **Astro** : thème **noir OLED** avec lignes **rouge éminence** et accents techniques **cyan**, gestion de contenu par fichiers **YAML**, bloc **GitHub interactif**, et déploiement 100 % gratuit sur **GitHub Pages**.

---

## Démarrer en local

```bash
npm install
npm run dev
```

Le site est accessible en direct sur `http://localhost:4321` (FR) et `http://localhost:4321/en/` (EN).

Pour tester la compilation finale :

```bash
npm run build
npm run preview
```

---

## Personnaliser tes informations

Tout est centralisé dans **`src/data/site.ts`** :
- `name` / `brandMark` : ton nom et ton monogramme dans la barre de navigation.
- `githubUsername` : ton pseudo GitHub (dès qu'il est renseigné, la section **GitHub en direct** affiche automatiquement ton profil, la répartition de tes langages et tes dépôts publics).
- `email`, `linkedinUrl`, `githubUrl` : tes liens de contact.
- `cvPath` : place ton CV PDF dans `public/cv.pdf`, puis mets `cvPath: '/cv.pdf'`.

---

## Ajouter une expérience

Crée simplement un nouveau fichier `.yaml` dans **`src/content/experiences/`** (tu peux dupliquer `01-exemple-alternance.yaml`) :

```yaml
order: 1
organization: "Nom de l'entreprise ou école"

date:
  fr: "2025 — Présent"
  en: "2025 — Present"

title:
  fr: "Apprenti Ingénieur"
  en: "Engineering Apprentice"

context:
  fr: "Alternance"
  en: "Apprenticeship"

description:
  fr: "Description courte de ta mission."
  en: "Short description of your role."

highlights:
  fr:
    - "Réalisation clé 1"
  en:
    - "Key achievement 1"

languages:
  - "Python"
  - "C"

technologies:
  - "Git"
  - "Linux"

images: []
```

---

## Ajouter un projet (ou mini-outil)

Crée un nouveau fichier `.yaml` dans **`src/content/projects/`** (ex. `mon-projet.yaml`). Sa page dédiée est générée automatiquement sur `/projects/mon-projet/` et `/en/projects/mon-projet/` :

```yaml
order: 1
featured: true

date:
  fr: "2026"
  en: "2026"

title:
  fr: "Nom du projet"
  en: "Project name"

context:
  fr: "Mini-outil"
  en: "Mini-tool"

summary:
  fr: "Résumé court affiché sur la carte."
  en: "Short summary shown on the card."

description:
  fr: "Description détaillée affichée sur la fiche du projet."
  en: "Detailed description shown on the project page."

languages:
  - "TypeScript"

technologies:
  - "GitHub Pages"

# Images facultatives (place-les dans public/images/ puis mets ["/images/capture.png"])
# Laisse [] pour une carte épurée sans zone d'image.
images: []

links:
  github: "https://github.com/ton-pseudo/ton-repo"
  demo: "https://ton-pseudo.github.io/ton-repo"
```

---

## Intégrer un dépôt GitHub automatiquement (sans fichier YAML)

1. Sur GitHub, ouvre le dépôt public que tu veux afficher sur ton site.
2. Clique sur la roue crantée à côté de **About** et ajoute le topic **`portfolio`** (configurable dans `src/data/site.ts` → `githubPortfolioTopic`).
3. Au prochain déploiement (automatique à chaque `git push` ou chaque matin à 05h00 UTC via GitHub Actions avec `GITHUB_TOKEN`), le projet apparaît automatiquement dans la section **Projets** avec sa propre fiche dédiée stylisée (étoiles, forks, licence, répartition des langages, lien de démo et bouton vers GitHub).

---

## Déployer gratuitement sur GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `ton-pseudo.github.io` pour une URL racine, ou `portfolio` pour `ton-pseudo.github.io/portfolio`).
2. Initialise Git dans ce dossier et pousse sur la branche `main` :
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/TON-DEPOT.git
   git push -u origin main
   ```
3. Sur GitHub, va dans **Settings → Pages → Build and deployment → Source** et choisis **GitHub Actions**.
4. Le workflow `.github/workflows/deploy.yml` compile et publie automatiquement le site à chaque `git push`.
