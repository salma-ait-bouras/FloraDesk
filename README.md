# FloraDesk

FloraDesk est une petite application web de gestion du stock d'une pépinière. Son interface est écrite en français. Le projet utilise HTML, des modules JavaScript et Tailwind CSS. Les données sont enregistrées dans le `localStorage` du navigateur : il n'y a ni serveur applicatif ni base de données distante.

## Fonctionnalités

- Affichage d'indicateurs sur les plantes et le stock.
- Consultation, ajout, modification et suppression de plantes.
- Recherche par nom courant ou scientifique.
- Filtrage par catégorie ou par stock faible, et tri par nom, prix ou quantité.
- Affichage de la météo actuelle et d'un conseil selon le risque de précipitations pour une ville choisie.
- Interface adaptée aux écrans mobiles et aux grands écrans, avec un menu latéral repliable.

## Lancer le projet

1. Ouvrez le dossier `FloraDesk` dans Visual Studio Code.
2. Lancez `index.html` avec l'extension **Live Server** (bouton « Go Live »).

La page s'ouvrira dans votre navigateur. Une connexion Internet est nécessaire pour charger Tailwind CSS et les données météo.
## Structure des fichiers

```text
FloraDesk/
├── index.html          # Tableau de bord
├── Inventaire.html     # Inventaire et formulaire d'ajout/modification
├── meteo.html          # Page de météo agricole
├── plants.json         # Données initiales des plantes
├── README.md           # Cette documentation
└── js/
    ├── main.js         # Point d'entrée et liaison des fonctionnalités
    ├── stockData.js    # Lecture des données depuis localStorage ou plants.json
    ├── ui.js           # Cartes des plantes et fenêtres de dialogue
    ├── modifierData.js # Validation, ajout et modification
    ├── statistique.js  # Calcul des indicateurs de stock
    ├── filter.js       # Recherche, filtres et tri
    └── meteoAPI.js     # Géocodage, météo et conseil
```

## Explication du code

### Pages HTML

- **`index.html`** contient la barre latérale et les indicateurs du tableau de bord : références en stock, unités disponibles, valeur totale et plantes à faible stock. JavaScript remplit ces valeurs dans des éléments tels que `kpi-units`.
- **`Inventaire.html`** contient la grille `plant-grid`, la recherche, les sélecteurs de catégorie et de tri, le filtre de stock critique et une fenêtre `<dialog>` avec le formulaire d'ajout et de modification. Le formulaire comprend le nom, la catégorie, l'exposition, la quantité, le prix et une URL d'image facultative.
- **`meteo.html`** contient le champ de ville (Rabat par défaut), les zones d'affichage de la température, du vent et des précipitations, ainsi que le bouton de recherche météo.
- Les trois pages chargent **`js/main.js`** comme module. Ce fichier vérifie la présence des éléments avant de leur associer des événements, afin de pouvoir être chargé sur toutes les pages.
- Tailwind CSS est chargé depuis un CDN. Ses classes présentes dans le HTML définissent les couleurs, la mise en page et les espacements.

### `js/main.js` — Démarrage et coordination

Ce fichier importe les fonctions des autres modules. Il gère l'ouverture et la fermeture du menu latéral sur petit écran, affiche les plantes et les statistiques, puis relie les événements de recherche, de filtre, de tri et les boutons d'ajout, de modification et de suppression. Lors de l'envoi du formulaire, il lance la validation puis l'ajout ou la modification, réaffiche la liste et ferme la fenêtre.

### `js/stockData.js` — Chargement et stockage des données

`chargerDonnees()` cherche d'abord la clé `data` dans `localStorage`. Si elle n'existe pas, le programme charge `plants.json` avec `fetch`, récupère son tableau `plants` et enregistre une copie dans le navigateur. Les chargements suivants utilisent cette copie.

