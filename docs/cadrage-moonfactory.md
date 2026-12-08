# Cadrage · MoonFactory

> Statut : cadrage d’un futur projet, rien n’est développé. Rédigé le 7 décembre 2026 à partir de l’Atelier de la Lune.
> Nom retenu par Paul : **MoonFactory**, identique en français et en anglais. Il prolonge moon-workshop-idle : après l’atelier de la Lune, l’usine de la Lune.
> Dépôt prévu : pahessemann/moonfactory, dédié, sur le compte personnel. Il n’est pas encore créé.
> Genre : automatisation d’usine dans l’esprit de Satisfactory, en 2D, sur un plateau découpé en cases comme un échiquier.
> Historique : une piste Clash of Clans et Rise of Empires, puis une piste Clash Royale, ont été écartées parce qu’elles demandent un serveur.

## En une phrase

Sur chaque monde, un îlot de 8 × 8 cases flotte dans l’espace avec ses filons, ses rochers et ses cratères : vous y posez extracteurs, convoyeurs et usines pour monter des chaînes automatiques, livrer l’ascenseur orbital, doubler la surface de l’îlot et ouvrir le monde suivant.

## Ce que l’on prend à Satisfactory

| Satisfactory | MoonFactory |
|---|---|
| Filons pauvres, normaux et riches | cases de filon à 30, 60 ou 120 unités par minute |
| Convoyeurs de plusieurs vitesses | 3 niveaux de convoyeur, débloqués par les livraisons |
| Recettes à une ou deux entrées | 4 à 6 objets par monde, de la matière brute au produit |
| Réseau électrique | énergie commune au plateau, une pénurie ralentit toutes les machines |
| Ascenseur spatial et ses phases | ascenseur orbital et ses 4 phases par monde |
| Monde ouvert en 3D | îlot en 2D qui s’agrandit comme dans un skyblock, vu de dessus en légère perspective |

## Pourquoi ce projet

- **Il prolonge l’idle** : l’idle raconte déjà une chaîne de production. Ici, le joueur construit cette chaîne case par case.
- **Aucun serveur** : tout se joue et se sauvegarde dans le navigateur, comme l’idle.
- **Un petit îlot en fait un casse-tête** : la place est comptée, les filons sont mal placés, les rochers gênent. Chaque agrandissement relance le problème avec plus de place et de nouveaux filons.
- **Il reprend l’existant** : décors, machines, emblèmes, sons, chaîne des 10 mondes, monétisation et interface fixe.

## Public et plateformes

- Joueurs de jeux d’automatisation et de casse-têtes, et joueurs de l’Atelier de la Lune.
- Navigateur sur ordinateur et sur mobile, sans installation.
- Français et anglais dès le lancement, avec un dictionnaire unique, la langue du navigateur au premier lancement et un sélecteur.

## Les piliers

1. **Voir la matière circuler** : chaque objet avance sur les convoyeurs, un goulot se repère d’un coup d’œil.
2. **Une place comptée** : on commence sur 8 × 8 cases, chaque case gagnée se mérite.
3. **Une usine qui tourne seule** : elle continue de produire quand on ferme le jeu, jusqu’à 8 heures.
4. **Aucune erreur définitive** : démonter une pièce rembourse tout son prix.

## Boucle de jeu

```mermaid
flowchart LR
  A[Poser un extracteur sur un filon] --> B[Relier par convoyeur]
  B --> C[Transformer en usine]
  C --> D[Livrer l’ascenseur orbital]
  D --> E[Nouvelles pièces et plateau agrandi]
  E --> F[Optimiser le plan]
  F --> A
  D --> G[Phase 4 : monde suivant ouvert]
```

## Mécaniques

### L’îlot, à la manière des skyblocks

- Chaque monde commence par **un îlot de 8 × 8 cases**, comme un échiquier, qui flotte dans le vide devant le décor du monde de l’idle.
- **Chaque agrandissement double la surface** : un bloc de la taille de l’îlot actuel vient s’accrocher sur le côté que le joueur choisit.

| Agrandissement | Taille de l’îlot | Cases | Débloqué par |
|---|---|---|---|
| départ | 8 × 8 | 64 | ouverture du monde |
| 1 | 16 × 8 | 128 | phase 1 |
| 2 | 16 × 16 | 256 | phase 2 |
| 3 | 32 × 16 | 512 | phase 3 |
| 4 | 32 × 32 | 1 024 | phase 4, qui ouvre aussi le monde suivant |
| 5 | 64 × 32 | 2 048 | commandes sans fin, coût très élevé |
| 6 | 64 × 64 | 4 096 | commandes sans fin, coût très élevé |

