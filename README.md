# BorrowIt 🤝

Application mobile de prêt et d'emprunt d'objets au sein de l'établissement.  
Projet de développement mobile — EMSI Casablanca, cycle ingénieur IIR, 2026–2027.

**Stack :** React Native (Expo) · Node.js + Express (API REST) · SQLite · Axios · React Navigation · Context API

Cahier des charges : [`docs/cahier-des-charges.md`](docs/cahier-des-charges.md)

---

## 1. Prérequis

| Outil | Version | Vérifier |
|---|---|---|
| Node.js (LTS) | 20 ou plus | `node -v` |
| Git | récent | `git --version` |
| Expo Go | sur ton téléphone (Play Store / App Store) | — |
| VS Code | conseillé | — |

Ton **PC et ton téléphone doivent être sur le même réseau Wi-Fi**.

---

## 2. Installation (une seule fois)

```bash
git clone https://github.com/<compte>/Projet_dev_mobil.git
cd Projet_dev_mobil
git checkout develop
```

### Backend

```bash
cd backend
cp .env.example .env        # Windows (cmd) : copy .env.example .env
npm install
npm run db:init             # crée ta base SQLite locale
npm run dev                 # API sur http://localhost:4000
```

Vérifie : ouvre <http://localhost:4000/api/health> → `{"status":"ok"}`.

> `npm run db:init` crée la base de donnée  
> `npm run db:seed` insère un jeu de donnée **admin de développement** dans la base : `admin@emsi.ma / Admin123!`.  
> Ta base est **locale** : elle n'est pas partagée via Git. Pour repartir de zéro, supprime `backend/borrowit.sqlite` et relance `npm run db:init`.

### Mobile

Dans un **second terminal** :

```bash
cd mobile
cp .env.example .env
npm install
```

Ouvre `mobile/.env` et mets **l'adresse IP locale de ton PC** (pas `localhost`) :

```env
EXPO_PUBLIC_API_URL=http://192.168.1.10:4000
```

- Trouver ton IP : Windows `ipconfig` (« Adresse IPv4 ») — macOS/Linux `ifconfig` ou `ip a`.
- Émulateur Android uniquement : `http://10.0.2.2:4000`.

```bash
npx expo start
```

Scanne le QR code avec Expo Go. Tu dois voir l'écran **Welcome**.

---

## 3. Structure du projet

```
backend/src/
  db/            schema.sql, connexion SQLite, init
  middleware/    auth.js (JWT + rôles)
  routes/        une route par module   → auth, items, requests, borrowings, admin
  controllers/   la logique de chaque route
mobile/src/
  api/           appels HTTP (Axios), un fichier par module
  context/       AuthContext (utilisateur connecté)
  navigation/    RootNavigator (⚠️ ne pas modifier sans prévenir)
  screens/       un dossier par module
  components/    composants réutilisables (Button, Input…)
  constants/     thème, catégories
```

---

## 4. Qui fait quoi

Chaque module a **un responsable** : on ne modifie que les fichiers de son module.

| Module | Écrans (`mobile/src/screens/`) | API mobile | Backend | Responsable |
|---|---|---|---|---|
| A. Auth & profil | `auth/` + `AuthContext` | `api/auth.js` | `auth.routes/controller` | `Houcine` |
| B. Objets | `objects/` | `api/items.js` (écriture) | `items` (création, modif, suppression) | `Yaya` |
| C. Explorer | `explore/` | `api/items.js` (lecture) | `items` (liste, recherche, détail) | `Sayadi` |
| D. Demandes & emprunts | `requests/` | `api/requests.js`, `api/borrowings.js` | `requests`, `borrowings` | `Oumnia` |
| E. Admin & avis | `admin/` | `api/admin.js` | `admin`, `reviews` | `Omar` |

**Règles pour éviter les conflits :**
- Tous les écrans sont **déjà déclarés** dans `RootNavigator.js` (avec un contenu vide) : remplace simplement le contenu de ton écran, ne touche pas à la navigation.
- Besoin d'un composant commun ? Crée-le dans `components/` dans un **nouveau fichier**, ne modifie pas ceux des autres.
- Besoin d'un nouvel endpoint ou d'un changement de la base ? **Préviens l'équipe** et mets à jour le tableau ci-dessous / `schema.sql` dans une PR dédiée.

---

## 5. Contrat d'API

Base : `/api` · Authentification : en-tête `Authorization: Bearer <token>` (sauf register/login) · Erreurs : `{ "message": "..." }`

