# Boutique en ligne

Application de boutique en ligne réalisée avec React, TypeScript et Vite, dans le cadre de l'atelier 2.
Elle reprend la logique métier de l'atelier 1 (types, catalogue, panier) et remplace l'affichage manuel du DOM par des composants React.

## Fonctionnalités

- Affichage du catalogue de produits sous forme de cartes
- Recherche de produit par nom, en temps réel
- Filtre par catégorie : Vêtements, Chaussures, Accessoires, Maison
- Ajout d'un produit au panier
- Retrait d'un produit du panier
- Calcul automatique du nombre d'articles et du total du panier
- Compteur d'articles dans l'en-tête
- Message quand aucun produit ne correspond à la recherche
- Le produit épuisé ne peut pas être ajouté au panier

## Lancer le projet

Installer les dépendances :

npm install

Lancer le serveur de développement :

npm run dev

Vérifier que le projet compile sans erreur :

npm run build

## Structure du projet

src/
  App.tsx : composant principal, contient les trois états
  types.ts : types Produit et LignePanier
  catalogue.ts : les données des produits
  outils.ts : fonctions utilitaires, par exemple le formatage des prix
  panier.ts : logique du panier, ajouter, retirer, total, nombre d'articles
  components/
    Entete.tsx : en-tête avec le compteur d'articles
    Catalogue.tsx : liste des produits affichés
    CarteProduit.tsx : carte d'un produit
    Panier.tsx : lignes du panier et total
    BarreFiltres.tsx : barre de recherche et filtre par catégorie

## Fonctionnement

App contient seulement trois états : panier, recherche et categorie.
Le total, le nombre d'articles et la liste des produits affichés ne sont pas stockés : ils sont calculés à chaque affichage à partir de ces états.
Les données descendent de App vers les composants enfants par les props, et les actions remontent par des fonctions passées en props, par exemple onAjouter, onRetirer, onRechercheChange et onCategorieChange.

## Comparaison avec l'atelier 1

### 1. Combien de fois écriviez-vous afficherPanier() ou afficherCatalogue() dans l'atelier 1 ? Et dans l'atelier 2 ?

Dans l'atelier 1, il fallait appeler afficherCatalogue() et afficherPanier() manuellement après chaque action : après un ajout au panier, après un retrait, après chaque lettre tapée dans la recherche et après chaque changement de catégorie. Si on oubliait un appel, l'écran ne correspondait plus aux données.

Dans l'atelier 2, on ne les appelle plus du tout, zéro fois. Quand un état change avec setPanier, setRecherche ou setCategorie, React réaffiche automatiquement les composants concernés. L'écran suit toujours les données.

### 2. Quels fichiers sont identiques dans les deux ateliers ? Pourquoi ?

types.ts, catalogue.ts, outils.ts et panier.ts sont repris de l'atelier 1 sans modification.

Ce sont des fichiers de logique pure : ils décrivent les données et font des calculs, mais ils ne touchent jamais au DOM et ne font aucun affichage. React ne remplace que la partie affichage, donc toute la logique métier a pu être réutilisée telle quelle. C'est la preuve qu'en séparant bien logique et affichage, on peut changer de technologie d'affichage sans réécrire le reste.

### 3. Citez un avantage de React que vous avez ressenti, et une difficulté.

Avantage ressenti : on ne se demande plus quand réafficher. On modifie l'état, et l'interface se met à jour toute seule, de façon cohérente partout : le panier, le total et le compteur de l'en-tête changent en même temps, sans risque d'oublier un endroit. Le découpage en composants rend aussi App beaucoup plus lisible.

Difficulté rencontrée : comprendre le sens de circulation des données. Les états restent dans App, les valeurs descendent par les props et les actions remontent par des fonctions. Au début, on a envie de mettre l'état directement dans le composant qui l'affiche, par exemple la recherche dans BarreFiltres, alors que App en a aussi besoin pour filtrer les produits. J'ai aussi perdu du temps sur un bug de filtre : les valeurs du menu étaient en minuscules, chaussures, alors que les catégories du catalogue commencent par une majuscule, Chaussures, donc aucun produit ne correspondait.