- Chaque monde a **une carte complète de 64 × 64 cases**, la même pour tous les joueurs. Le côté choisi décide de la partie découverte, donc des filons obtenus. Les filons riches sont loin du centre.
- La carte est générée à partir d’une graine fixe, puis les points clés (filons riches, passages entre rochers) sont retouchés à la main.
- Le bloc ajouté arrive en flottant et s’accroche à l’îlot avec une petite animation.
- Types de cases : sol libre, filon (pauvre, normal ou riche), rocher, cratère (franchissable par un pont), quai d’import, et les 2 × 2 cases de l’ascenseur orbital.

### Les pièces

Chaque pièce occupe une case, se pose d’un toucher et se tourne d’un second toucher.

| Pièce | Rôle | Machine de l’idle reprise |
|---|---|---|
| Extracteur | se pose sur un filon et sort la matière | foreuse du monde |
| Convoyeur | transporte un objet par case, dans un sens | véhicule du monde |
| Séparateur et fusionneur | divise ou réunit les flux | nouveaux |
| Pont | fait passer un convoyeur au-dessus d’un autre ou d’un cratère | nouveau |
| Fonderie | transforme une entrée en un objet | fonderie du monde |
| Assembleur | combine deux entrées | atelier d’assemblage du monde |
| Raffinerie | dernière étape vers le produit du monde | raffinerie du monde |
| Générateur | fournit l’énergie du plateau | réacteur du monde |
| Stockage | tampon de 100 objets | nouveau |
| Ascenseur orbital | reçoit les livraisons, 2 × 2 cases | ascenseur orbital |

### Les recettes et la chaîne des mondes

- Chaque monde garde la matière et le produit de l’idle : fer et or sur la Lune, rouille et alliage sur Mars, jusqu’au plasma et à la matière noire sur la Forge stellaire.
- Entre les deux, 2 à 4 objets intermédiaires par monde (lingot, plaque, engrenage sur la Lune). Il faut une trentaine d’emblèmes nouveaux pour l’ensemble.
- À partir de Mars, le **quai d’import** reçoit le produit du plateau précédent au rythme où ce plateau l’envoie à son ascenseur. On retrouve la règle de l’idle : un plateau mal réglé affame le suivant.

### L’énergie

- Chaque machine consomme de l’énergie, chaque générateur en fournit.
- Si la demande dépasse l’offre, toutes les machines du plateau ralentissent dans la même proportion. Le compteur affiche par exemple « Énergie 120 / 150 · machines à 80 % ».

### L’ascenseur orbital et les phases

- Chaque monde a **4 phases**, comme les 4 installations à réparer dans l’idle. Une phase demande une quantité de certains objets, livrée par convoyeur à l’ascenseur.
- Chaque phase double la surface de l’îlot et débloque des pièces ou un meilleur convoyeur.
- La phase 4 ouvre le monde suivant.
- Après la phase 4, l’ascenseur propose des **commandes sans fin** de plus en plus grosses, qui rapportent des plans orbitaux.

### Une règle propre à chaque monde

| Monde | Matière → produit | Règle du plateau |
|---|---|---|
| Lune | fer → or | aucune, plateau d’apprentissage |
| Mars | rouille → alliage | tempêtes : l’énergie solaire tombe à 50 % une minute sur cinq |
| Europe | glace → deutérium | glace fine : seuls les convoyeurs passent sur certaines cases |
| Io | lave → soufre | coulées : cases inconstructibles, sauf pour les générateurs géothermiques |
| Titan | méthane → polymère | lacs : beaucoup de cases à franchir par des ponts |
| Ceinture | roche → platine | îlots séparés, reliés par des lanceurs |
| Vénus | acide → céramique | énergie éolienne seulement, qui varie |
| Mercure | minerai → supraconducteur | jour et nuit : solaire double le jour, nul la nuit |
| Anneaux | givre → hélium-3 | les bords opposés du plateau se rejoignent |
| Forge stellaire | plasma → matière noire | énergie abondante, mais l’îlot s’arrête à 16 × 16 |

### Progression longue

- **Plans orbitaux** : gagnés par les phases, les commandes et les succès. Ils achètent des améliorations permanentes (vitesse des extracteurs, capacité des convoyeurs, durée hors ligne).
- **Plans enregistrés** : copier une zone du plateau et la recoller ailleurs, avec 3 emplacements au départ.
- **Records** : production maximale de chaque produit par minute, pour chaque plateau, à battre soi-même.
- **Succès à paliers** : même système que l’idle, avec des récompenses permanentes.
- **Durée visée** : environ 1 heure pour la Lune, 30 à 50 heures pour ouvrir les 10 mondes, puis les commandes sans fin et les records.

