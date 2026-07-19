'use strict';

// VARIABLES GLOBALES 
let tableauDesCartes = []; // tableau contenant les identifiants des cartes mélangées
let tentativesRestantes = 0; // nombre de tentatives restantes pour le mode difficile
let pairesTrouvees = 0; // nombre de paires trouvées pendant la partie
let resultat = 0; // pourcentage de réussite
let musiqueFond = null; // la musique de fond
let intervalTimer = 0; // référence au setInterval de la minuterie
let sonDebut = null; // son joué à l'entrée du jeu de mémoire
let sonGagne = null; // son joué quand la partie est gagnée
let sonPerdu = null; // son joué quand la partie est perdue

// Paramètres par défaut
let _paramètres = {
	nbPaires: 8,
	temps: 60,
	difficulté: "Facile"
};

/**
 * Anime l'apparition des cartes dans la grille au début de la partie.
 * Utilise la librairie Anime.js pour créer un effet de fondu et de glissement vers le haut.
 * Doit être appelée après que les cartes sont ajoutées au DOM.
 */
function animerEntree() {
	anime({
		targets: '.carte',
		opacity: [0, 1],
		translateY: [30, 0],
		delay: anime.stagger(120), // délai de 120ms entre chaque carte
		duration: 2000,
		easing: 'easeOutQuad'
	});
}

/**
 * Démarre ou redémarre une partie du jeu de mémoire.
 * Réinitialise toutes les variables, supprime la grille et le résultat existants,
 * génère de nouvelles cartes selon les paramètres de l'interface,
 * crée la grille de jeu, démarre la minuterie et anime l'apparition des cartes.
 * Gère également la logique de retournement des cartes et la détection des paires.
 */