`fetchdata()` effectue la requête JSON et affiche les erreurs dans la console en cas d'échec. Le `localStorage` est propre au navigateur et à l'appareil utilisés. Effacer les données du site peut donc supprimer les modifications. Modifier `plants.json` ne remplace pas une copie déjà enregistrée : pour recharger les données initiales du fichier, il faut supprimer la clé `data` dans les outils de stockage du navigateur.

### `js/ui.js` — Affichage et fenêtres

`afficher()` crée une carte pour chaque plante et l'ajoute à la grille. Si aucun résultat n'est disponible, un message est affiché. Une quantité inférieure à 5 déclenche l'étiquette « Stock faible ». `openmodal()` et `closemodal()` relient les boutons à l'ouverture ou à la fermeture du formulaire. `supprimer(id)` retire la plante correspondante et enregistre la nouvelle liste dans `localStorage`.

### `js/modifierData.js` — Validation, ajout et modification

`validation()` vérifie le format du nom, de la quantité, du prix et de l'URL de l'image. En cas d'erreur, une boîte `alert` s'affiche. `ajouter()` construit une nouvelle fiche avec un identifiant basé sur l'heure, récupère les valeurs du formulaire et enregistre la fiche dans `localStorage`.

`modifier(id)` fonctionne de deux façons : avec un identifiant, elle retrouve la plante, remplit le formulaire et ouvre la fenêtre ; sans identifiant, elle met à jour la plante en cours de modification et enregistre la liste.

### `js/statistique.js` — Indicateurs

- `TStock()` affiche le nombre de fiches de plantes dans chaque élément ayant la classe `stockCount`.
- `statique()` additionne les quantités et calcule la valeur du stock en multipliant chaque quantité par son prix unitaire.
- `TUnite()` compte les catégories distinctes ayant au moins une plante en stock.
- `critique()` compte les plantes dont la quantité est inférieure ou égale à 5.

### `js/filter.js` — Recherche, filtres et tri

`activerRecherche()` cherche dans les noms courants et scientifiques. `activerFiltreCategorie()` compare la catégorie sélectionnée avec celle de chaque plante. `activerFiltreCritique()` affiche les plantes dont la quantité est inférieure à 5, ou rétablit la liste complète. `trierPlantes()` trie une copie de la liste par nom, prix ou quantité afin de ne pas modifier directement les données d'origine.

### `js/meteoAPI.js` — Météo

`fetchGeocoding()` transforme le nom d'une ville en coordonnées à l'aide du service de géocodage Open-Meteo. `meteo()` demande la température, la vitesse du vent et les précipitations actuelles, ainsi que la probabilité maximale de précipitations pour la journée. `conseil()` choisit un conseil selon cette probabilité. `afficherMeteo()` affiche les résultats et relance la recherche lorsque l'utilisateur clique sur le bouton.

### `plants.json` — Données initiales

Le fichier contient un tableau `plants`. Chaque fiche comprend un identifiant, un nom, un nom scientifique, une catégorie, l'exposition, la fréquence d'arrosage, la quantité, le prix et une URL d'image. La version actuelle contient 120 plantes, réparties à parts égales entre cinq catégories.

## Comportements à connaître

- L'indicateur nommé **« Références en stock »** affiche actuellement le nombre de catégories distinctes en stock, et non le nombre de fiches de plantes.
- Le seuil de stock faible varie selon l'endroit : l'indicateur du tableau de bord inclut une quantité de 5, tandis que le filtre et l'étiquette des cartes ne prennent en compte que les quantités inférieures à 5.
- La recherche, le filtre et le tri fonctionnent séparément. Utiliser l'un d'eux peut réafficher la liste complète et remplacer le résultat d'un autre.
- Le formulaire d'ajout enregistre la catégorie et l'exposition, mais ne demande ni `scientificName` ni `watering`.

## Format d'une fiche plante

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://example.com/plante.jpg"
}
```

Les catégories utilisées dans les données du projet sont : `Aromatique`, `Plante d'intérieur`, `Arbre fruitier`, `Succulente` et `Plante ornementale`.



