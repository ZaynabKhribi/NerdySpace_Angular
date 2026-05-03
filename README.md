# NerdySpace - Système de gestion de bibliothèque


## Structure du projet

Le projet est divisé en deux dossiers principaux :
- `NerdySpace1/`: API backend Node.js/Express connectée à MongoDB
- `frontNerdySpace/`: application frontend Angular 17

---

##  Commandes Angular courantes utilisées

Pendant le développement du frontend, plusieurs commandes Angular CLI ont été utilisées pour générer rapidement l’application. Voici les principales :

### 1. Génération de composants standalone
Comme l’application utilise Angular 17 avec des composants standalone, les composants sont créés sans AppModule.
```bash
# Exemple de génération de composants
ng g c components/books/book-list
ng g c components/books/book-form
ng g c components/categories/category-list
```


### 2. Génération de services
Les services gèrent les communications HTTP avec le backend Node.js.
```bash
# Exemple de génération de services
ng g s services/book
ng g s services/category
```

### 3. Ajout de Bootstrap pour le style
Bootstrap a été utilisé pour gérer rapidement le design, les formulaires et le responsive.
```bash
npm install bootstrap bootstrap-icons
```
Puis importé globalement dans l’application (dans styles.css ou angular.json) :
```css
@import "bootstrap/dist/css/bootstrap.min.css";
@import "bootstrap-icons/font/bootstrap-icons.css";
```

---

##  Explications du code

### 🖼️ Comment les images (couvertures de livres) sont gérées
L’application ne stocke pas directement les fichiers images dans le backend.
À la place, elle utilise un champ :
coverImage: string;
 **Deux cas possibles :**
 1/Si coverImage contient une valeur, Angular l’affiche directement :
 <img [src]="book.coverImage">

2/Aucune image fournie
L’application utilise automatiquement l’ISBN pour récupérer une image :

<img [src]="book.coverImage || 'https://covers.openlibrary.org/b/isbn/' + book.isbn + '-L.jpg'">


###  Composants standalone et Change Detection
- **Architecture standalone :
** Chaque composant est défini avec `standalone: true` et gère ses propres dépendances via `imports: [...]` array (e.g., `CommonModule`, `ReactiveFormsModule`, `RouterLink`).
- **ChangeDetectorRef :
** Comme les données sont chargées de manière asynchrone depuis l’API, on injecte`ChangeDetectorRef` dans certains composants. Après réception des données, on appelle : `this.cdr.detectChanges()` 
Cela force Angular à mettre à jour l’interface utilisateur correctement.
```typescript
this.categoryService.getCategories().subscribe(data => {
  this.categories = data;
  this.cdr.detectChanges(); 
});
```

### Paramètres de route
Pour réutiliser les composants (comme `book-form` utilisé à la fois pour ajouter et modifier un livre), l’application vérifie les paramètres de route dans `ngOnInit`.Si un `id` est présent dans l’URL (ex :`/books/edit/123`),  le composant passe en mode "édition" et charge les données du livre pour pré-remplir le formulaire.