function debuterJeuMémoire() {

	document.getElementById("endButton").disabled = false; // active le bouton Terminer pendant la partie

	// Remet le timer à son style d'origine noir et sans animation
	document.getElementById("timer").style.backgroundColor = "black";
	document.getElementById("timer").style.animation = "";

	// Supprime la grille de jeu contenant les cartes et le score si elle existe déjà
	let gameContainer = document.getElementById("game-container");
	if (gameContainer) {
		gameContainer.remove();
	}

	// Supprime le conteneur de résultat affiché à la fin du jeu s'il existe déjà
	let conteneurResultat = document.getElementById("resultat-container");
	if (conteneurResultat) {
		conteneurResultat.remove();
	}

	clearInterval(intervalTimer); // arrête l'ancien timer avant d'en créer un nouveau

	// Arrête le son de début quand la partie commence
	if (sonDebut) {
		sonDebut.pause();
		sonDebut.currentTime = 0;
		sonDebut = null;
	}

	// Arrête les sons de fin s'ils jouent encore
	if (sonGagne) {
		sonGagne.pause();
		sonGagne.currentTime = 0;
	}

	if (sonPerdu) {
		sonPerdu.pause();
		sonPerdu.currentTime = 0;
	}

	// Si la musique ne joue pas encore, on la crée et on la démarre
	if (musiqueFond === null) {
		musiqueFond = new Audio("sons/musiqueFond.mp3");
		musiqueFond.loop = true; // la musique recommence automatiquement à la fin
		musiqueFond.play(); // démarre la musique de fond
	}

	let sonPaireTrouvee = new Audio("sons/positif.mp3"); // son joué quand une paire est trouvée
	let sonPaireRatee = new Audio("sons/negatif.mp3"); // son joué quand une paire est ratée
	sonGagne = new Audio("sons/SonGagne.mp3"); // son joué quand une partie est gagnée
	sonPerdu = new Audio("sons/sonPerdu.mp3"); // son joué quand une partie est perdue

	// Réinitialise les variables pour la nouvelle partie
	pairesTrouvees = 0;
	resultat = 0;

	let main = document.getElementById("main");

	// Récupère les valeurs saisies par l'utilisateur dans l'interface
	let nbPairesUtilisateur = parseInt(document.getElementById("nbPaires").value);
	let tempsUtilisateur = parseInt(document.getElementById("temps").value);
	let difficulte = document.getElementById("diff").value;

	// Constantes limites pour le nombre de paires dans le jeu
	const PAIRES_MIN = 3;
	const PAIRES_MAX = 12;

	// Si le nombre de paires inscrit est plus petit que 3, le mettre à 3
	if (nbPairesUtilisateur < PAIRES_MIN) {
		nbPairesUtilisateur = PAIRES_MIN;
		document.getElementById("nbPaires").value = PAIRES_MIN;
	}

	// Si le nombre de paires inscrit est plus grand que 12, le mettre à 12
	if (nbPairesUtilisateur > PAIRES_MAX) {
		nbPairesUtilisateur = PAIRES_MAX;
		document.getElementById("nbPaires").value = PAIRES_MAX;
	}

	if (difficulte === "Facile") {
		_paramètres.nbPaires = nbPairesUtilisateur;
		_paramètres.temps = tempsUtilisateur;
		_paramètres.difficulté = "Facile";
		tentativesRestantes = Infinity; // pas de limite de tentatives en mode facile
	} else {
		_paramètres.nbPaires = 10; // ignore l'interface et mettre 10 paires
		_paramètres.temps = 60; // ignore l'interface et mettre 60 secondes
		_paramètres.difficulté = "Difficile";
		tentativesRestantes = 5; // maximum 5 paires ratées avant de perdre

		// Met à jour l'affichage des champs dans l'interface en mode difficile
		document.getElementById("nbPaires").value = 10;
		document.getElementById("temps").value = 60;
	}

	tableauDesCartes = genererCartes(_paramètres.nbPaires); // génère un tableau mélangé de cartes

	let carteRetournee = null; // mémorise la première carte retournée, null si aucune carte n'est retournée
	let enAttente = false; // true pendant le délai de comparaison, bloque les clics

	// Création du conteneur principal du jeu
	let container = document.createElement("div");
	container.id = "game-container";

	// Création de la grille qui contiendra les cartes
	let grille = document.createElement("div");
	grille.id = "grille-jeu";

	// Création du cadre qui contient le score et le nombre de tentatives
	let panel = document.createElement("div");
	panel.id = "panel-jeu";

	// Création du titre et de l'affichage du score
	let titreScore = document.createElement("h2");
	titreScore.textContent = "Score";

	let divScore = document.createElement("div");
	divScore.id = "score";
	divScore.textContent = `${pairesTrouvees}/${_paramètres.nbPaires}`; // affiche 0/nbPaires au départ

	panel.appendChild(titreScore);
	panel.appendChild(divScore);

	// Affiche les tentatives seulement en mode difficile
	if (_paramètres.difficulté === "Difficile") {
		let titreTentatives = document.createElement("h2");
		titreTentatives.textContent = "Tentatives";

		let divTentatives = document.createElement("div");
		divTentatives.id = "tentatives";
		divTentatives.textContent = tentativesRestantes; // affiche le nombre de tentatives restantes

		panel.appendChild(titreTentatives);
		panel.appendChild(divTentatives);
	}

	// Initialise et affiche le temps restant
	let tempsRestant = _paramètres.temps;
	document.getElementById("timer").textContent = tempsRestant;

	/**
	 * Fonction exécutée à chaque seconde par la minuterie (setInterval).
	 * Décrémente le temps restant, met à jour l'affichage du timer,
	 * change la couleur de fond en rouge et anime le timer quand il reste
	 * 10 secondes ou moins, et termine la partie quand le temps atteint 0.
	 */
	function gestionTemps() {
		tempsRestant--; // décrémente le temps restant de 1 seconde
		document.getElementById("timer").textContent = tempsRestant; // met à jour l'affichage

		// Avertissement visuel s'il reste 10 secondes ou moins
		if (tempsRestant <= 10) {
			document.getElementById("timer").style.backgroundColor = "red";
			document.getElementById("timer").style.animation = "clignoter 1s infinite";
		}

		// Temps écoulé → partie perdue
		if (tempsRestant <= 0) {
			clearInterval(intervalTimer); // arrête la minuterie
			musiqueFond.pause(); // arrête la musique
			musiqueFond = null;
			terminerJeuMémoire();
		}
	}

	intervalTimer = setInterval(gestionTemps, 1000); // exécute gestionTemps chaque seconde

	// Crée une carte dans le DOM pour chaque identifiant du tableau
	for (let i = 0; i < tableauDesCartes.length; i++) {

		let carte = tableauDesCartes[i]; // identifiant de la carte

		let carteDiv = document.createElement("div");
		carteDiv.className = "carte";

		let img = document.createElement("img");
		img.id = carte;
		img.src = "images/point.jpg"; // image face cachée affichée au départ
		img.className = "cacherCarte";
		img.dataset.cachée = "oui"; // attribut qui indique que la carte est cachée
		img.dataset.numcarte = carte.replace(/\D/g, ""); // extrait le numéro de la carte

		carteDiv.appendChild(img);

		/**
		 * Gère le clic sur une carte du jeu de mémoire.
		 * Retourne la carte cliquée, mémorise la première carte retournée,
		 * compare les deux cartes retournées et détermine si c'est une paire.
		 * Si c'est une paire, met à jour le score et vérifie si la partie est gagnée.
		 * Si ce n'est pas une paire, recache les deux cartes et gère les tentatives
		 * restantes en mode difficile.
		 */
		async function gererClicCarte() {

			if (enAttente) {
				return; // bloque le clic si on attend la fin de la comparaison
			}
			if (img.dataset.cachée === "non") {
				return; // bloque le clic si la carte est déjà visible
			}

			// Retourne la carte : affiche son image et met à jour son état
			img.src = `cartes/${img.dataset.numcarte}.jpg`;
			img.dataset.cachée = "non"; // marque la carte comme visible
			img.classList.remove("cacherCarte"); // retire la classe CSS de carte cachée

			if (carteRetournee === null) {
				carteRetournee = img; // mémorise cette carte comme première carte du tour

			} else {
				enAttente = true; // bloque les clics pendant la comparaison

				await attendre(1000); // pause de 1 seconde pour voir les deux cartes

				if (carteRetournee.dataset.numcarte === img.dataset.numcarte) {
					// Les deux cartes ont le même numéro → paire trouvée
					pairesTrouvees++; // incrémente le compteur de paires trouvées
					tentativesRestantes = 5; // réinitialise les tentatives après une paire trouvée (Ceci est un ajout personnel pour rendre le jeu plus jouable)

					if (document.getElementById("tentatives")) {
						document.getElementById("tentatives").textContent = tentativesRestantes; // met à jour l'affichage des tentatives
					}

					document.getElementById("score").textContent = `${pairesTrouvees}/${_paramètres.nbPaires}`; // met à jour le score

					sonPaireTrouvee.currentTime = 0; // repart à zéro si le son jouait déjà
					sonPaireTrouvee.play();

					// si toutes les paires sont trouvées alors, la partie gagnée
					if (pairesTrouvees === _paramètres.nbPaires) {
						clearInterval(intervalTimer); // arrête la minuterie
						musiqueFond.pause(); // arrête la musique
						musiqueFond = null;
						terminerJeuMémoire();
					}

				} else {
					// Les numéros sont différents → pas une paire, on recache les deux cartes
					carteRetournee.src = "images/point.jpg"; // remet l'image cachée sur la première carte
					carteRetournee.dataset.cachée = "oui"; // marque la première carte comme cachée
					carteRetournee.classList.add("cacherCarte"); // remet la classe CSS de carte cachée

					img.src = "images/point.jpg"; // remet l'image cachée sur la deuxième carte
					img.dataset.cachée = "oui"; // marque la deuxième carte comme cachée
					img.classList.add("cacherCarte"); // remet la classe CSS de carte cachée

					sonPaireRatee.currentTime = 0; // repart à zéro si le son jouait déjà
					sonPaireRatee.play(); // joue par-dessus la musique de fond

					if (_paramètres.difficulté === "Difficile") {
						tentativesRestantes--; // réduit le nombre de tentatives restantes
						document.getElementById("tentatives").textContent = tentativesRestantes; // met à jour l'affichage

						if (tentativesRestantes <= 0) {
							// Plus aucune tentative restante → partie perdue
							clearInterval(intervalTimer); // arrête la minuterie
							musiqueFond.pause(); // arrête la musique
							musiqueFond = null;
							terminerJeuMémoire(); // sonPerdu joué dans terminerJeuMémoire
						}
					}
				}

				carteRetournee = null; // réinitialise pour le prochain tour
				enAttente = false; // débloque les clics
			}
		}

		carteDiv.addEventListener("click", gererClicCarte); // associe le clic à chaque carte
		grille.appendChild(carteDiv); // ajoute la carte dans la grille
	}

	container.appendChild(grille); 
	container.appendChild(panel); 
	main.appendChild(container);

	animerEntree();
}

