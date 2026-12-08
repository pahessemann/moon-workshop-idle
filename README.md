# Atelier de la Lune

Un jeu incrémental (idle game) qui se joue dans le navigateur. Vous remettez en état un atelier abandonné au bord du cratère Shackleton, puis vous bâtissez une chaîne industrielle qui traverse dix mondes du Système solaire, de la Lune à une forge construite autour d’une étoile.

![Base glaciaire d’Europe en pleine production](docs/screenshots/hero.webp)

- **10 mondes**, chacun avec son décor, ses 10 machines, ses 4 installations à réparer et sa propre ressource.
- **Une vraie chaîne de production** : chaque monde consomme le produit du monde précédent. Trop d’usines et le stock s’épuise.
- **Une partie sans fin** : plans orbitaux, recherche, agrandissements de base et 16 familles de succès à paliers.
- **Un seul fichier** : HTML, CSS et JavaScript tiennent dans `index.html`. Aucune dépendance pour jouer.
- **Prêt pour le mobile** : installable depuis le navigateur, jouable sans réseau, et projets Android et iOS prêts à compiler.

## Jouer

Ouvrez `index.html` dans un navigateur moderne. Aucun serveur ni installation n’est nécessaire.

Pour servir le dossier en local, par exemple pour tester sur un téléphone du même réseau :

```bash
python3 -m http.server 8000
```

Puis ouvrez <http://localhost:8000>. Le dépôt peut aussi être publié tel quel avec GitHub Pages (Settings → Pages → branche `main`, dossier racine), puisque `index.html` est à la racine.

### Premiers pas

- Cliquez sur **Extraire du fer** ou appuyez sur Espace.
- Installez des machines pour automatiser l’extraction du fer et sa transformation en or.
- Dépensez l’or pour réparer les installations lunaires.
- La partie est sauvegardée dans le stockage local du navigateur. Les machines continuent de produire hors ligne, jusqu’à 8 heures au départ (jusqu’à 48 heures avec la recherche).
- Chaque réparation rapporte des plans orbitaux. Les quatre sites de la Lune réparés, Mars s’ouvre, puis les huit autres mondes, un par un.
- Une base complète peut ensuite être agrandie sans fin, sans rien perdre.

## Dix mondes

![Les dix mondes et leur chaîne matière → produit](docs/screenshots/mondes.webp)

La barre en haut de l’écran affiche les 10 mondes. Chacun a son décor, ses 10 machines, ses 4 installations à réparer, ses contrats et son bonus propre.

| Monde | Ouverture | Bonus du monde |
|---|---|---|
| Lune | dès le départ | aucun |
| Mars | 4 sites de la Lune réparés | extraction manuelle ×2 |
| Europe | 4 sites de Mars réparés | production ×1,25 |
| Io | 4 sites d’Europe réparés | événements ×2 |
| Titan | 4 sites d’Io réparés | machines −15 % |
| Ceinture | 4 sites de Titan réparés | production ×1,5 |
| Vénus | 4 sites de la Ceinture réparés | extraction manuelle ×3 |
| Mercure | 4 sites de Vénus réparés | production ×2 |
| Anneaux | 4 sites de Mercure réparés | machines −25 % et événements ×2 |
| Forge stellaire | 4 sites des Anneaux réparés | production ×3 |

<p>
  <img src="docs/screenshots/mars.webp" width="49%" alt="Base martienne, import d’or de la Lune">
  <img src="docs/screenshots/venus.webp" width="49%" alt="Cité des nuages de Vénus, sixième monde ouvert">
</p>

- **Navigation libre** : un clic sur un monde ouvert y emmène tout de suite. Chaque monde garde ses ressources, ses machines, ses fusions, ses réparations, son niveau de base et ses contrats.
- **Production en arrière-plan** : les mondes que vous ne regardez pas continuent de produire, en ligne comme hors ligne. La barre affiche leur production par seconde.
- **Réseau** : chaque monde ouvert ajoute +10 % de production partout.
- **Coûts par monde** : les machines, leurs seuils d’apparition et les réparations coûtent 6 fois plus cher à chaque monde (×6 sur Mars, ×36 sur Europe, jusqu’à ×10 M sur la Forge stellaire). Les machines produisent et consomment 3 fois plus à chaque monde. Après le prototype, une foreuse coûte 141 rouille sur Mars, contre 15 fer sur la Lune.
- **Prototypes** : sur chaque monde après la Lune, le premier exemplaire de chaque machine se paie avec les ressources des mondes précédents, à prélever dans leurs stocks : le produit et la matière du monde d’avant, plus le produit du monde encore avant. La première foreuse de Mars coûte 960 or et 3 840 fer. La première carotteuse d’Europe coûte 7 680 alliage, 30 720 rouille et 9 600 or. Le prix d’un prototype vaut 8 fois le prix local de la machine, et les exemplaires suivants se paient en ressources locales. Le bouton affiche « Prototype » et le prix en orange.
- **Ancien système de niveaux retiré** : il n’y a plus de départ vers Lune 2, Mars II, etc. Une ancienne sauvegarde est convertie au chargement : un monde qui avait dépassé le niveau 1 garde ses 4 sites réparés et reçoit un agrandissement par niveau au-delà du deuxième (Lune 3 devient base niveau 2). Les plans déjà gagnés sont conservés.
- Les plans, la recherche, les succès, le pack fondateur et les bonus de la boutique sont communs à tous les mondes.

