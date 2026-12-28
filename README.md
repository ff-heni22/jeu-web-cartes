# Jeu web de cartes — Quiz football et jeu de mémoire

**Application front-end interactive développée en HTML, Sass et JavaScript, proposant deux mini-jeux.**

Ce projet de session du Cégep Garneau permet de démontrer la manipulation du DOM, les événements JavaScript, la validation de formulaires et la gestion de l'état d'une partie.

## Fonctionnalités

| Module | Description |
| --- | --- |
| Accueil | Formulaire d'inscription validé côté navigateur et accès invité. |
| Quiz | Questions à choix multiples sur le football, correction des réponses et calcul du score final. |
| Mémoire | Retournement des cartes, détection des paires, chronomètre et score. |
| Paramètres | Réglages de difficulté, nombre de paires et durée selon le mode sélectionné. |
| Interface | Transitions, animations et effets sonores associés aux jeux. |

## Technologies

- HTML5 et CSS3.
- Sass (SCSS), avec la feuille CSS compilée incluse dans le dépôt.
- JavaScript natif : événements, DOM, tableaux, fonctions et temporisations.
- Bootstrap 5.3.3 et anime.js 3.2.1 (chargés par CDN).
- Git pour la collaboration.

Aucun serveur applicatif ni base de données n'est nécessaire. L'inscription est un exercice de validation côté client, pas un véritable système de comptes.

## Démarrage

```bash
git clone https://github.com/ff-heni22/jeu-web-cartes.git
cd jeu-web-cartes
python -m http.server 8000
```

Ouvrez http://localhost:8000 dans le navigateur. Sur Windows, utilisez `py -m http.server 8000` si Python est disponible sous la commande `py`. Les dépendances chargées par CDN nécessitent une connexion Internet.

Accédez au jeu en tant qu'invité ou utilisez des informations fictives dans le formulaire de démonstration.

## Organisation du code

```text
jeu-web-cartes/
├── index.html
├── css/
│   ├── styles.scss
│   └── styles.css
├── js/
│   ├── formulaire.js  # Validation et navigation
│   ├── quiz.js        # Questions, réponses, score et résultat
│   ├── jeu_memoire.js # Cartes, paires, chronomètre et tentatives
│   └── utils.js       # Fonctions utilitaires
├── cartes/
├── images/
└── sons/
```

## Répartition du travail

**Farouk Heni**
- Mise en place du dépôt Git.
- Développement du quiz, de sa logique de correction et de score.
- Structure HTML de la page principale.
- Ressources et effets du quiz, validation du formulaire.

**Batouanen Bekoaken**
- Développement du jeu de mémoire.
- Ressources et effets du jeu de mémoire.
- Mise en page, CSS et animations, validation du formulaire.

Le projet a été réalisé en équipe. Le dépôt GitHub reprend le code du dépôt GitLab initial.

## État et axes d'amélioration

Le projet est un prototype pédagogique. La navigation et les interactions doivent encore faire l'objet de tests dans un navigateur.

- Vérifier la navigation au clavier et améliorer l'accessibilité des éléments cliquables.
- Ajouter des tests de la logique des jeux et de validation du formulaire.
- Vérifier l'attribution et les droits d'utilisation des images, vidéos et sons avant toute diffusion.
- Prévoir une présentation avec des ressources visuelles et sonores dont la redistribution est autorisée.

