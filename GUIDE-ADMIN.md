# Guide d'administration et de configuration
## Portfolio – Anis HARMEL

---

## 1. Configuration initiale de Supabase

### Étape 1 : Créer un compte et un projet Supabase

1. Allez sur [supabase.com](https://supabase.com) et créez un compte gratuit
2. Créez un nouveau projet (choisissez une région proche de vous, ex: `eu-west-1`)
3. Notez bien le **mot de passe de base de données** (vous en aurez besoin)
4. Attendez que le projet soit initialisé (~2 minutes)

### Étape 2 : Récupérer les clés API

1. Dans votre projet Supabase : **Settings > API**
2. Copiez :
   - **Project URL** : `https://xxxx.supabase.co`
   - **anon public key** : `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
3. **Ne copiez JAMAIS** la clé `service_role` dans le frontend

### Étape 3 : Configurer le portfolio

Ouvrez `assets/js/config.js` et remplacez les valeurs :

```javascript
supabase: {
  url:     'https://VOTRE-PROJET.supabase.co',   // ← Votre Project URL
  anonKey: 'eyJhbGc...',                          // ← Votre anon key
},
features: {
  useSupabase: true,   // ← Passez à true
  ...
}
```

---

## 2. Création du schéma de base de données

### Étape 1 : Ouvrir l'éditeur SQL

Dans Supabase : **SQL Editor > New Query**

### Étape 2 : Exécuter le schéma

1. Ouvrez le fichier `supabase/schema.sql`
2. Copiez son contenu
3. Collez-le dans l'éditeur SQL
4. Cliquez sur **Run**

Vérifiez que les tables `projects` et `project_documents` ont été créées dans **Table Editor**.

### Étape 3 : Appliquer les politiques RLS

1. Ouvrez le fichier `supabase/rls-policies.sql`
2. Copiez son contenu
3. Collez-le dans un **nouveau** éditeur SQL
4. Cliquez sur **Run**

Vérifiez dans **Table Editor > projects > RLS** que les politiques sont actives.

---

## 3. Configuration du stockage (Supabase Storage)

### Créer les buckets

Dans Supabase : **Storage > New Bucket**

#### Bucket "documents"
- **Name** : `documents`
- **Public bucket** : ✅ Activé (pour permettre les téléchargements publics)

#### Bucket "images"
- **Name** : `images`
- **Public bucket** : ✅ Activé (pour afficher les images)

### Configurer les politiques de stockage

Pour chaque bucket, dans **Storage > [bucket] > Policies** :

**Politique "Public read"** :
- Operation : `SELECT`
- Target roles : `anon`
- Policy definition : `true`

**Politique "Authenticated insert"** :
- Operation : `INSERT`
- Target roles : `authenticated`
- Policy definition : `true`

**Politique "Authenticated delete"** :
- Operation : `DELETE`
- Target roles : `authenticated`
- Policy definition : `true`

---

## 4. Création du compte administrateur

### Via le Dashboard Supabase (recommandé)

1. Dans Supabase : **Authentication > Users > Invite user**
2. Saisissez votre adresse e-mail
3. Cliquez sur **Send invitation**
4. Vérifiez votre e-mail et cliquez sur le lien d'invitation
5. Définissez votre mot de passe (12+ caractères, mixte)

### Points importants
- Un seul compte administrateur est prévu
- Ne partagez jamais vos identifiants
- Utilisez un mot de passe fort et unique
- Activez l'authentification à deux facteurs si possible

---

## 5. Accès au back-office

Accédez à : `https://[votre-domaine]/admin/`

### Première connexion
1. Saisissez votre adresse e-mail
2. Saisissez votre mot de passe
3. Vous serez redirigé vers le tableau de bord

### Que faire si vous perdez l'accès ?
1. Dans Supabase : **Authentication > Users**
2. Trouvez votre utilisateur
3. Cliquez sur **Reset password**
4. Vérifiez votre e-mail

---

## 6. Gestion des projets via le back-office

### Créer un nouveau projet
1. Admin > Gestion des projets > **Nouveau projet**
2. Remplissez le formulaire (titre obligatoire)
3. Choisissez le statut : **Brouillon** ou **Publié**
4. Enregistrez

### Uploader des documents
1. Ouvrez le formulaire du projet
2. Onglet **Documents**
3. Glissez-déposez vos fichiers ou cliquez sur "parcourir"
4. Les fichiers sont automatiquement uploadés sur Supabase Storage

### Publier/Dépublier un projet
- Dans la liste des projets, cliquez sur l'icône globe (publier) ou œil barré (dépublier)
- Ou, dans le formulaire du projet : **Statut > Publié / Brouillon**

---

## 7. Déploiement sur GitHub Pages

### Configuration initiale

1. Créez un dépôt GitHub (public ou privé)
2. Initialisez git dans le dossier `portfolio/` :
```bash
git init
git add .
git commit -m "Initial portfolio deploy"
git remote add origin https://github.com/[username]/[repo].git
git push -u origin main
```

3. Dans **GitHub > Settings > Pages** :
   - Source : **Deploy from a branch**
   - Branch : `main` / `/ (root)`
   - Cliquez sur **Save**

4. Votre site sera disponible sur `https://[username].github.io/[repo]/`

### Variables d'environnement (IMPORTANT)

**Ne mettez JAMAIS** votre clé `service_role` Supabase dans le code.

La clé `anon` dans `config.js` est **publique par conception** – elle est protégée par les politiques RLS.

Si vous souhaitez ne pas exposer même l'URL Supabase dans le code public :
- Utilisez GitHub Actions avec des secrets
- Ou acceptez que la clé anon soit visible (c'est son rôle)

### Mettre à jour le site
```bash
# Après avoir modifié les fichiers
git add .
git commit -m "Description de la modification"
git push
```
GitHub Pages se met à jour automatiquement en ~2-3 minutes.

---

## 8. Formulaire de contact

### Option 1 : Formspree (recommandé, gratuit)

1. Créez un compte sur [formspree.io](https://formspree.io)
2. Créez un nouveau formulaire
3. Copiez votre URL de formulaire (ex: `https://formspree.io/f/xxxx`)
4. Dans `config.js` :
```javascript
features: {
  contactForm: true,
  contactFormUrl: 'https://formspree.io/f/xxxx',
}
```

### Option 2 : Supabase Edge Function (avancé)

Consultez la documentation Supabase pour créer une Edge Function qui envoie un email.

### Option 3 : Lien mailto (par défaut)

Sans configuration, le formulaire ouvre le client email de l'utilisateur avec les données pré-remplies.

---

## 9. Sauvegarde et restauration

### Exporter les données Supabase

Dans Supabase : **Settings > Database > Backups**

Ou via SQL :
```sql
-- Exporter les projets
COPY projects TO '/tmp/projects_backup.csv' CSV HEADER;

-- Exporter les documents
COPY project_documents TO '/tmp/documents_backup.csv' CSV HEADER;
```

### Sauvegarder les fichiers

Les fichiers dans Supabase Storage peuvent être téléchargés via l'interface Dashboard ou via l'API.

Pensez à sauvegarder également les fichiers locaux dans `public/projects/`.

---

## 10. Limites et considérations

### GitHub Pages
- Hébergement statique uniquement
- Taille max par fichier : 100 MB
- Taille max du dépôt : 1 GB
- Pas de traitement côté serveur

### Supabase (plan gratuit)
- 500 MB de base de données
- 1 GB de stockage
- 50 000 utilisateurs authentifiés
- 2 GB de transfert/mois
- Projet mis en pause après 1 semaine d'inactivité

### Données confidentielles
- Ne commitez jamais de données sensibles sur GitHub
- Utilisez le champ `visibility: "private"` pour les documents confidentiels (avec Supabase)
- En mode local, ne placez pas de données confidentielles dans le dossier `public/`

---

## 11. Organisation des fichiers statiques

```
public/
  projects/
    [slug-projet]/
      images/
        cover.jpg          ← Image de couverture
        galerie-1.jpg      ← Images galerie
      documents/
        rapport.pdf        ← Documents professionnels
        note-technique.docx
      data/
        reseau.gpkg        ← Données géographiques
        points.geojson
      maps/
        carte-finale.pdf   ← Cartes exportées
      code/
        script.py          ← Scripts et code source
```

Référencez ces chemins dans `data/projects.json` :
```json
"cover_image": "/public/projects/mon-projet/images/cover.jpg",
"documents": [
  {
    "url": "/public/projects/mon-projet/documents/rapport.pdf",
    ...
  }
]
```

---

© Anis HARMEL – Guide d'administration du portfolio
