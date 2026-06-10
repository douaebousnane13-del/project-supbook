# SupBook

Application de bibliothèque personnelle. L'utilisateur s'inscrit, ajoute ses livres, peut leur attacher un auteur et les ranger dans des collections, mettre une note, un avis et suivre son statut de lecture.

Backend en Strapi v5, frontend en React.

## Schéma relationnel

User - Livre (1-N)
User - Auteur (1-N)
User - Collection (1-N)
Livre - Auteur (1-1)
Livre - Collection (N-N)

Modèles :

"Livre : titre, description, une URL pour la couverture, statut (a_lire / en_cours / termine), note de 1 à 5, avis. Un livre a un auteur (1-1) et peut appartenir à plusieurs collections (N-N).
Auteur : nom, prénom.
Collection : nom.
Chaque livre, auteur et collection est lié à l'utilisateur qui l'a créé, 
comme ça chaque utilisateur voit seulement ses propres livres.

## Installation backend

Prérequis : Node 20+, npm 9+.


npm install
cp .env.example .env
npm run develop


Ensuite vous allez sur localhost:1337/admin pour créer votre compte administrateur

Permissions à activer pour le rôle `Authenticated` (Settings → Users & Permissions → Roles → Authenticated) :

- Livre : find, findOne, create, update, delete
- Auteur : find, findOne, create, update, delete
- Collection : find, findOne, create, update, delete

## Installation frontend

cd supbook-frontend
npm install
npm start


L'app tourne sur `http://localhost:3000`. Le backend Strapi doit être lancé avant.

## Variables d'environnement

Fichier `.env` à la racine du backend (copier `.env.example`) :

```
HOST=0.0.0.0
PORT=1337
APP_KEYS=...
API_TOKEN_SALT=...
ADMIN_JWT_SECRET=...
TRANSFER_TOKEN_SALT=...
JWT_SECRET=...
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

Les valeurs `...` sont à remplacer ; Strapi en génère au premier `npm run develop` si elles sont absentes. Ne pas commiter ce fichier.

## Choix techniques

J'ai choisi Strapi car c'était demandé dans la consigne et je l'avais déjà utilisé une fois. Ça génère les routes automatiquement ce qui m'a évité de tout coder à la main. J'ai quand même eu des difficultés avec les permissions au début, les relations entre les modèles aussi, mais j'ai réussi à faire fonctionner tout ça. Pour le front j'ai utilisé React parce que c'est ce que je connais le mieux. J'ai pas utilisé de router car avec seulement 5 pages c'était pas nécessaire. Pour les appels API j'ai mis tout dans un fichier séparé pour pas répéter le même code dans chaque composant. Le JWT est stocké dans le localStorage et j'ai utilisé SQLite car le projet tourne en local. J'ai d'abord configuré les permissions manuellement dans l'admin mais à chaque fois que je réinitialisais la base de données je devais tout refaire, donc j'ai ajouté un bootstrap dans src/index.js qui les active automatiquement. J'ai aussi appris que sans populate Strapi renvoie seulement les IDs et pas les données complètes, ce qui cassait l'affichage. Et dans Bibliothequ.js j'ai regroupé les champs du formulaire d'ajout dans un seul objet monLivre pour avoir un code plus propre.

## Guide utilisateur

**S'inscrire** : page d'accueil → "S'inscrire", remplir nom / email / mot de passe. Vous êtes redirigé vers la connexion.

**Se connecter** : email + mot de passe. Vous arrivez sur votre bibliothèque.

**Ajouter un livre** : bouton "+ Ajouter un livre". Le titre est obligatoire, le reste est optionnel.

**Modifier / supprimer** : boutons sur chaque carte du livre.

**Filtres et tri** : barre latérale à gauche. Vous pouvez filtrer par statut, auteur ou collection et trier par titre ou note.

**Auteurs et collections** : accessibles depuis la nav, vous pouvez les créer et les associer ensuite à vos livres.

**Se déconnecter** : bouton dans la nav, vous êtes redirigé vers la page de connexion.
