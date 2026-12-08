# Passage en application mobile

> Préparé le 8 décembre 2026. Le jeu reste un seul fichier `index.html`, partagé par la version web et par l’application. Rien n’a encore été compilé ni publié sur un store.

## Ce qui est prêt

| Élément | État |
|---|---|
| Images | les 30 PNG passent en WebP : 65 Mo → 10,4 Mo. Le jeu charge les WebP, les PNG restent dans le dépôt comme sources. |
| Application web installable | `manifest.webmanifest`, icônes 192 et 512, icône adaptée aux masques ronds d’Android, icône Apple. Sur Android, Chrome propose « Installer l’application ». Sur iPhone, Safari → Partager → « Sur l’écran d’accueil ». |
| Jeu sans réseau | `sw.js` met en cache la page, les icônes et les dix décors dès la première visite, puis les planches de machines de chaque monde visité. Un rechargement sans réseau rouvre le jeu. |
| Écran du téléphone | encoche et barre de gestes respectées (`viewport-fit=cover` et marges `safe-area`), pas de zoom au double toucher, pas de sélection de texte ni de rebond de page. |
| Projet Android | `android/`, généré par Capacitor 9 : SDK minimum 26 (Android 8), SDK cible 37. Icônes et écran de démarrage générés. |
| Projet iOS | `ios/`, généré par Capacitor 9 avec Swift Package Manager. Icône et écran de démarrage générés. |
| Bouton retour Android | ferme la fenêtre ouverte (boutique, gains hors ligne). Sans fenêtre ouverte, il sauvegarde et met le jeu en arrière-plan sans le quitter. Il ne fait rien pendant une publicité. |
| Publicités récompensées | dans l’application, AdMob remplace AdSense, qui est interdit dans les applications. La demande de consentement RGPD de Google s’affiche avant la première publicité. Identifiants de test Google en place. |
| Pack fondateur | le lien Stripe est désactivé dans l’application, car les stores imposent leur propre paiement pour un contenu numérique. |
| Temps passé hors de l’app | déjà géré : au retour, le jeu rattrape la production écoulée, avec la même limite que le hors ligne (8 h, jusqu’à 48 h avec la recherche). |

Vérifié dans Chrome en format téléphone (390 × 844) : aucune erreur JavaScript, service worker actif, 18 fichiers en cache, rechargement sans réseau réussi, planches de machines affichées avec leur transparence.

## Comment ça s’articule

```mermaid
flowchart LR
  A[index.html + WebP] --> B[npm run build]
  B --> C[www/]
  C --> D[npx cap sync]
  D --> E[android/ → Android Studio → Play Store]
  D --> F[ios/ → Xcode → App Store]
  A --> G[Site web + sw.js → installable et sans réseau]
```

`npm run build` copie dans `www/` les seuls fichiers utiles à l’application (11,6 Mo). Les PNG n’y entrent pas.

## Commandes

```bash
npm install            # une fois, après le clonage
npm run build          # prépare www/
npm run sync           # build puis copie dans android/ et ios/
npm run android        # sync puis ouvre Android Studio
npm run ios            # sync puis ouvre Xcode (Mac uniquement)
npm run assets         # régénère icônes et écrans de démarrage depuis assets/
```

À chaque modification de `index.html` ou des images : `npm run sync`, puis recompiler dans Android Studio ou Xcode. Pour le site web, changer `VERSION` dans `sw.js` pour que les joueurs reçoivent la mise à jour.

## Ce que Paul doit fournir

| Besoin | Pour | Coût | Détail |
|---|---|---|---|
| Android Studio sur le PC | compiler et tester sur un téléphone | gratuit | l’atelier n’a ni Java ni SDK Android |
| Compte Google Play Console | publier sur Android | 25 $ une fois | compte personnel. Google y impose un test fermé avec au moins 12 testeurs pendant 14 jours avant la mise en production |
| Clé de signature Android | signer l’application | gratuit | créée par Android Studio. **À sauvegarder hors de l’atelier** : sans elle, plus de mise à jour possible |
| Compte AdMob | vraies publicités | gratuit | créer l’application, une unité « Récompense » par plateforme, et le message de consentement RGPD |
| Page de règles de confidentialité | obligatoire avec des publicités | gratuit | une page publique, par exemple sur GitHub Pages |
| Mac avec Xcode et Apple Developer Program | publier sur iPhone | 99 $ par an | sans Mac, iOS reste en attente |

## Avant la première publication

1. **Identifiant de l’application** : `io.github.pahessemann.atelierlune` dans `capacitor.config.json`. Il devient définitif dès la première mise en ligne.
2. **AdMob** : remplacer les identifiants de test.
   - Dans `index.html`, `MONETIZATION.admobRewarded` (unités de récompense) et `admobTest: false`.
   - Dans `android/app/src/main/AndroidManifest.xml`, la valeur `com.google.android.gms.ads.APPLICATION_ID`.
   - Dans `ios/App/App/Info.plist`, `GADApplicationIdentifier`, plus la liste `SKAdNetworkItems` fournie par Google.
3. **Pack fondateur** : brancher Google Play Billing et l’achat intégré d’Apple, par exemple avec RevenueCat (`@revenuecat/purchases-capacitor`), produit non consommable `founder_pack` à 4,99 €. Rien n’est codé pour l’instant.
4. **Passer `demo` à `false`** : sinon, dans l’application, le pack fondateur s’active sans paiement.
5. **Fiche du store** : icône 512 (`icons/icon-512.png`), bannière 1 024 × 500 à créer, au moins 2 captures de téléphone en PNG ou JPEG, description, classification d’âge, formulaire sur les données collectées (AdMob collecte un identifiant publicitaire).
6. **Tester sur un vrai téléphone** : publicité de test jusqu’au bout, bouton retour, retour après une heure en arrière-plan, rotation, encoche.

## Limites

- **Rien n’a tourné sur un vrai téléphone** : l’atelier ne peut pas compiler d’APK. Le branchement AdMob et le bouton retour suivent la documentation des modules installés, mais ils n’ont pas été exécutés.
- **Gains au retour** : quand on revient dans l’application sans l’avoir fermée, le jeu rattrape la production en silence. Le message « pendant votre absence » et l’offre « doubler avec une publicité » n’apparaissent qu’au lancement. Sur mobile, on rouvre plus souvent qu’on ne relance, donc c’est un revenu publicitaire manqué. C’est la prochaine amélioration à faire.
- **Sauvegarde** : elle reste dans le stockage local de la vue web. Désinstaller l’application l’efface, et iOS peut la vider s’il manque de place. La sauvegarde sur le compte du joueur demanderait un serveur.
- **Langue** : le jeu n’existe qu’en français. La fiche du store sera française au départ.
- **Scène de la Lune en vertical** : les repères 03 « Dôme » et 04 « Ascenseur » se chevauchent sur un écran de 390 px de large. À corriger avant de faire les captures du store.
