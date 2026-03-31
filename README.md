# Gestion des Étudiants — Student Management

Application web full-stack de gestion des étudiants, développée avec Next.js 14, Express 4, Prisma ORM et MySQL 8.

---

## Aperçu du projet

Cette application permet de :

- **Lister** tous les étudiants dans un tableau de bord responsive
- **Créer** un nouvel étudiant via un formulaire modal
- **Modifier** les informations d'un étudiant existant
- **Supprimer** un étudiant avec confirmation
- **Valider** les données côté client et côté serveur
- Consulter la documentation de l'API via Swagger UI

---

## Prérequis

| Outil      | Version minimale | Vérification          |
|------------|------------------|-----------------------|
| Node.js    | 18+              | `node --version`      |
| npm        | 9+               | `npm --version`       |
| MySQL      | 8+               | `mysql --version`     |

---

## Installation locale étape par étape

### 1. Cloner le dépôt

```bash
git clone <url-du-depot>
cd student-management
```

---

### 2. Configurer MySQL et initialiser la base de données

Connectez-vous à MySQL en tant que root :

```bash
mysql -u root -p
```

Exécutez le script d'initialisation :

```sql
SOURCE database/init.sql;
```

Ou depuis le terminal :

```bash
mysql -u root -p < database/init.sql
```

Cela crée la base `StudentManagement_Dev`, la table `students`, les index, et insère 5 étudiants de démonstration.

---

### 3. Configurer et démarrer le backend

```bash
cd backend-node

# Copier et remplir les variables d'environnement
cp .env.example .env
# Éditer .env : renseigner DATABASE_URL avec votre mot de passe MySQL

# Installer les dépendances
npm install

# Générer le client Prisma
npm run db:generate

# Appliquer les migrations Prisma (crée les tables si elles n'existent pas encore)
npm run db:migrate

# Démarrer le serveur en mode développement (port 4000)
npm run dev
```

---

### 4. Configurer et démarrer le frontend

Dans un nouveau terminal :

```bash
cd frontend

# Copier et remplir les variables d'environnement
cp .env.local.example .env.local
# Par défaut : NEXT_PUBLIC_API_URL=http://localhost:4000

# Installer les dépendances
npm install

# Démarrer le serveur de développement (port 3000)
npm run dev
```

---

## URLs

| Service       | URL                                    |
|---------------|----------------------------------------|
| Frontend      | http://localhost:3000                  |
| Backend API   | http://localhost:4000                  |
| Swagger UI    | http://localhost:4000/api-docs         |
| Health check  | http://localhost:4000/health           |

---

## Structure du projet

```
student-management/
├── database/
│   └── init.sql                  # Schéma MySQL + données de démonstration
│
├── backend-node/                 # API REST Express + Prisma
│   ├── src/
│   │   ├── config/database.js    # Singleton Prisma Client
│   │   ├── controllers/          # Couche HTTP (req/res)
│   │   ├── routes/               # Définitions des routes + annotations Swagger
│   │   ├── services/             # Logique métier + requêtes Prisma
│   │   ├── middlewares/          # Validation + gestion globale des erreurs
│   │   ├── utils/logger.js       # Winston logger
│   │   ├── app.js                # Configuration Express
│   │   └── server.js             # Point d'entrée HTTP
│   └── prisma/schema.prisma      # Schéma Prisma
│
├── frontend/                     # Dashboard Next.js 14
│   └── src/
│       ├── app/                  # App Router (layout + page)
│       ├── components/           # Composants React (Table, Form, Modal, Toast)
│       ├── services/             # Wrapper Axios
│       └── types/                # Interfaces TypeScript
│
└── README.md                     # Ce fichier
```

---

## Variables d'environnement

### Backend (`backend-node/.env`)

```env
PORT=4000
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/StudentManagement_Dev"
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (`frontend/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```