## Chaîne de ressources

Chaque monde extrait sa propre matière et la raffine en un produit. À partir de Mars, les usines de raffinage ont aussi besoin du produit du monde précédent, importé en continu.

| Monde | Matière extraite | Produit raffiné | Importe |
|---|---|---|---|
| Lune | fer | or | rien |
| Mars | rouille | alliage | or de la Lune |
| Europe | glace | deutérium | alliage de Mars |
| Io | lave | soufre | deutérium d’Europe |
| Titan | méthane | polymère | soufre d’Io |
| Ceinture | roche | platine | polymère de Titan |
| Vénus | acide | céramique | platine de la Ceinture |
| Mercure | minerai | supraconducteur | céramique de Vénus |
| Anneaux | givre | hélium-3 | supraconducteur de Mercure |
| Forge stellaire | plasma | matière noire | hélium-3 des Anneaux |

- **Consommation réelle** : une usine de raffinage mange sa matière locale (le fer sur la Lune) en proportion de ce qu’elle produit. Les paliers, les fusions, les plans, la recherche et les surcharges accélèrent les deux à la fois. Trop d’usines pour trop peu d’extraction, et le stock fond : la carte du fer affiche « −174 / s · vide dans 10 s ». Une fois le stock vide, les usines ralentissent au rythme de l’extraction (« Pénurie · usines à 6 % ») et s’arrêtent s’il n’y a plus rien d’extrait. Chaque ligne d’usine affiche son taux de marche et sa consommation réelle. Le calcul est le même hors ligne et pour les mondes en arrière-plan.
- **Flux continu** : chaque usine de raffinage consomme par seconde sa matière locale et autant de produit importé, multiplié par un coefficient : ×1 sur Mars, ×1,5 sur Europe, puis +0,5 par monde jusqu’à ×5 sur la Forge stellaire. La ligne de la machine affiche les deux consommations.
- **Pénurie** : quand le stock du monde précédent est vide, les usines tournent au rythme de ce qu’il produit. La carte **Import** affiche le stock, la consommation et le pourcentage de marche des usines. Sans aucun import, elles s’arrêtent.
- **Réparations** : chaque installation coûte aussi 50 fois son prix en produit importé. Le hangar de Mars coûte 96 alliage et 4 800 or. Les agrandissements suivent la même règle à partir de Mars.
- **Couper l’import** : le bouton de la carte Import préserve le stock du monde précédent, par exemple pour y financer une réparation. Les usines de raffinage s’arrêtent alors.
- **Côté exportateur** : le taux du produit affiche la part envoyée au monde suivant, par exemple « +96 / s · −22 vers Mars ».
- La production en arrière-plan et la production hors ligne suivent la même chaîne, monde par monde, dans l’ordre.

## Une partie sans fin

