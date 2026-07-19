'use strict';

// /* DÉBUT variables globales */
let indexQuestion = 0;
let score = 0;


// Variables globale qui contient les données du quiz
// Il s'agit d'un tableau d'objets, chaque objet contient une question, un tableau de réponses et l'indice de la bonne réponse
// C'est un exemple d'une façon d'y arriver, que vous pouvez reproduire ou non selon vos choix.
let donnees = [
    {
        question: "Qui est le meilleur passeur décisif de tous les temps de l'histoire des Clasicos (Barça vs Real) ?",
        réponses: [
            "Karim Benzema",
            "Lionel Messi",
            "Xavi Hernández"
        ],
        réponse: 1
    },
    {
        question: "En quelle année Cristiano Ronaldo a-t-il marqué son fameux but de la tête en finale de Coupe du Roi contre le Barça ?",
        réponses: [
            "2010",
            "2011",
            "2012"
        ],
        réponse: 1
    },
    {
        question: "Combien de triplés (hat-tricks) Lionel Messi a-t-il inscrit face au Real Madrid au cours de sa carrière ?",
        réponses: [
            "1",
            "2",
            "3"
        ],
        réponse: 1
    },
    {
        question: "Lequel de ces joueurs n'a JAMAIS remporté le Ballon d'Or sous le maillot du Real Madrid ?",
        réponses: [
            "Raúl",
            "Luka Modrić",
            "Fabio Cannavaro"
        ],
        réponse: 0
    },
    {
        question: "Quel était le score de la célèbre 'Manita' infligée par le Barça de Guardiola au Real de Mourinho en 2010 ?",
        réponses: [
            "4 - 0",
            "5 - 0",
            "6 - 2"
        ],
        réponse: 1
    },
    {
        question: "Cristiano Ronaldo détient le record du nombre de matchs consécutifs en marquant dans un Clasico. Combien ?",
        réponses: [
            "4 matchs",
            "5 matchs",
            "6 matchs"
        ],
        réponse: 2
    },
    {
        question: "Avant de briller au Real Madrid, quel club français Zinédine Zidane a-t-il quitté pour rejoindre la Juventus ?",
        réponses: [
            "AS Cannes",
            "Girondins de Bordeaux",
            "Olympique de Marseille"
        ],
        réponse: 1
    },
    {
        question: "Lequel de ces Brésiliens a marqué un but mythique avec le Barça avant de rejoindre le Real Madrid plus tard ?",
        réponses: [
            "Ronaldinho",
            "Rivaldo",
            "Ronaldo Nazário"
        ],
        réponse: 2
    },
    {
        question: "Quel joueur détient le record du plus grand nombre d'apparitions (matchs joués) dans l'histoire du Clasico ?",
        réponses: [
            "Sergio Ramos",
            "Sergio Busquets",
            "Lionel Messi"
        ],
        réponse: 1
    },
    {
        question: "En 2012, Lionel Messi a établi le record du monde de buts sur une année civile. Combien en a-t-il marqué ?",
        réponses: [
            "85 buts",
            "95 buts",
            "91 buts"
        ],
        réponse: 2
    }
];

/* Fonctions et événements */
// #############################
/**
 * cette fonction elle affiche la question et le contenu de chaque 
question et les choix de réponses 
 * @returns les question et les choix et l'espace de reponse pour chaque question
 */
