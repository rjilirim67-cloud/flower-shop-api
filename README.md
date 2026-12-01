🌸 Flower Shop API
1. Présentation du projet

Flower Shop API est un projet Backend REST permettant de gérer une boutique de vente de fleurs.

Ce projet a été réalisé dans le cadre du mini-projet Backend REST.

2. Technologies utilisées
Node.js
Express.js
MongoDB
Mongoose
bcrypt
JSON Web Token (JWT)
dotenv
3. Architecture du projet
text
flower-shop-api/
│
├── Models/
│   ├── user.js
│   └── flower.js
│
├── Controllers/
│   ├── userController.js
│   └── flowerController.js
│
├── Routes/
│   ├── userRouter.js
│   └── flowerRouter.js
│
├── Middleware/
│   └── authMiddleware.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md

4. Installation

Cloner le projet :

bash
git clone YOUR_GITHUB_REPOSITORY_URL


Installer les dépendances :

bash
npm install


Créer un fichier .env à partir de .env.example et configurer les variables d'environnement.

Lancer le serveur :

bash
npm run dev

5. Configuration

Les variables d'environnement nécessaires sont :

PORT
MONGODB_URI
JWT_SECRET
JWT_EXPIRES_IN
6. Fonctionnalités
Gestion des utilisateurs
Inscription (Register)
Connexion (Login)
Hachage des mots de passe avec bcrypt
Génération et vérification des JWT
Protection des routes sensibles
Gestion des fleurs
Ajouter une fleur
Afficher toutes les fleurs
Afficher une fleur par ID
Modifier une fleur
Supprimer une fleur
7. Routes API
Authentification
Méthode	Route
POST	/users/register
POST	/users/login
Gestion des fleurs
Méthode	Route
POST	/flowers
GET	/flowers
GET	/flowers/:id
PUT	/flowers/:id
DELETE	/flowers/:id

Les routes protégées nécessitent un JWT dans l'en-tête Authorization au format Bearer Token.

8. Tests

Les API sont testées avec Postman.

9. Auteur
Nom : Rim Rjili
Thème : Boutique de vente de fleurs
Ressource principale : Flower