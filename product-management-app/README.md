# Gestion des Produits — Application Full Stack

Application complète de gestion des produits (CRUD) développée avec une approche **vibe coding** (prototypage rapide et itératif assisté par IA).

## Stack technique

- **Frontend** : React.js (Vite), Tailwind CSS, Axios
- **Backend** : Node.js, Express.js
- **Base de données** : MongoDB, Mongoose (ODM)

## Fonctionnalités

- Liste des produits avec affichage en cartes (image, prix, stock, catégorie)
- Ajout d'un nouveau produit
- Modification d'un produit existant
- Suppression d'un produit
- API REST sécurisée (validation des données côté serveur)

## Structure du projet

```
product-management-app/
├── backend/
│   ├── models/Product.js
│   ├── controllers/productController.js
│   ├── routes/productRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/products.js
    │   ├── components/ProductForm.jsx
    │   ├── components/ProductList.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## Installation et lancement

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # puis renseigner votre MONGO_URI
npm run dev
```

Le serveur démarre par défaut sur `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

L'application démarre par défaut sur `http://localhost:5173`.

## API REST

| Méthode | Route              | Description               |
|---------|--------------------|----------------------------|
| GET     | /api/products      | Liste tous les produits    |
| GET     | /api/products/:id  | Récupère un produit        |
| POST    | /api/products      | Crée un produit            |
| PUT     | /api/products/:id  | Met à jour un produit      |
| DELETE  | /api/products/:id  | Supprime un produit        |

## Publication sur GitHub

```bash
git init
git add .
git commit -m "Initial commit: gestion des produits (React, Node.js, MongoDB)"
git branch -M main
git remote add origin https://github.com/ahmedbengaied/product-management.git
git push -u origin main
```