## Reprise de l’existant

| Élément | Réutilisation | Travail restant |
|---|---|---|
| 10 décors de mondes | arrière-plan autour de chaque plateau | assombrir sous le plateau pour la lisibilité |
| 20 planches de machines | pièces vues en légère perspective, comme des pièces d’échecs | réduire à la taille d’une case, versions tournées |
| Emblèmes des 20 ressources | matières et produits | une trentaine d’objets intermédiaires à dessiner |
| Chaîne matière, produit, import | recettes et quais d’import | aucun |
| Plans, recherche, succès | progression longue | adapter les récompenses |
| Monétisation, son, interface fixe | boutique, ambiance, écran mobile | nouvelles offres |

**À créer** :

- le plateau en canvas, avec la pose, la rotation, le démontage et le zoom au pincement ;
- la simulation des objets sur les convoyeurs ;
- les convoyeurs animés, les ponts, les séparateurs ;
- les 10 cartes de 64 × 64, générées puis retouchées, et leurs phases ;
- le choix du côté et l’animation du bloc qui s’accroche ;
- le calcul de la production hors ligne.

## Technique

- **Client** : HTML, CSS et JavaScript sans dépendance, comme l’idle, avec un rendu en canvas 2D.
- **Simulation** : 20 pas par seconde, en nombres entiers, chaque objet occupe une place sur un convoyeur. Elle se rejoue à l’identique, ce qui permet de tester l’équilibrage sans affichage.
- **Plateaux en arrière-plan et hors ligne** : le jeu mesure le débit stable de chaque plateau, puis l’applique au temps écoulé, avec la même chaîne d’import que l’idle. Seul le plateau affiché est simulé objet par objet.
- **Sauvegarde** : locale, avec un export de fichier.
- **Écran** : le plateau occupe tout l’écran, la barre des pièces est en bas sur mobile.

## Financement

- **Publicités récompensées facultatives** : doubler la production hors ligne au retour, ou débloquer un emplacement de plan pour 24 heures.
- **Pack de soutien** : des apparences de plateau (marbre, bois d’échiquier, métal), des apparences de convoyeurs, des emplacements de plan en plus.
- Aucune publicité imposée.

## Étapes

| Étape | Contenu | Critère pour passer à la suite |
|---|---|---|
| 0 · Mise en place | dépôt dédié, copie des visuels utiles, dictionnaire fr et en | le jeu vide s’ouvre dans les deux langues |
| 1 · Prototype | plateau 8 × 8 de la Lune, extracteur, convoyeur, fonderie, générateur, ascenseur | monter une chaîne de trois pièces est amusant |
| 2 · Lune complète | 4 phases, îlot jusqu’à 32 × 32, séparateurs et ponts, sauvegarde, hors ligne | la Lune tient environ une heure sans blocage |
| 3 · Chaîne | Mars et Europe, quais d’import, plans orbitaux, mobile | 5 testeurs veulent ouvrir le troisième monde |
| 4 · Version complète | 10 plateaux, commandes sans fin, succès, records, monétisation | aucun plateau impossible, aucun texte manquant en fr ou en en |

## Risques

| Risque | Conséquence | Réponse prévue |
|---|---|---|
| Lisibilité sur téléphone | un îlot de 32 × 32 ou 64 × 64 devient illisible | zoom au pincement, vue d’ensemble, gros contours, objets en couleurs nettes |
| Plateau bloqué par un mauvais agencement | abandon | démontage remboursé à 100 %, aucun coût caché |
| Difficulté des plateaux | trop facile ou trop dur | tester chaque plateau avec la simulation sans affichage avant de le publier |
| Volume des cartes à concevoir | retard | génération par graine, retouches dans un éditeur simple réutilisé pour les 10 mondes |
| Mauvais choix de côté | filon important hors de portée | la carte complète reste visible en transparence avant de choisir |
| Ressemblance avec Satisfactory, Factorio ou shapez | problème juridique | le genre est libre, noms, visuels et interface restent ceux de l’univers de l’atelier |
| Nom déjà porté par d’autres | confusion, recherche moins visible | vérifié le 7 décembre 2026 : un ancien jeu idle « Moon Factory » d’ETH.TOWN et un studio Moonfactory SC existent, sans jeu Steam du même nom. Vérifier les marques déposées avant la publication. |

## Questions ouvertes

1. **Hors ligne** : l’usine continue de produire jeu fermé, comme dans l’idle, ou seulement quand on joue, comme dans Satisfactory ?