| Méthode | Route | Qui | Corps / paramètres | Module |
|---|---|---|---|---|
| POST | `/auth/register` | public | `{name, email, password}` → `{token, user}` | A |
| POST | `/auth/login` | public | `{email, password}` → `{token, user}` | A |
| GET / PUT | `/auth/me` | connecté | profil (PUT : `{name, phone}`) | A |
| POST | `/items` | connecté | `{title, description, category, conditions, image_url}` | B |
| PUT / DELETE | `/items/:id` | propriétaire | modifier / supprimer | B |
| GET | `/items/mine` | connecté | mes annonces | B |
| GET | `/items?q=&category=&available=true` | connecté | recherche + filtres | C |
| GET | `/items/:id` | connecté | détail + nom du propriétaire | C |
| POST | `/requests` | connecté | `{item_id, message}` | D |
| GET | `/requests/received` · `/requests/sent` | connecté | listes | D |
| PATCH | `/requests/:id/respond` | propriétaire | `{decision: "accepted"\|"refused"}` | D |
| GET | `/borrowings?status=ongoing\|returned` | connecté | suivi / historique | D |
| PATCH | `/borrowings/:id/return` | propriétaire | confirme le retour | D |
| POST | `/reviews` | participant | `{borrowing_id, rating, comment}` | E |
| GET | `/admin/users` · `/admin/items` · `/admin/reports` | admin | listes | E |
| PATCH | `/admin/users/:id/block` | admin | `{blocked}` | E |
| PATCH | `/admin/items/:id/hide` | admin | `{hidden}` | E |

Les rôles possibles sont `student` et `admin`. Le token JWT contient `{ id, role }` (`req.user` côté backend, après le middleware `authenticate`).

**Règles métier clés :** accepter une demande crée un emprunt et rend l'objet indisponible ; confirmer le retour clôture l'emprunt et rend l'objet à nouveau disponible ; les avis ne sont possibles qu'après un retour confirmé.

---

## 6. Base de données

Schéma : [`backend/src/db/schema.sql`](backend/src/db/schema.sql) — tables `users`, `items`, `requests`, `borrowings`, `reviews`, `reports`.  
Pour regarder le contenu : extension VS Code **SQLite Viewer** ou **DB Browser for SQLite**.

Utiliser **toujours des requêtes paramétrées** (jamais de concaténation) :

```js
db.prepare('SELECT * FROM items WHERE owner_id = ?').all(req.user.id);
```

---

## 7. Workflow Git

```
main      version stable (PR uniquement, relue par quelqu'un d'autre)
develop   intégration
feature/<module>-<description>   ex. feature/auth-login
```

```bash
git checkout develop && git pull
git checkout -b feature/auth-login      # ta branche
# ... code ...
git add -A && git commit -m "feat(auth): écran de connexion"
git push -u origin feature/auth-login   # puis ouvre une Pull Request vers develop
```

- Commits : `feat`, `fix`, `docs`, `refactor`, `test`, `chore` + courte description.
- **Chaque jour**, avant de coder : `git checkout develop && git pull`, puis `git merge develop` dans ta branche.
- **Jamais** de `.env`, de base `.sqlite` ni de mot de passe dans un commit : le dépôt est public.

---

## 8. Problèmes fréquents

| Problème | Solution |
|---|---|
| `Network Error` dans l'app | `EXPO_PUBLIC_API_URL` doit contenir l'IP du PC (pas `localhost`), backend lancé, même Wi-Fi |
| Rien ne répond sur le téléphone | Pare-feu Windows : autoriser Node.js sur le réseau privé |
| Changement dans `.env` ignoré | Relancer Expo avec `npx expo start -c` |
| `better-sqlite3` ne s'installe pas | Utiliser Node 20 ou 22 LTS ; sinon `npm rebuild better-sqlite3` |
| `EADDRINUSE` (port 4000 pris) | Changer `PORT` dans `backend/.env` (et l'URL côté mobile) |
| Expo Go incompatible | Mettre à jour Expo Go depuis le store |
| Conflit Git | Ne pas paniquer : demander de l'aide avant de forcer un push (`--force` interdit) |

---

## 9. Planning

| Semaine | Objectif |
|---|---|
| 1 | Conception, maquettes, environnements en place, premiers écrans |
| 2 | Fonctionnalités principales, API REST, base SQLite |
| 3 | Intégration, tests, corrections, présentation |

Équipe : Sayadi Mohammed Amine · Kari Abdoul Bagui Yaya · Omar Yarane · Lahoucine Elouahabi · Oumnia Elbaz