/**
 * Termine la partie en cours et affiche l'écran de résultat.
 * Arrête la minuterie et la musique, calcule le pourcentage de réussite,
 * joue le son approprié (gagné ou perdu), affiche le titre, le score,
 * un message et un gif selon le résultat.
 * Réinitialise les variables de jeu et réactive le bouton Débuter.
 */
function terminerJeuMémoire() {

	clearInterval(intervalTimer); // arrête la minuterie
	document.getElementById("endButton").disabled = true; // désactive le bouton Terminer

	// Arrête la musique si elle joue encore
	if (musiqueFond) {
		musiqueFond.pause();
		musiqueFond = null;
	}

	// Supprime la grille de jeu
	let gameContainer = document.getElementById("game-container");
	if (gameContainer) {
		gameContainer.remove();
	}

	resultat = (pairesTrouvees * 100) / _paramètres.nbPaires; // calcule le pourcentage de réussite

	// Joue le son selon le résultat
	if (resultat >= 60) {
		if (sonGagne) {
			sonGagne.play(); // joue le son de victoire
		}
	} else {
		if (sonPerdu) {
			sonPerdu.play(); // joue le son de défaite
		}
	}

	let main = document.getElementById("main");

	// Création du conteneur de résultat
	let conteneurResultat = document.createElement("div");
	conteneurResultat.id = "resultat-container";

	let texteResultat = document.createElement("div");
	texteResultat.id = "texte-resultat";

	// Titre selon le résultat
	let titre = document.createElement("h2");
	if (resultat >= 60) {
		titre.textContent = "Partie gagnée !";
	} else {
		titre.textContent = "Game Over";
	}

	// Affichage du score et du pourcentage
	let scoreTitre = document.createElement("h3");
	scoreTitre.className = "titre-score";
	scoreTitre.textContent = `Score : ${pairesTrouvees}/${_paramètres.nbPaires} (${resultat}%)`;

	// Message selon le résultat
	let message = document.createElement("h4");
	if (resultat >= 60) {
		message.textContent = "Félicitations !";
		message.className = "messagesucces";
	} else {
		message.textContent = "Meilleure chance la prochaine fois !";
		message.className = "messageechec";
	}

	texteResultat.appendChild(titre);
	texteResultat.appendChild(scoreTitre);
	texteResultat.appendChild(message);

	// Gif a la fin du jeu selon le résultat
	let img = document.createElement("img");
	img.classList.add("img-fluid");
	if (resultat >= 60) {
		img.src = "images/partiegagne.gif"; 
	} else {
		img.src = "images/gameover.gif";
	}

	conteneurResultat.appendChild(texteResultat);
	conteneurResultat.appendChild(img);
	main.appendChild(conteneurResultat);

	// Réinitialise les variables pour la prochaine partie
	pairesTrouvees = 0;
	resultat = 0;
	tentativesRestantes = 0;
}