- **Progression sans retour à zéro** : on ne recommence jamais un monde. Les machines, les ressources et les réparations restent acquises.
- **Plans orbitaux** : chaque site réparé en rapporte 1 sur la Lune, 2 sur Mars, et ainsi de suite jusqu’à 10 sur la Forge stellaire. Chaque agrandissement en rapporte aussi. Chaque plan obtenu ajoute +5 % de production, pour toujours.
- **Agrandissements sans fin** : une fois ses 4 sites réparés, un monde peut être agrandi (base niveau 2, 3, 4…). Chaque agrandissement donne +15 % de production sur ce monde, +1 au plafond du laser de forage, et un lot de plans qui grossit de 50 % à chaque niveau. Son coût est multiplié par 4 à chaque niveau. Sur la Lune, le premier coûte 3 600 or, le suivant 14 400.
- **Recherche** : l’onglet **Recherche**, à côté de **Machines**, permet de dépenser les plans dans 7 améliorations permanentes : production ×1,2 par niveau, extraction manuelle ×1,5, machines moins chères, capital à l’ouverture d’un monde, chance de filon, production hors ligne plus longue, et événements plus généreux. La production et l’extraction n’ont pas de niveau maximum.
- **Laser de forage limité** : son niveau ne peut pas dépasser le nombre de sites réparés plus un. Chaque agrandissement de la base relève aussi ce plafond de 1. Arrivé à la limite, la ligne affiche « Étape requise » jusqu’à la prochaine réparation ou au prochain agrandissement.
- **12 machines sur la Lune** : six nouvelles arrivent au fil de la production totale, de l’excavatrice titan (4 000 fer extrait) à la forge quantique (2,2 M), en passant par la raffinerie d’hélium-3, le canon électromagnétique, le réacteur à fusion et l’essaim de nanobots.
- **Paliers sans fin** : après 500 exemplaires, un nouveau palier tombe tous les 100.
- **Contrats sans fin** : après les 20 premiers, de nouveaux contrats sont tirés à la suite (paliers, produit raffiné, météorites, filons, bulles, agrandissement de la base), avec des plans, une surcharge ou 10 minutes de production à la clé.
- **Durée** : chaque monde coûte 6 fois plus cher que le précédent, et chaque agrandissement 4 fois plus que le précédent. Une simulation de la progression avec les réglages actuels (coûts ×6, production ×3, prototypes ×8) estime environ 85 jours pour ouvrir les dix mondes : 2 heures pour la Lune, puis un temps qui double à chaque monde, jusqu’à environ 43 jours pour la seule Forge stellaire. Les agrandissements prennent ensuite le relais sans fin.

## Machines, recherche et succès

<p>
  <img src="docs/screenshots/panel-machines.webp" width="32%" alt="Liste des machines avec stocks des mondes voisins et filtres">
  <img src="docs/screenshots/panel-recherche.webp" width="32%" alt="Onglet Recherche">
  <img src="docs/screenshots/panel-succes.webp" width="32%" alt="Onglet Succès">
</p>

### Repères visuels et liste des machines

Chaque ressource possède son propre emblème dessiné en SVG, qui change avec le monde actif. La liste des machines propose trois filtres : **Toutes**, **Minage** et **Production**, chacun avec le nombre de machines concernées. Ils ne s’affichent que sur l’onglet Machines. Le laser de forage apparaît avec les machines de minage.

Au-dessus de la liste, quatre cases montrent les stocks de matière brute et de produit raffiné du monde précédent et du monde actif (le monde suivant depuis la Lune). Elles forment une grille 2 × 2 sur grand écran et une seule ligne sur mobile. Chaque case porte l’emblème et la couleur de son monde, avec la mention « ici » pour le monde actif. Elle passe en orange quand le stock est vide et en gris tant que le monde n’est pas débloqué. En changeant de planète, les cases suivent les nouveaux stocks.

### Fusion des machines

- 50 machines identiques fusionnent en une variante **Bronze**. Puis 5 Bronze donnent un **Argent**, 5 Argent un **Or**, et ainsi de suite jusqu’à **Platine**, **Diamant** et **Stellaire**, sans limite.
- Chaque lot de 50 machines fusionnées ajoute +10 % à ce type de machine.
- La fusion libère la place dans le décor : une seule machine teintée, avec halo et reflets, remplace les 50 sprites.
- Un bouton apparaît en haut de la scène dès qu’une fusion est possible. Chaque ligne de machine affiche aussi ses variantes, son bonus et sa progression.

### Succès

L’onglet **Succès**, à côté de **Machines** et **Recherche**, suit 16 familles de succès à paliers. Chaque palier atteint donne une récompense permanente, conservée pour toujours et partagée par tous les mondes :

| Famille | Objectif | Récompense par palier |
|---|---|---|
| Main de fer | coups d’extraction (6 paliers) | +10 % extraction |
| Ferrailleur | matières brutes extraites sur tous les mondes, ×1 000 à chaque palier, sans fin | +5 % production |
| Mécanicien | produits raffinés sur tous les mondes, ×1 000 à chaque palier, sans fin | +5 % production |
| Flotte lunaire | machines sur un même monde, sans fin | +3 % production |
| Grand voyageur | sites réparés et agrandissements cumulés sur tous les mondes, sans fin | plans orbitaux (la moitié de l’objectif) |
| Sous-traitant | contrats remplis sur tous les mondes, sans fin | +4 % production |
| Spécialiste | exemplaires d’une même machine, sans fin | +5 % production |
| Collection complète | types de machines en service (3 paliers) | +10 % production |
| Savant | niveaux de recherche (6 paliers) | +5 % production |
| Prospecteur | filons trouvés (5 paliers) | +10 % extraction |
| Cadence parfaite | extractions en rythme (2 paliers) | +15 % extraction |
| Chasseur de météores | météorites et caisses (6 paliers) | +10 % événements |
| Collecteur | bulles de collecte (5 paliers) | +10 % événements |
| Alchimiste | fusions réalisées, sans fin | +5 % production |
| Explorateur | mondes ouverts (9 paliers) | +10 % production |
| Logisticien | ressources acheminées d’un monde à l’autre, ×1 000 à chaque palier, sans fin | +5 % production |

