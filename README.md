# Portfolio – Anis HARMEL
## Expert SIG & Géomatique | GIS & Geomatics Expert

Portfolio professionnel moderne, bilingue (FR/EN), avec back-office administrateur intégré.

---

## Structure du projet

```
portfolio/
├── index.html              # Page d'accueil
├── projects.html           # Bibliothèque de projets
├── about.html              # À propos
├── services.html           # Services professionnels
├── contact.html            # Contact
├── 404.html                # Page d'erreur
│
├── project/
│   └── index.html          # Fiche individuelle de projet
│                            # (URL: /project/?slug=nom-du-projet)
│
├── admin/
│   ├── index.html          # Connexion administrateur
│   ├── dashboard.html      # Tableau de bord
│   ├── projects.html       # Gestion des projets
│   ├── project-form.html   # Formulaire ajout/modification
│   ├── documents.html      # Gestion des documents
│   └── settings.html       # Paramètres et configuration
│
├── assets/
│   ├── css/
│   │   ├── main.css        # Styles principaux (portfolio public)
│   │   └── admin.css       # Styles du panneau admin
│   ├── js/
│   │   ├── config.js       # Configuration (Supabase, site info)
│   │   ├── i18n.js         # Système de traduction FR/EN
│   │   ├── supabase-client.js # Client API Supabase
│   │   └── utils.js        # Fonctions utilitaires
│   └── images/
│       └── favicon.svg
│
├── locales/
│   ├── fr.json             # Traductions françaises
│   └── en.json             # Traductions anglaises
│
├── data/
│   └── projects.json       # Données de projets (mode local)
│
├── public/
│   └── projects/           # Fichiers statiques des projets
│       └── [slug]/
│           ├── images/
│           ├── documents/
│           ├── data/
│           └── code/
│
└── supabase/
    ├── schema.sql          # Schéma de la base de données
    └── rls-policies.sql    # Politiques de sécurité RLS
```

---

## Démarrage rapide (mode local – sans Supabase)

1. Clonez ou téléchargez le projet
2. Ouvrez le dossier dans VS Code
3. Lancez un serveur local (Live Server, etc.)
4. Le site fonctionne immédiatement avec les données de `data/projects.json`

**Note :** En mode local, les projets sont lus depuis `data/projects.json`.
Le panneau admin est accessible mais les fonctionnalités d'écriture (création, upload) nécessitent Supabase.

---

## Ajouter un projet (mode local)

1. Ouvrez `data/projects.json`
2. Ajoutez un objet JSON en suivant le modèle existant :

```json
{
  "id": "unique-id",
  "slug": "nom-du-projet",
  "status": "published",
  "sort_order": 10,
  "title_fr": "Titre en français",
  "title_en": "Title in English",
  "description_fr": "Description courte en français.",
  "description_en": "Short description in English.",
  "cover_image": "/public/projects/nom-du-projet/images/cover.jpg",
  "category": "sig_pro",
  "client": "Nom du client",
  "location": "Ville, Pays",
  "date": "2024",
  "technologies": ["QGIS", "PostGIS", "Python"],
  "context_fr": "Contexte du projet...",
  "context_en": "Project context...",
  "missions_fr": "Missions réalisées...",
  "missions_en": "Missions performed...",
  "results_fr": ["Résultat 1", "Résultat 2"],
  "results_en": ["Result 1", "Result 2"],
  "gallery": ["/public/projects/nom-du-projet/images/img1.jpg"],
  "documents": [
    {
      "id": "doc1",
      "name": "Rapport technique.pdf",
      "description": "Rapport final du projet",
      "category": "reports",
      "type": "pdf",
      "size": 2457600,
      "date": "2024-01-01",
      "visibility": "public",
      "url": "/public/projects/nom-du-projet/documents/rapport.pdf"
    }
  ],
  "links": [
    { "label": "Démonstration", "url": "https://..." }
  ]
}
```

3. Créez le dossier correspondant dans `/public/projects/nom-du-projet/`
4. Déposez-y les images et documents
5. Commitez et poussez sur GitHub

---

## Catégories disponibles

| Code         | Libellé FR                     |
|-------------|-------------------------------|
| `sig_pro`   | Projets SIG professionnels    |
| `onas`      | Projets ONAS                  |
| `freelance` | Missions freelance             |
| `websig`    | Applications Web SIG          |
| `qgis`      | QGIS & PyQGIS                 |
| `cartography` | Cartographie & Analyse spatiale |
| `hydraulic` | Hydraulique & Aménagement     |
| `personal`  | Projets personnels             |

---

## Catégories de documents

| Code       | Description               |
|-----------|--------------------------|
| `reports` | Rapports et documents     |
| `geodata` | Données géographiques     |
| `maps`    | Cartes et plans           |
| `apps`    | Applications et démos     |
| `code`    | Code source et scripts    |
| `other`   | Autres ressources         |

---

## Configuration du site

Éditez `assets/js/config.js` pour personnaliser :
- Email de contact
- URL LinkedIn
- URL Upwork
- URL du CV
- Configuration Supabase

---

## Publication sur GitHub Pages

1. Créez un dépôt GitHub
2. Poussez le contenu du dossier `portfolio/` à la racine
3. Dans Settings > Pages : Source = main, root
4. Le site sera disponible sur `https://[username].github.io/[repo]/`

Le fichier `.nojekyll` est déjà présent pour désactiver le traitement Jekyll.

---

## Configuration Supabase (optionnelle)

Consultez `GUIDE-ADMIN.md` pour le guide complet d'installation.

---

## Statuts des projets

| Statut      | Comportement                          |
|------------|--------------------------------------|
| `published` | Visible publiquement                 |
| `draft`     | Brouillon – visible admin seulement  |
| `archived`  | Archivé – masqué partout             |

---

## Limitations importantes

- **GitHub Pages** : hébergement statique uniquement. Pas de PHP, Node.js, etc.
- **Upload de fichiers** : nécessite Supabase Storage ou un service externe
- **Formulaire de contact** : nécessite Formspree ou Supabase (voir config)
- **Taille des fichiers** : respectez les limites GitHub (100 MB par fichier, 1 GB par dépôt)
- **Données confidentielles** : ne commitez jamais des données sensibles sur GitHub

---

© Anis HARMEL – Portfolio professionnel SIG & Géomatique
