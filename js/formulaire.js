'use strict';


/* Variables globales */
// ##########################
let erreurnom = document.getElementById("erreurNom");
let erreurprenom = document.getElementById("erreurPrenom");
let erreuremail = document.getElementById("erreuremail");
let erreurconfirmer = document.getElementById("erreurconfirmer");
let erreurpseudo = document.getElementById("erreurpseudo");
let pseudoAff= "Bienvenue invité";

/* Fonctions et événements */
// #############################
// Fonction qui valide le champ "nom"
function validerNom() {
    let nomInput = document.getElementById("nom");
    // on verifie si le nom n'est pas vide 
    if (nomInput.value.trim() === '') {
        erreurnom.textContent = "le champ nom ne peut pas être vide.";
        //on met la classe qui met la bordure en rouge 
        nomInput.className = "rouge";
        return false;
    } else {
        erreurnom.textContent = "";
        // classe avec bordure verte 
        nomInput.className = "vert";
        return true;
    }
}
// Fonction qui valide le prénom
function validerPrenom() {
    let prenomInput = document.getElementById("prenom");
    if (prenomInput.value.trim() === '') {
        erreurprenom.textContent = ("Le champ prénom ne peut pas être vide.");
        prenomInput.className = "rouge";
        return false;
    } else {
        erreurprenom.textContent = "";
        prenomInput.className = "vert";
        return true;
    }
}

// Validation du courriel
function validerEmail() {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const emailInput = document.getElementById("courriel");
    const emailValue = emailInput.value.trim();

    //Ceci permet juste d'afficher un message différent selon le cas
    if (emailValue === "") {
        erreuremail.textContent = "Ce champ est obligatoire";
        emailInput.className = "rouge";
        return false;
    }

    if (emailRegex.test(emailValue)) {
        erreuremail.textContent = "";
        emailInput.className = "vert";
        return true;
    } else {
        erreuremail.textContent = "Format de courriel invalide.";
        emailInput.className = "rouge";
        return false;
    }
}


// Validation de la confirmation du courriel
function validerConfirmerEmail() {
    let emailInput = document.getElementById("confirmer");
    let courrielInput = document.getElementById("courriel");
    let courrielValue = courrielInput.value.trim();

    if (courrielValue === emailInput.value.trim() && courrielValue !== '') {
        erreurconfirmer.textContent = "";
        emailInput.className = "vert";
        return true;
    } else {
        erreurconfirmer.textContent = "Les courriels ne correspondent pas.";
        emailInput.className = "rouge";
        return false;
    }
}

// Valider pseudo
function validerPseudo() {
    const pseudoRegex = /^[a-zA-ZÀ-ÿ]{3,25}$/;
    let pseudoInput = document.getElementById("pseudo");
    let pseudoValue = pseudoInput.value;

    if (pseudoRegex.test(pseudoValue)) {
        erreurpseudo.textContent = ""
        pseudoInput.className = "vert";
        pseudoAff="Bienvenue "+pseudoValue;
        return true;
    } else {
        erreurpseudo.textContent = "Le pseudo doit contenir entre 3 et 25 lettres.";
        pseudoInput.className = "rouge";
        return false;
    }
}



function gererSubmit(event) {
    // Empêche la soumission du formulaire (bloque la soumission)   
    event.preventDefault();
    let champs = document.getElementById("nom");

}


/**
 *  Cette fonction doit remplacer le contenu HTML du main par le HTML qui permet la sélection d'un jeu. Voir énoncé et maquettes pour les éléments attendus
 */
function afficherChoixJeu() {

    document.getElementById("barre-jeu").textContent = "Choix du jeu";

    let main = document.getElementById("main");
    main.innerHTML = "";

    let nouvpseudo = document.getElementById("session");
    nouvpseudo.textContent = pseudoAff;

    let row = document.createElement("div");
    row.classList.add("row", "text-center");

    let colQuiz = document.createElement("div");
    colQuiz.classList.add("col-6", "p-3");

    let imgQuiz = document.createElement("img");
    imgQuiz.src = "images/jquiz.jpg";
    imgQuiz.classList.add("img-fluid", "w-70");

    let titreQuiz = document.createElement("p");
    titreQuiz.textContent = "Quiz";
    titreQuiz.classList.add("choix_jeu");

    // événement pour lancer le quiz
    imgQuiz.addEventListener("click", function () {
        init_quiz();
    });

    colQuiz.appendChild(imgQuiz);
    colQuiz.appendChild(titreQuiz);

    let colMemoire = document.createElement("div");
    colMemoire.classList.add("col-6", "p-3");

    let imgMemoire = document.createElement("img");
    imgMemoire.src = "images/jmemoire.jpg";
    imgMemoire.classList.add("img-fluid", "w-70");

    let titreMemoire = document.createElement("p");
    titreMemoire.textContent = "Mémoire";
    titreMemoire.classList.add("choix_jeu");

    // événement pour lancer le jeu mémoire
    imgMemoire.addEventListener("click", function () {
        init_jeu_memoire();
    });

    colMemoire.appendChild(imgMemoire);
    colMemoire.appendChild(titreMemoire);

    row.appendChild(colQuiz);
    row.appendChild(colMemoire);

    main.appendChild(row);
}
/**
 * Cette fonction doit permettre de valider le formulaire selon les critères du TP. Si le formulaire est valide, la fonction afficherChoixJeu sera lancée.
 */
