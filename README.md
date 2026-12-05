# Application de Gestion de Produits

Activité pratique Angular visant à comprendre et mettre en œuvre les concepts fondamentaux d'Angular moderne (v19+) à travers la réalisation d'une application de gestion de catalogue produits.

- **Référence vidéo :** [Tutoriel Angular (YouTube)](https://www.youtube.com/watch?v=7cy5MMkoMTo)

---

## 1. Objectifs Pédagogiques

Cette activité pratique couvre les compétences clés suivantes :

- **Architecture Standalone** : Initialiser et structurer une application Angular en mode Standalone (sans `NgModule`).
- **Intégration UI** : Configurer **Bootstrap 5** et **Bootstrap Icons** pour une interface responsive.
- **Routage & Navigation** : Mettre en place la navigation moderne avec `RouterLink` (`routerLink`) et `<router-outlet>`.
- **Syntaxe de Template moderne (v19+)** : Utiliser les blocs de contrôle de flux natifs (`@if`, `@for`, `@else`).
- **Service Angular & Injection de Dépendances** : Centraliser la logique métier et la gestion des données dans un service injectable (`@Injectable`).

---

## 2. Stack Technique

D'après [`package.json`](./package.json) :

| Outil / Librairie | Version |
| :--- | :--- |
| Angular (`@angular/core`, `@angular/router`, `@angular/cli`, etc.) | `^22.3.0` |
| TypeScript | `~6.0.2` |
| Bootstrap | `^5.3.9` |
| Bootstrap Icons | `^1.13.2` |
| RxJS | `~7.8.0` |
| Vitest (tests unitaires) | `^5.0.0` |

---

## 3. Architecture du Projet

```text
mundia-app/
├── angular.json
├── package.json
└── src/
    ├── index.html
    ├── main.ts                      # Démarrage Standalone via bootstrapApplication(App, appConfig)
    ├── styles.css                   # Import global de Bootstrap 5 & Bootstrap Icons
    └── app/
        ├── app.config.ts            # Configuration applicative (provideRouter, error listeners)
        ├── app.routes.ts            # Définition des routes (/home, /prods)
        ├── app.ts / app.html        # Composant racine (barre de navigation + <router-outlet>)
        ├── home/
        │   ├── home.ts / home.html  # Composant d'accueil (app-home)
        ├── products/
        │   ├── products.ts          # Composant catalogue (injection de ProductService, suppression)
        │   └── products.html        # Tableau Bootstrap avec @if, @for, @else et icônes
        └── services/
            └── product.ts           # ProductService (@Injectable({ providedIn: 'root' }))
```

---

## 4. Détail des Concepts Implémentés

### Architecture Standalone
- L'application démarre dans [`src/main.ts`](./src/main.ts) avec `bootstrapApplication(App, appConfig)`.
- La configuration globale est définie dans [`src/app/app.config.ts`](./src/app/app.config.ts) via `ApplicationConfig` (`provideRouter(routes)` et `provideBrowserGlobalErrorListeners()`).
- Les composants (`App`, `Home`, `Products`) déclarent `standalone: true` et importent directement leurs dépendances (`RouterLink`, `RouterOutlet`, etc.) sans recourir à `AppModule`.

### Intégration UI (Bootstrap 5 & Bootstrap Icons)
- Les feuilles de style sont importées globalement dans [`src/styles.css`](./src/styles.css) :
  ```css
  @import "bootstrap/dist/css/bootstrap.min.css";
  @import "bootstrap-icons/font/bootstrap-icons.min.css";
  ```
- Les classes utilitaires et composants Bootstrap (`btn`, `btn-outline-primary`, `btn-outline-danger`, `table`, `card-body`, `p-3`, `ms-1`) ainsi que les icônes (`bi-check-circle`, `bi-circle`, `bi-trash`) sont utilisés dans les templates.

### Routage & Navigation
- Les routes sont déclarées dans [`src/app/app.routes.ts`](./src/app/app.routes.ts) :
  - `/home` → composant `Home`
  - `/prods` → composant `Products`
- Dans [`src/app/app.html`](./src/app/app.html), la navigation repose sur `routerLink` et le rendu des vues sur `<router-outlet></router-outlet>`.

### Syntaxe de Template (Control Flow `@if`, `@for`, `@else`)
- Dans [`src/app/products/products.html`](./src/app/products/products.html) :
  - `@if (products)` vérifie la présence de la liste des produits.
  - `@for (p of products; track p)` itère sur les produits pour générer les lignes du tableau.
  - `@if (p.selected) { ... } @else { ... }` affiche dynamiquement l'icône d'état (`bi-check-circle` ou `bi-circle`).

### Service Angular & Injection de Dépendances
- [`src/app/services/product.ts`](./src/app/services/product.ts) définit `ProductService` avec `@Injectable({ providedIn: 'root' })` :
  - Stocke la liste initiale en mémoire (`Computer`, `Printer`, `Smart Phone`).
  - Expose `getAllProducts()` pour récupérer la liste des produits.
  - Expose `deleteProduct(product)` pour retirer un produit par son `id`.
- [`src/app/products/products.ts`](./src/app/products/products.ts) injecte `ProductService` via le constructeur, charge les données dans `ngOnInit()`, et gère la suppression avec confirmation utilisateur (`handleDelete`).

---

## 5. Installation et Exécution

### Prérequis
- **Node.js** et **npm** (`packageManager` configuré : `npm@11.21.3`)

### Installer les dépendances
```bash
npm install
```

### Lancer le serveur de développement
```bash
npm start
# ou
ng serve
```
Ouvrez ensuite votre navigateur sur `http://localhost:4200/` :
- `http://localhost:4200/home` : page d'accueil (`Home`)
- `http://localhost:4200/prods` : gestion des produits (`Products`)

### Compiler le projet (Build)
```bash
npm run build
# ou
ng build
```
Les fichiers compilés sont générés dans le dossier `dist/`.

### Exécuter les tests unitaires
```bash
npm test
# ou
ng test
```
Les tests unitaires utilisent **Vitest** (`*.spec.ts`).