Une pastille sur l’onglet indique les succès pas encore consultés. Une partie existante reçoit tout de suite les succès déjà mérités.

## Un atelier vivant

![Base lunaire agrandie, machines en activité](docs/screenshots/scene-lune.webp)

### Votre base grandit sous vos yeux

- **Machines dans la scène** : chaque machine achetée est larguée sur le sol avec sa rétrofusée, puis se met au travail. Les foreuses vibrent, les rovers roulent, les fonderies et la raffinerie fument, le canon tire, le réacteur pulse, la forge lance des étincelles et l’essaim de nanobots tourbillonne au-dessus de la base. Des chiffres de production montent au-dessus des machines. Au-delà du nombre affichable pour chaque type, la machine déjà posée s’illumine.
- **Bulles de collecte** : toutes les 7 à 15 secondes, une machine propose un bonus. Cliquez dessus dans les 9 secondes.
- **Paliers** : à 10, 25, 50, 100, 150, 200, 300, 400 et 500 exemplaires, puis tous les 100, la production de cette machine double. La barre orange sous chaque machine montre le prochain palier.
- **Achat ×1, ×10 ou Max** : sélecteur en haut de la liste des machines, mémorisé d’une partie à l’autre.
- **Filons** : chaque extraction manuelle a 4 % de chances de rapporter 8 fois plus.
- **Contrats** : sous la carte des sites, avec des ressources, des bonus permanents, des plans ou une surcharge à réclamer.

### Événements et ambiance

- **Cadence** : enchaînez les extractions à moins d’une seconde d’intervalle pour augmenter le rendement du clic, jusqu’à ×2 après 21 coups.
- **Météorites** : elles tombent près de l’atelier toutes les 45 à 90 secondes. Cliquez dessus dans les 16 secondes pour récupérer une grosse quantité de matière brute.
- **Caisses de ravitaillement** : elles descendent en parachute, donnent du produit raffiné et déclenchent une surcharge qui double toute la production pendant 30 secondes.
- **Scène animée** : les drones de collecte se multiplient avec vos foreuses, rovers et convois. Les fonderies font jaillir des étincelles de l’atelier, et l’image s’éclaire à chaque site remis en service.
- **Son** : effets courts générés par le navigateur, à couper avec le bouton **Son** de la barre du haut. Ce choix est mémorisé.
- Avec le réglage système « réduire les animations », la scène reste fixe et les événements apparaissent sans trajectoire.

## Interface fixe et mobile

![Les trois vues sur mobile : Atelier, Missions et Machines](docs/screenshots/mobile-trio.webp)

Le jeu tient toujours dans l’écran, comme une application. La page ne défile jamais, seules les listes défilent à l’intérieur de leur panneau.

- **Ordinateur et tablette à l’horizontale** : trois colonnes sur toute la hauteur (missions, atelier, production). Sur les écrans bas, l’en-tête et les cartes ressources se compactent.
- **Mobile et tablette à la verticale** : une barre en bas bascule entre trois vues plein écran, Atelier, Missions et Machines. Une pastille orange signale une réparation prête, un contrat à réclamer ou des plans et succès en attente. La dernière vue ouverte est mémorisée.
- **Journal de bord** : il devient le quatrième onglet du panneau de production (icône de liste) et garde les 30 dernières opérations.
- **Gains hors ligne** : l’encart flotte au-dessus du jeu et se ferme d’un toucher ou tout seul après 25 secondes.

## Financement

<img src="docs/screenshots/boutique.webp" width="360" align="right" alt="Fenêtre Bonus de production et pack fondateur">

Le bouton **Bonus** de la barre du haut ouvre la fenêtre de ravitaillement :

- **Surcharge longue** : une publicité récompensée double la production pendant 1 heure, cumulable jusqu’à 6 heures, y compris hors ligne. Le bouton affiche le temps restant.
- **Livraison express** : une publicité donne 30 minutes de production tout de suite, au plus toutes les 20 minutes.
- **Retour hors ligne** : le message d’accueil propose de doubler les gains contre une publicité.
- **Pack fondateur** (4,99 € proposé) : production ×1,5 pour toujours, bonus sans publicité, 10 plans offerts et insigne Fondateur. Il est enregistré à part et survit à **Nouvelle partie**.

