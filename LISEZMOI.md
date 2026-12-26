# Aléa : le site (Quarto)

## Ce qu'il y a dans ce dossier

| Fichier ou dossier | Rôle |
|---|---|
| `_quarto.yml` | Réglages du site : menu, logo, pied de page |
| `index.qmd` | Page d'accueil (planche de Galton, séries, animations) |
| `a-propos.qmd`, `methode.qmd`, `lexique.qmd` et les pages du pied de page | Pages fixes |
| `sujets/` | Un dossier par sujet |
| `sujets/modele-de-sujet/` | Modèle à copier pour chaque nouveau sujet |
| `styles/alea.scss` | Couleurs, polices, mise en page |
| `assets/` | Logo, police manuscrite, animations |
| `_site/` | Le site déjà construit (pour le voir tout de suite) |

## Pages à compléter avant la mise en ligne

Chercher les passages entre crochets `[...]` dans :

- `a-propos.qmd` : remplacer « Contact à venir » par l'e-mail et le WhatsApp ;
- `donnees-vie-privee.qmd` : durée de conservation, lieu de stockage, contact ;
- `mentions-legales.qmd` : contact et hébergeur ;
- `corrections.qmd` : contact ;
- `_quarto.yml` : `site-url`, l'adresse réelle du site.

La licence proposée est CC BY 4.0 pour les textes et les données, MIT pour le code. Elle se change dans `mentions-legales.qmd`, `sujets/_metadata.yml` et le pied de page de `_quarto.yml`.

Chaque article affiche automatiquement « Pour citer ce travail » et sa licence.

## Activer le formulaire « Proposer une situation »

1. Sur web3forms.com, entrer l'e-mail qui doit recevoir les récits : une clé d'accès arrive par e-mail (pas de compte à créer).
2. Dans `proposer.qmd`, remplacer les deux `CLE_WEB3FORMS` par cette clé.
3. Les récits arrivent alors par e-mail.

## Ajouter un sujet

1. Copier le dossier `sujets/modele-de-sujet/` et le renommer, par exemple `sujets/files-d-attente/`.
2. Dans `index.qmd` du nouveau dossier : changer le titre, la question (`description`), les thèmes (`categories`), le statut et la date.
3. Remplir dans l'ordre : Constat, Problèmes, Acteurs, Questions à explorer, Démonstration, Vidéo, Et si… ? (le tableau des scénarios, pas d'article séparé), Ce qu'on en tire, puis Publications, Sources, Partenaires et Coulisses. La démonstration n'a pas de forme imposée : exemple chiffré, récit, scène, schéma, photo commentée, jeu… On varie pour éviter la répétition. La vidéo anime toute la démonstration, avec les simulations et, si utile, quelques extraits des coulisses.
4. Choisir les thèmes du sujet (`categories:`) dans la liste de la page Sujets ; un thème nouveau s'y ajoute tout seul.

## Ajouter un article, une leçon, une note

Créer un fichier `.qmd` dans le dossier du sujet (copier `modele-article.qmd`). Il apparaît tout seul dans la fiche du sujet.
La série se met dans `categories` : `["Pourquoi ?"]`, `["Et si… ?"]`, `["Leçons"]`, ou une nouvelle.

## Les coulisses d'un sujet

Une note de coulisses raconte comment le travail avance : visite de terrain, essai de collecte, difficulté, changement de méthode. Copier `modele-coulisses.qmd` dans le dossier du sujet. Avec `categories: [Coulisses]`, la note se range seule dans la partie « Coulisses » de la fiche, à part des articles. On y met aussi les liens vers le plan de collecte, les données et le code.

## Publier un entretien ou une lecture

- **Entretien** : copier `modele-entretien.qmd` (étiquette `[Entretien]`). Contexte sans nom, extraits importants, ce que l'on retient, et un tableau « ce que cela change pour le modèle ».
- **Lecture** d'un papier, d'un rapport ou d'une enquête : copier `modele-lecture.qmd` (étiquette `[Lecture]`).

Les deux se rangent seuls dans la partie « Sources » de la fiche du sujet. Le tableau final relie chaque source aux hypothèses du modèle : c'est ce qui permet de tout retracer.

## Ajouter une vidéo

Dans la page du sujet ou dans un article, une seule ligne :

    {{< video https://www.youtube.com/watch?v=IDENTIFIANT >}}

Cela marche avec YouTube, Vimeo, ou un fichier vidéo placé dans le dossier.

## Mettre le site en ligne (gratuit, une seule fois)

1. Créer un compte sur github.com.
2. Créer un dépôt public nommé `alea`.
3. Envoyer le contenu de ce dossier dans le dépôt (bouton « Add file » puis « Upload files », sans le dossier `_site`).
4. Dans le dépôt : Settings, puis Pages, puis Source « Deploy from a branch », branche `gh-pages`.
5. À chaque modification envoyée, le site se reconstruit tout seul en une ou deux minutes (fichier `.github/workflows/publish.yml`).
6. Le site sera à l'adresse `https://VOTRE-NOM.github.io/alea`. Remplacer `site-url` dans `_quarto.yml` par cette adresse.

Plus tard, un nom de domaine (par exemple alea-eco.com) peut être branché dans Settings, puis Pages.

## Voir le site sur son ordinateur

Installer Quarto (quarto.org), puis dans ce dossier : `quarto preview`.


## Les familles (étiquettes à mettre dans `categories`)

| Famille | Étiquettes | Couleur |
|---|---|---|
| Sources | `[Sources, Entretien]`, `[Sources, Lecture]`, `[Sources, Terrain]` | vert |
| Comprendre | `[Comprendre, "Pourquoi ?"]`, `[Comprendre, "En chiffres"]` | bleu-vert |
| Tester | `[Tester, "Et si… ?"]` | orange |
| Apprendre | `[Apprendre, Leçons]` | bordeaux |
| Coulisses | `[Coulisses]` | gris |

La famille vient en premier : c'est elle qui range le document dans la bonne partie de la fiche sujet et lui donne sa couleur.

## Nature de chaque publication

Dans l'en-tête de chaque article, indiquer `nature:` parmi Observation, Hypothèse, Illustration, Estimation, Simulation, Expérimentation. Elle s'affiche dans la liste des publications du sujet.

## Illustration de chaque sujet

Chaque sujet a une illustration 16/9 (1200 × 675, JPEG de 100 à 150 Ko) dans `assets/img/sujets/`, indiquée par `image:` dans son en-tête. Elle s'affiche en haut de la fiche et sur sa carte. Utiliser uniquement des dessins originaux ou des photos libres de droits.

## Défi interactif (facultatif)

Une démonstration peut commencer par une petite question au lecteur, suivie d'un exemple qu'on fait varier avec deux ou trois réglages au plus. Modèle : la Démonstration du sujet petite monnaie. Toujours l'étiqueter « Exemple illustratif ».

Les rubriques vides (vidéo à venir, listes sans publication, sources non publiées) sont masquées automatiquement, avec leur entrée dans le sommaire.

## Modèles types

Les modèles réutilisables sont décrits dans `modeles/` (une fiche par modèle : ce qu'il représente, acteurs, étapes, paramètres et lois, mesures, modules, limites). Chaque sujet renvoie au modèle qu'il utilise dans sa partie « Et si… ? ».


## Nommer les lieux

On nomme les lieux quand le sujet repose sur eux (une ville, un quartier, un boulevard, une ligne). On ne nomme pas ce qui pourrait être mis en cause (une gare précise, un syndicat, un établissement, des personnes) sans leur accord.
