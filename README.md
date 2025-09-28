# Gestion des Tâches - Application Full Stack

Une application moderne de gestion des tâches construite avec React.js, Node.js, Express et MongoDB.

## 🚀 Fonctionnalités

### Frontend (React + TypeScript + Tailwind CSS)
- ✅ Interface utilisateur moderne et responsive
- ✅ Authentification (connexion/inscription)
- ✅ Dashboard interactif avec statistiques
- ✅ Gestion complète des tâches (CRUD)
- ✅ Filtres et recherche en temps réel
- ✅ Assignation de tâches à plusieurs utilisateurs
- ✅ Gestion des priorités et statuts
- ✅ Notifications toast
- ✅ Design professionnel avec Tailwind CSS

### Backend (Node.js + Express + MongoDB)
- ✅ API RESTful complète
- ✅ Authentification JWT
- ✅ Gestion des utilisateurs et rôles
- ✅ CRUD des tâches avec relations
- ✅ Middleware de sécurité
- ✅ Validation des données

## 📋 Prérequis

- Node.js (v14 ou supérieur)
- MongoDB (local ou Atlas)
- npm ou yarn

## 🛠️ Installation

### 1. Backend
```bash
# Dans le dossier racine
npm install

# Créer le fichier .env
cp .env.example .env
# Configurer vos variables d'environnement dans .env
```

### 2. Frontend
```bash
# Aller dans le dossier frontend
cd frontend

# Installer les dépendances
npm install
```

## ⚙️ Configuration

### Variables d'environnement (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gestion_tache
JWT_SECRET=votre_jwt_secret_tres_securise
```

## 🚀 Démarrage

### 1. Démarrer le backend
```bash
# Dans le dossier racine
npm start
# Le serveur démarre sur http://localhost:5000
```

### 2. Démarrer le frontend
```bash
# Dans le dossier frontend
npm start
# L'application démarre sur http://localhost:3000
```

## 📱 Utilisation

### 1. Inscription/Connexion
- Créez un compte ou connectez-vous
- Les utilisateurs peuvent avoir le rôle 'admin' ou 'member'

### 2. Dashboard
- Visualisez les statistiques des tâches
- Utilisez les filtres pour trier les tâches
- Recherchez des tâches par titre ou description

### 3. Gestion des tâches
- **Créer** : Cliquez sur "Nouvelle tâche"
- **Modifier** : Cliquez sur l'icône d'édition
- **Supprimer** : Cliquez sur l'icône de suppression
- **Changer le statut** : Cliquez sur le badge de statut

### 4. Fonctionnalités avancées
- Assignez des tâches à plusieurs utilisateurs
- Définissez des priorités (haute, moyenne, basse)
- Ajoutez des dates d'échéance
- Suivez l'évolution avec les statistiques

## 🎨 Design et UX

- **Responsive** : Fonctionne sur desktop, tablette et mobile
- **Moderne** : Interface clean avec Tailwind CSS
- **Interactif** : Animations et transitions fluides
- **Accessible** : Respect des standards d'accessibilité
- **Professionnel** : Design cohérent et élégant

## 🔧 Technologies utilisées

### Frontend
- React 18 avec TypeScript
- React Router pour la navigation
- Tailwind CSS pour le styling
- Axios pour les requêtes HTTP
- React Hot Toast pour les notifications
- Lucide React pour les icônes

### Backend
- Node.js avec Express
- MongoDB avec Mongoose
- JWT pour l'authentification
- bcryptjs pour le hachage des mots de passe
- CORS pour les requêtes cross-origin

## 📁 Structure du projet

```
devoir_tache/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   └── package.json
└── README.md
```

## 🔐 Sécurité

- Authentification JWT sécurisée
- Hachage des mots de passe avec bcrypt
- Validation des données côté serveur
- Protection des routes sensibles
- Gestion des rôles et permissions

## 🚀 Déploiement

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Déployez le dossier build/
```

### Backend (Heroku/Railway)
```bash
# Configurez les variables d'environnement
# Déployez avec votre plateforme préférée
```

## 📞 Support

Pour toute question ou problème, n'hésitez pas à ouvrir une issue ou à me contacter.

---

**Développé avec ❤️ par [Votre Nom]**