# E-PNMLS

Gestion Intégrée des Ressources Humaines - Programme National Multisectoriel de Lutte contre le Sida

## 📋 Description

Le E-PNMLS est un intranet métier complet dédié à la gestion des ressources humaines, packagé en PWA installable et utilisable hors ligne pour les parcours déjà visités. Il offre notamment :

- 🔐 **Authentification** avec rôles et permissions granulaires
- 📄 **Gestion Documentaire (GED)** - Upload et archivage des documents
- 📋 **Workflow des Demandes** - Congés, absences, validations multi-niveaux
- 👥 **Gestion des Agents** - Profils, affectations, carrière, historique
- 📊 **Tableaux de Bord** - Un dashboard dédié par rôle (RH, SEN, SEP, SENA, CAF, Département…)
- 🕐 **Pointage** - Suivi des présences, y compris en mode hors ligne
- 📝 **Plan de Travail / Tâches** - Chaîne de validation configurable, import PTA (DOCX)
- ✉️ **Messagerie** - Boîte mail interne synchronisée (IMAP), forum, communiqués
- 📱 **PWA Offline-First** - Service Worker + IndexedDB, voir [OFFLINE_ARCHITECTURE.md](OFFLINE_ARCHITECTURE.md)

## 🧱 Stack technique

- **Backend** : Laravel 12 (PHP 8.2+), API REST sous `/api`, auth via Laravel Sanctum (cookie SPA + tokens `/api/mobile`)
- **Frontend** : Vue 3 (Composition API) + Vue Router + Pinia, buildé avec Vite 8
- **PWA** : `vite-plugin-pwa` / Workbox, IndexedDB pour le cache et la file de synchronisation offline
- **Base de données** : MySQL

## 🚀 Installation (développement local)

### Prérequis

- PHP 8.2+
- MySQL 8.0+
- Composer
- Node.js 18+ (requis pour builder le frontend Vue/Vite)

### Étapes d'installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/gabriel429/portailrh.pnmls.cd.git
   cd portailrh.pnmls.cd
   ```

2. **Installer les dépendances**
   ```bash
   composer install
   npm install
   ```

3. **Configurer l'environnement**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configurer la base de données** dans `.env` :
   ```env
   DB_DATABASE=portailrh_pnmls
   DB_USERNAME=root
   DB_PASSWORD=your_password
   ```

5. **Exécuter les migrations et le seed**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

6. **Créer le lien symbolique pour le storage**
   ```bash
   php artisan storage:link
   ```

7. **Builder le frontend et démarrer**
   ```bash
   npm run build       # build de production
   # ou, en développement avec hot-reload :
   composer run dev    # lance serveur, queue, logs et Vite en parallèle
   ```

   L'application est accessible à : `http://localhost:8000`

## 📝 Comptes de démonstration (seed local uniquement)

Après `php artisan db:seed` en environnement de développement :

| Matricule | Nom | Rôle | Mot de Passe |
|-----------|-----|------|--------------|
| PNM-000001 | Kabamba Jean-Pierre | Agent | password |
| PNM-000002 | Mutua Marie | Chef Section RH | password |
| PNM-000003 | Malu Simon | RH National | password |

⚠️ Ces comptes et mots de passe sont générés par les seeders de démonstration et ne doivent jamais être utilisés en production.

## 🏗️ Architecture

### Dossiers principaux

- `app/Models/` - Modèles Eloquent (~58 modèles)
- `app/Http/Controllers/Api/` - Contrôleurs API (Agents, Pointage, Demandes, Tâches, Dashboards…)
- `app/Services/` - Logique métier (workflows de validation, droits à congé, scope de données, sync…)
- `app/Http/Middleware/` - Middlewares (rôles, permissions, admin NT, super admin)
- `database/migrations/` - Schéma de base de données
- `database/seeders/` - Données d'initialisation
- `resources/js/` - Application Vue 3 (SPA) : `views/`, `components/`, `stores/` (Pinia), `router/`, `services/`
- `resources/views/spa.blade.php` - Coquille Blade qui charge la SPA
- `routes/api.php` - Routes API (backend de la SPA)
- `routes/web.php` / `bootstrap/app.php` - Routes web + catch-all servant la SPA côté client

### Modèles clés

- **Agent** - Personnel du programme
- **User** - Compte de connexion, lié à un Agent et un Role
- **Role** / **Permission** - Rôles et permissions granulaires (normalisés via `App\Support\RoleNames`)
- **Document** - Gestion documentaire
- **Request** - Demandes (congés, absences…) avec workflow multi-niveaux
- **Tache** / **ActivitePlan** - Tâches et plan de travail annuel
- **Signalement** - Signalements
- **Pointage** - Suivi des présences
- **Department**, **Province**, **Localite** - Référentiels géographiques/organisationnels

## 🔐 Rôles et Permissions

Les libellés de rôles (saisis historiquement de façon libre en base) sont normalisés par `App\Support\RoleNames` avant comparaison. Rôles principaux :

1. **Agent** - Accès de base (profil, documents, ses demandes)
2. **Directeur** - Validation au niveau département
3. **RH Provincial / RH National** - Gestion RH
4. **Chef Section RH / Section Ressources Humaines** - Validation des demandes
5. **SEP / SEN / SECOM** - Rôles de coordination et d'administration
6. **Section Nouvelle Technologie (admin NT)** - Administration technique du portail

## 🛠️ Configuration

### Variables d'environnement importantes

```env
APP_NAME="Portail RH PNMLS"
APP_ENV=production
APP_DEBUG=false
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_DATABASE=portailrh_pnmls
SESSION_DRIVER=database
LOG_LEVEL=error
```

## ✅ Commandes Artisan utiles

```bash
# Migrations
php artisan migrate              # Exécuter toutes les migrations
php artisan migrate:refresh      # Réinitialiser la BDD
php artisan db:seed              # Charger les données de démonstration

# Cache
php artisan cache:clear          # Vider le cache
php artisan view:clear           # Vider le cache des vues
php artisan route:clear          # Vider le cache des routes

# Serveur / build
composer run dev                 # Serveur + queue + logs + Vite en parallèle
npm run build                    # Build de production (Vite + copie vers /build)

# Clé d'application
php artisan key:generate
```

## 📖 Documentation

- [DEPLOYMENT.md](DEPLOYMENT.md) - Déploiement sur Hostinger (git pull + `deploy.sh`)
- [OFFLINE_ARCHITECTURE.md](OFFLINE_ARCHITECTURE.md) - Architecture PWA offline-first (Service Worker, IndexedDB, synchronisation)
- [SECURITY.md](SECURITY.md) - Politique de sécurité

## 🐛 Troubleshooting

### "Clé trop longue" lors de la migration
**Solution** : Vérifier que `AppServiceProvider` contient `Schema::defaultStringLength(191);`

### Sessions en base de données
**Configuration** : `SESSION_DRIVER=database` dans `.env`

## 🤝 Contribution

1. Fork le repository
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Propriétaire - PNMLS

## 👤 Auteur

Créé par l'équipe technique PNMLS
# pnmls.cd
