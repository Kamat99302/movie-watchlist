# Movie Watchlist

Application de gestion de watchlist développée en JavaScript vanilla. Recherche de films via l'API OMDb avec sauvegarde locale.

![Movie Watchlist Screenshot](./movie-watchlist.PNG)

## 🎯 Fonctionnalités

- **Recherche de films** : Recherche via l'API OMDb avec affichage des détails (titre, affiche, note IMDb, durée, genre, description)
- **Ajout à la watchlist** : Sauvegarde des films dans localStorage pour persistance entre sessions
- **Gestion de la watchlist** : Page dédiée pour visualiser et supprimer les films sauvegardés
- **Validation des doublons** : Vérification automatique pour éviter d'ajouter deux fois le même film
- **Interface responsive** : S'adapte aux différentes tailles d'écran (mobile, tablette, desktop)

## 🛠️ Technologies

- HTML
- CSS
- JavaScript (vanilla)
- OMDb API
- localStorage
- Font Awesome

## 🚀 Installation
```bash
# Cloner le projet
git clone https://github.com/Kamat99302/movie-watchlist.git

# Ouvrir index.html dans le navigateur
# Pas de build nécessaire (vanilla JS)
```

## 💡 Utilisation

### Page de recherche (index.html)
1. Tape le nom d'un film dans la barre de recherche
2. Click sur "Search"
3. Parcours les résultats
4. Click sur l'icône "+" pour ajouter un film à ta watchlist

### Page watchlist (watchlist.html)
1. Accède à ta watchlist via le lien en haut à droite
2. Visualise tous tes films sauvegardés
3. Click sur l'icône poubelle pour retirer un film

## 🎨 Défis techniques

1. **Event delegation** : Utilisation de `closest()` pour gérer les clics sur les boutons sans ajouter de listeners individuels sur chaque élément, optimisant ainsi les performances

2. **Double fetch API** : Premier appel à l'API OMDb pour obtenir la liste des films correspondant à la recherche (paramètre `s`), puis appels individuels pour récupérer les détails complets de chaque film (paramètre `i` avec imdbID)

3. **Gestion localStorage** : Persistance des données avec `JSON.stringify()` pour la sauvegarde et `JSON.parse()` pour la récupération, permettant de conserver la watchlist entre les sessions du navigateur

4. **Validation des doublons** : Utilisation de la méthode `.some()` pour vérifier si un film existe déjà dans la watchlist avant de l'ajouter, évitant ainsi les doublons

5. **Manipulation DOM dynamique** : Création et suppression d'éléments HTML avec `createElement()`, `appendChild()` et template literals pour l'injection de contenu, gérant l'affichage dynamique des films

6. **Architecture multi-pages** : Logique séparée selon `document.title` pour gérer la page de recherche et la page watchlist dans un seul fichier JavaScript

## 🌐 Démo en ligne

[Voir la démo](https://film-watchlist-matt.netlify.app/)

## 📝 Note sur l'API

L'API OMDb est publique et ne nécessite pas de clé privée. La clé utilisée dans le code est une clé de démonstration publique fournie par OMDb.

## 📝 License

MIT

