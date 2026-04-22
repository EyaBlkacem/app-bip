# 🧠 Bipolar App — Backend API

Backend Node.js/Express avec MySQL pour l'application de suivi médical bipolaire.

---

## 📁 Structure du projet

```
bipolar-backend/
├── server.js                   # Point d'entrée principal
├── .env.example                # Variables d'environnement (à copier en .env)
├── package.json
├── config/
│   └── db.js                   # Connexion MySQL (pool)
├── middlewares/
│   └── auth.js                 # JWT authMiddleware + requireRole
├── controllers/
│   ├── authController.js       # register, login, me
│   ├── usersController.js      # CRUD utilisateurs
│   ├── appointmentsController.js
│   ├── assessmentsController.js
│   ├── consultationsController.js
│   ├── messagesController.js
│   ├── reportsController.js
│   └── moodLogsController.js
├── routes/
│   ├── auth.js
│   ├── users.js
│   ├── appointments.js
│   ├── assessments.js
│   ├── consultations.js
│   ├── messages.js
│   ├── reports.js
│   └── moodLogs.js
└── database/
    └── schema.sql              # Script de création de la BDD
```

---

## ⚙️ Installation

### 1. Prérequis
- Node.js >= 18
- MySQL >= 8.0

### 2. Cloner et installer les dépendances
```bash
cd bipolar-backend
npm install
```

### 3. Configurer les variables d'environnement
```bash
cp .env.example .env
# Éditer .env avec vos identifiants MySQL et un JWT_SECRET fort
```

### 4. Créer la base de données
```bash
mysql -u root -p < database/schema.sql
```

### 5. Lancer le serveur
```bash
# Développement (rechargement auto)
npm run dev

# Production
npm start
```

---

## 🔗 Configuration Angular (environment.ts)

Dans votre projet Angular, modifiez le fichier `src/environments/environment.ts` :

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

---

## 📡 Endpoints API

### Auth
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| POST | `/api/auth/register` | Créer un compte | Non |
| POST | `/api/auth/login` | Se connecter (retourne JWT) | Non |
| GET  | `/api/auth/me` | Profil courant | ✅ |

### Users
| Méthode | URL | Description | Rôle |
|---------|-----|-------------|------|
| GET | `/api/users?role=patient` | Liste utilisateurs | admin |
| GET | `/api/users/:id` | Détail utilisateur | ✅ |
| PUT | `/api/users/:id` | Modifier profil | own/admin |
| DELETE | `/api/users/:id` | Supprimer | admin |

### Appointments
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| GET | `/api/appointments` | Liste (filtrée par rôle) | ✅ |
| GET | `/api/appointments/:id` | Détail | ✅ |
| POST | `/api/appointments` | Créer | ✅ |
| PUT | `/api/appointments/:id` | Modifier | ✅ |
| DELETE | `/api/appointments/:id` | Supprimer | doctor/admin |

### Assessments (Questionnaires)
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| GET | `/api/assessments` | Liste | ✅ |
| GET | `/api/assessments/:id` | Détail | ✅ |
| POST | `/api/assessments` | Soumettre un résultat | ✅ |
| DELETE | `/api/assessments/:id` | Supprimer | admin |

### Consultations
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| GET | `/api/consultations` | Liste | ✅ |
| GET | `/api/consultations/:id` | Détail | ✅ |
| POST | `/api/consultations` | Créer | doctor/admin |
| PUT | `/api/consultations/:id` | Modifier | doctor/admin |

### Messages
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| GET | `/api/messages` | Boîte de réception | ✅ |
| GET | `/api/messages/conversation/:userId` | Échange avec un user | ✅ |
| GET | `/api/messages/unread-count` | Nb non lus | ✅ |
| POST | `/api/messages` | Envoyer un message | ✅ |

### Reports
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| GET | `/api/reports` | Liste (filtrée par rôle) | ✅ |
| GET | `/api/reports/:id` | Détail | ✅ |
| POST | `/api/reports` | Créer un rapport | doctor/admin |
| DELETE | `/api/reports/:id` | Supprimer | admin |

### Mood Logs
| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| GET | `/api/mood-logs` | Historique humeur/sommeil | ✅ |
| POST | `/api/mood-logs` | Enregistrer entrée du jour | ✅ |

---

## 🔐 Authentification

Toutes les routes protégées nécessitent le header :
```
Authorization: Bearer <token_jwt>
```

Le token est retourné à la connexion `/api/auth/login`.

---

## 👥 Comptes par défaut (après schema.sql)

| Email | Mot de passe | Rôle |
|-------|-------------|------|
| admin@bipolarapp.com | Admin@1234 | admin |
| karim.mansouri@bipolarapp.com | Doctor@1234 | doctor |
| amira.bensalem@email.com | Patient@1234 | patient |

> ⚠️ Changez ces mots de passe en production !