Aucune publicité ne s’affiche sans clic du joueur.

<br clear="right">

### Brancher de vrais comptes

Les réglages sont au début du script, dans `MONETIZATION` :

1. **Publicités** : renseigner `adsenseClient` avec l’identifiant `ca-pub-…` d’un compte Google AdSense accepté pour les jeux H5 (H5 Games Ads). Le jeu appelle alors l’API Ad Placement (`adBreak` de type `reward`). Mettre `adTest: true` pour recevoir les publicités de test de Google pendant les essais. Pour les joueurs européens, Google demande aussi une plateforme de consentement certifiée.
2. **Paiement** : créer un lien de paiement Stripe à 4,99 €, régler sa redirection après paiement vers `index.html?soutien=merci`, puis le coller dans `founderPaymentUrl`.
3. Passer `demo` à `false`. Tant qu’il vaut `true` et qu’aucun compte n’est branché, les publicités sont simulées par une fenêtre de 5 secondes et le pack fondateur s’active sans paiement, pour pouvoir tout tester.

Dans l’application mobile, AdMob remplace AdSense et le paiement du store remplace Stripe. Voir [Application mobile](docs/application-mobile.md).

## Application mobile

Le même `index.html` sert au site et à l’application.

- **Depuis le navigateur** : le jeu s’installe comme une application (Chrome sur Android, « Sur l’écran d’accueil » sur iPhone) et se rouvre sans réseau.
- **Sur les stores** : `android/` et `ios/` sont des projets Capacitor 9, avec icône, écran de démarrage, bouton retour Android et publicités AdMob en mode test.

```bash
npm install
npm run android   # prépare www/, synchronise et ouvre Android Studio
```

Le guide [docs/application-mobile.md](docs/application-mobile.md) détaille ce qui est prêt, les comptes à créer et la liste à suivre avant publication.

## Structure du projet

```text
index.html             le jeu complet : HTML, CSS et JavaScript dans un seul fichier
lunar-workshop.webp    décor de la Lune
lunar-machines.webp    planche des machines lunaires (foreuse, rover, fonderie, convoi)
lunar-machines-2.webp  planche des machines lunaires (raffinerie, canon, réacteur, forge)
worlds/                décors des neuf autres mondes (<monde>.webp) et leurs planches de machines (<monde>-a.webp, <monde>-b.webp)
*.png                  sources d’origine des images, que le jeu ne charge plus
manifest.webmanifest   fiche de l’application installable
sw.js                  cache pour jouer sans réseau
icons/                 icônes du site et de l’application installable
assets/                sources des icônes et écrans de démarrage natifs
android/, ios/         projets Capacitor
scripts/build-www.mjs  copie dans www/ les fichiers embarqués par l’application
docs/screenshots/      captures de ce README
```

## Crédits

- Illustration `lunar-workshop.png` : visuel original généré pour ce prototype avec OpenAI ImageGen.
- Les sprites `lunar-machines.png` sont une planche originale 2×2 générée avec OpenAI ImageGen pour les machines du jeu.
- La planche `lunar-machines-2.png` (raffinerie, canon, réacteur, forge) a été générée de la même façon, avec la première planche comme référence de style.
- Les décors et les planches de machines du dossier `worlds/` ont été générés avec OpenAI ImageGen, dans le même style que les visuels lunaires.
- Les emblèmes des ressources et les icônes de l’interface sont dessinés en SVG dans `index.html`.

## Limites connues

- **Pack fondateur** : le jeu ne dispose d’aucun serveur, donc le déblocage du pack se fait dans le navigateur. Quelqu’un qui connaît l’adresse de retour peut l’activer sans payer. Pour l’empêcher, il faudra un petit serveur qui vérifie le paiement auprès de Stripe.
- **Mode démo actif** : `demo` vaut `true` dans le dépôt. Publicités et paiement restent simulés tant que les comptes ne sont pas branchés.
- **Sauvegarde locale** : la partie vit dans le navigateur qui l’a créée. Elle ne se synchronise pas entre appareils, et vider les données du site l’efface.
- **Téléphone à l’horizontale** : à 844 × 390, la liste des machines ne dispose que d’environ 77 pixels de hauteur. La vue verticale reste la plus confortable.
- **Poids des images** : les décors et planches pèsent 10,4 Mo au total en WebP (de 200 à 650 Ko par fichier).
- **Durée de jeu** : les 85 jours viennent d’un modèle de progression. Ils n’ont pas été mesurés sur de vraies parties.