function afficherQuestion() {
    let main = document.getElementById("main");
    /* vider le main pour afficher le contenu*/
    main.innerHTML = "";

    /*si on est rendu a la dérnier question et on fini on affiche le score */
    if (indexQuestion >= donnees.length) {
        afficherResultat();
        return;
    }

    let h1 = document.createElement("h1");
    /* classe bootstrap*/
    h1.className = "text-center mb-4";


    let q = donnees[indexQuestion];

    let conteneur = document.createElement("div");
    conteneur.className = "quiz-boite  container";

    let titre = document.createElement("h2");
    titre.className = "quiz-titre";
    titre.textContent = "Question " + (indexQuestion + 1) + " / " + donnees.length;
    conteneur.appendChild(titre);

    /* Grille Bootstrap*/
    let rangee = document.createElement("div");
    rangee.className = "row align-items-center";

    let colGauche = document.createElement("div");
    colGauche.className = "col-md-6";

    let texteQuestion = document.createElement("h3");
    texteQuestion.className = "question-texte";
    texteQuestion.textContent = q.question;

    //affichage des choix de réponse 
    let listeReponses = document.createElement("ol");
    listeReponses.className = "reponses-liste";
    for (let i = 0; i < q.réponses.length; i++) {
        let li = document.createElement("li");
        li.className = "reponse-item";
        li.textContent = q.réponses[i];
        listeReponses.appendChild(li);
    }
//zone de saisie 
    let zoneSaisie = document.createElement("div");
    zoneSaisie.className = "saisie-groupe";

    let entree = document.createElement("input");
    entree.className = "reponse-saisie";
    entree.type = "text";
    entree.placeholder = "réponse"

//button de passer a la prochaine question  
    let bouton = document.createElement("button");
    bouton.className = "bouton-suivant";
    bouton.textContent = "Suivant";
    //on appele la fonction qui incremente l'index pour passer à la quest prochine 
    //et pour vérifier la réponse entrée
    bouton.addEventListener("click", function () {
        verifierReponse(entree.value);

    });

    zoneSaisie.appendChild(entree);
    zoneSaisie.appendChild(bouton);
    colGauche.appendChild(texteQuestion);
    colGauche.appendChild(listeReponses);
    colGauche.appendChild(zoneSaisie);

    let colDroite = document.createElement("div");
    colDroite.className = "col-md-6 text-center";

    let image = document.createElement("img");
    image.src = 'images/' + (indexQuestion + 1) + '.jpg';
    image.className = "img-fluid question-image";

    colDroite.appendChild(image);
    rangee.appendChild(colGauche);
    rangee.appendChild(colDroite);
    conteneur.appendChild(rangee);
    main.appendChild(h1);
    main.appendChild(conteneur);
}
/** cette fonction assure que la reponse est correct ou non et elle 
incrémante l'affichage pour passer a la prochaine question 
et ajout 1 au scor si c'est correct 
 @param {valeur} valeur de l'utilisateur son choix de réponse 
 @returns elle increment l'ndex et le score si c'est correct 
 */
function verifierReponse(valeur) {
//on fzit -1 pour l'indice de réponse 
    let rep = parseInt(valeur) - 1;
//incrémentation de score 
    if (rep === donnees[indexQuestion].réponse) {
        score++;
    }
//incrémenter l'index de question 
    indexQuestion++;

    afficherQuestion();
}
/**
 * ici on affiche le score finale si on est rendu à la fin du quiz 
avec une image de succes si on a le pourcentage plus de 60% 
et de échec si on moins  de  60% 
 */
function afficherResultat() {

    let main = document.getElementById("main");
    main.innerHTML = "";
    main.className = "quiz-res container";

    // on calcule le pourcentage 
    let pourcentage = (score / donnees.length) * 100;
    // chaine formaté pour affichier le score et le pourcentage
    let titre = document.createElement("h3");
    titre.className = "titre-score";
    titre.textContent = "Score : " + score + "/" + donnees.length + " (" + pourcentage + "%)";
    let message = document.createElement("h4");
    let btnRejouer = document.createElement("button");
    btnRejouer.classList.add("d-block", "center");
    btnRejouer.textContent = "Rejouer";
    btnRejouer.id = "replayButton";


    let img = document.createElement("img");
// si il passe on ajoute un gif de victoire
    if (pourcentage >= 60) {
        img.src = "images/scs.gif";
        message.textContent = "Félicitations "
        message.className = "messagesucces";

    } else {
        img.src = "images/cry.gif";
        message.textContent = "Game Over"
        message.className = "messageechec";
    }

    img.classList.add("img-fluid");

    main.appendChild(titre);
    main.appendChild(message);
    main.appendChild(img);
    main.appendChild(btnRejouer)
    btnRejouer.addEventListener("click", function () {
        indexQuestion = 0;
        score = 0;
        main.innerHTML = "";
        main.classList.remove("quiz-res");
        afficherQuestion();
    });
}
/**
 * Point d'entrée du quiz. Cette fonction devra être lancée à partir de la sélection des jeux, lors du click sur un jeu désiré.
 */
function init_quiz() {

    document.getElementById("barre-jeu").textContent = "Jeu Quiz";
    // On doiter vider le <main> et on affiche le quiz, à partir de votre source de données "donnees", qui est une variable globale
    // Vous remplacer son contenu par le contenu de votre quiz, vos questions et réponses, etc.
    musiqueFond = new Audio("sons/jeuDebut.mp3");
    musiqueFond.loop = true;
    musiqueFond.play();
    afficherQuestion();
}


// Ce fichier est inclu dans le fichier index.html et n'a pas besoin d'un addEventListener('load') car
// son point d'entrée init_quiz() sera appelé dans le fichier formulaire.js via la fonction afficherChoixJeu()