function validerFormulaire(event) {

    event.preventDefault();

    let nomValide = validerNom();
    let prenomValide = validerPrenom();
    let emailValide = validerEmail();
    let confirmerValide = validerConfirmerEmail();
    let pseudoValide = validerPseudo();

    if (nomValide && prenomValide && emailValide && confirmerValide && pseudoValide) {
        console.log('validerFormulaire() : à la fin de cette fonction, si tout est valide, on peut appeler afficherChoixJeu()');
        afficherChoixJeu();
    }
}

/*
cette fonction et pareil a la fonction afficherChoixJeu  elle doit remplacer
 le contenu HTML du main par le HTML qui permet la sélection d'un jeu.
*/
function gererBtnInvite() {

    document.getElementById("barre-jeu").textContent = "Choix du jeu";

     let main = document.getElementById("main");
    main.innerHTML = "";
    main.classList.add("container");

    let nouvpseudo = document.getElementById("session");
    nouvpseudo.textContent = pseudoAff;

    let row = document.createElement("div");
    row.classList.add("row", "text-center");

    let colQuiz = document.createElement("div");
    colQuiz.classList.add("col-6", "p-3");

    let imgQuiz = document.createElement("img");
    imgQuiz.src = "images/jquiz.jpg";
    imgQuiz.classList.add("img-fluid", "w-70");

    let titreQuiz = document.createElement("p");
    titreQuiz.textContent = "Quiz";
    titreQuiz.classList.add("choix_jeu");

    // événement pour lancer le quiz
    imgQuiz.addEventListener("click", function () {
        init_quiz();
    });

    colQuiz.appendChild(imgQuiz);
    colQuiz.appendChild(titreQuiz);

    let colMemoire = document.createElement("div");
    colMemoire.classList.add("col-6", "p-3");

    let imgMemoire = document.createElement("img");
    imgMemoire.src = "images/jmemoire.jpg";
    imgMemoire.classList.add("img-fluid", "w-70");

    let titreMemoire = document.createElement("p");
    titreMemoire.textContent = "Mémoire";
    titreMemoire.classList.add("choix_jeu");

    // événement pour lancer le jeu mémoire
    imgMemoire.addEventListener("click", function () {
        init_jeu_memoire();
    });

    colMemoire.appendChild(imgMemoire);
    colMemoire.appendChild(titreMemoire);

    row.appendChild(colQuiz);
    row.appendChild(colMemoire);

    main.appendChild(row);
}



/**
 *  Point d'entrée du jeu de mémoire. Cette fonction devra être lancée à partir de la sélection des jeux, lors du click sur un jeu désiré.
 */
function init_formulaire() {

    // Simple bouton pour passer le formulaire et aller au jeu de mémoire directement
    let btnInvite = document.getElementById("btnInvite");
    let btnSoumettre = document.getElementById("btnSoumettre");


    let nom = document.getElementById("nom");
    let prenom = document.getElementById("prenom");
    let courriel = document.getElementById("courriel");
    let confirmer = document.getElementById("confirmer");
    let pseudo = document.getElementById("pseudo")

    document.getElementById("barre-jeu").textContent = "Formulaire d'inscription";

    btnInvite.addEventListener("click", gererBtnInvite, false);
    nom.addEventListener("blur", validerNom);
    prenom.addEventListener("blur", validerPrenom);
    courriel.addEventListener("blur", validerEmail);
    confirmer.addEventListener("blur", validerConfirmerEmail);
    pseudo.addEventListener("blur", validerPseudo);
    btnSoumettre.addEventListener("click", validerFormulaire);

}


addEventListener('load', init_formulaire, false);