/**
 * Point d'entrée du jeu de mémoire.
 * Joue le son de début, met à jour la barre de navigation,
 * vide le main et affiche l'interface des paramètres via utils.js.
 * Désactive le bouton Terminer au départ et écoute les changements
 * de difficulté pour mettre à jour les champs automatiquement.
 */
function init_jeu_memoire() {

	// Son joué une seule fois à l'entrée dans le jeu de mémoire
	sonDebut = new Audio("sons/jeuDebut.mp3");
	sonDebut.play();

	document.getElementById("barre-jeu").textContent = "Jeu de mémoire"; // met à jour la barre de navigation

	let main = document.getElementById("main");
	main.innerHTML = ""; // vide le contenu du main

	afficherParametres("main", _paramètres); 
	document.getElementById("endButton").disabled = true; // désactive le bouton Terminer au départ
	main.classList.add("container");

	// Écoute le changement de difficulté et met à jour les champs automatiquement
	document.getElementById("diff").addEventListener("change", function () {
		if (this.value === "Difficile") {
			document.getElementById("nbPaires").value = 10; 
			document.getElementById("temps").value = 60;
			document.getElementById("nbPaires").disabled = true; // bloque la modification
			document.getElementById("temps").disabled = true; // bloque la modification
		} else {
			document.getElementById("nbPaires").value = _paramètres.nbPaires; // remet les valeurs précédentes
			document.getElementById("temps").value = _paramètres.temps;
			document.getElementById("nbPaires").disabled = false; // réactive la modification
			document.getElementById("temps").disabled = false;
		}
	});
}