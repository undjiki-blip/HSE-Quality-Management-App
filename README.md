# HSE & Quality Management

Application de bureau HSE/QHSE hors ligne développée avec React 19, TypeScript, Vite, Tauri 2 et stockage local.

## État livré — étape 2/3

- Tableau de bord avec indicateurs calculés.
- Navigation HSE et filtres par site.
- Registre local persistant via localStorage dans le navigateur et prévu pour SQLite dans Tauri.
- Création d’enregistrements, changement de statut, recherche et export CSV.
- Thème clair/sombre, menu repliable et mise en page responsive.
- Tests unitaires Vitest des indicateurs et du registre local.

Les données réglementaires ne sont pas préchargées comme vérité juridique. Cette version ne constitue pas un avis réglementaire.

## Développement depuis Android

1. Ouvrir **Code → Codespaces** depuis GitHub.
2. Installer les dépendances : `npm install`
3. Démarrer : `npm run dev -- --host 0.0.0.0`
4. Ouvrir le port Vite 5173.
5. Vérifier :
   - `npm run build`
   - `npm run test -- --run`

## Étapes restantes

- Étape 3 : Tauri/SQLite natif, workflows CI Windows, migrations, journal d’audit et documentation complète.
