class LabelQuestion {
  constructor(wordToFind, question, found = false) {
    this.wordToFind = wordToFind;
    this.question = question;
    this.found = found;
    // Lettres révélées : tableau booléen de même longueur que wordToFind
    this.revealedLetters = Array(wordToFind.length).fill(false);
  }

  // Méthode pour révéler une lettre aléatoire non révélée
  revealRandomLetter() {
    const hiddenIndexes = [];
    for (let i = 0; i < this.wordToFind.length; i++) {
      if (!this.revealedLetters[i]) {
        hiddenIndexes.push(i);
      }
    }
    if (hiddenIndexes.length === 0) {
      return false; // rien à révéler
    }
    // Choix aléatoire d'un index à révéler
    const randomIndex = hiddenIndexes[Math.floor(Math.random() * hiddenIndexes.length)];
    this.revealedLetters[randomIndex] = true;

    // Si toutes lettres révélées, on considère mot trouvé
    if (this.revealedLetters.every(v => v)) {
      this.found = true;
    }

    return true;
  }

  // Méthode pour retourner la chaîne à afficher selon revealedLetters / found
  getDisplayText() {
    if (this.found) {
      return this.wordToFind;
    }
    let display = "";
    for (let i = 0; i < this.wordToFind.length; i++) {
      display += this.revealedLetters[i] ? this.wordToFind[i] : "_";
    }
    return display;
  }
}

const questionsListElem = document.getElementById("questionsList");
const titreElem = document.getElementById("titre");
const inputReponse = document.getElementById("reponseInput");

let questions = [];
let questionSelectionneeIndex = null;

// Charger questions
fetch('questions.json')
  .then(response => response.json())
  .then(data => {
    questions = data.map(q => new LabelQuestion(q.wordToFind, q.question, q.found));
    afficherQuestions();
    demarrerTimer();
  })
  .catch(err => {
    console.error("Erreur lors du chargement des questions :", err);
  });

function afficherQuestions() {
  questionsListElem.innerHTML = "";
  questions.forEach((labelQ, index) => {
    const div = document.createElement("div");
    div.classList.add("question-item");
    div.dataset.index = index;

    if(labelQ.found) {
      div.innerHTML = `<span class="found">${index+1}. ${labelQ.wordToFind}</span>`;
    } else {
      div.textContent = `${index+1}. ${labelQ.getDisplayText()}`;
    }

    div.addEventListener("click", () => {
      titreElem.textContent = labelQ.question;
      questionSelectionneeIndex = index;
      inputReponse.focus();
    });

    questionsListElem.appendChild(div);
  });
}

// Validation réponse au clavier
inputReponse.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && questionSelectionneeIndex !== null) {
    const reponse = inputReponse.value.trim().toUpperCase();
    const currentQ = questions[questionSelectionneeIndex];
    if (reponse === currentQ.wordToFind.toUpperCase()) {
      currentQ.found = true;
      currentQ.revealedLetters = Array(currentQ.wordToFind.length).fill(true);
      afficherQuestions();
      titreElem.textContent = "Bienvenue";
      questionSelectionneeIndex = null;
      inputReponse.value = "";
    } else {
      alert("Mauvaise réponse, essaie encore !");
      inputReponse.select();
    }
  }
});


// Durée du timer en secondes (2 min 30 s)
const TIMER_DURATION = 150;

const timerElem = document.getElementById("timer");
let timerRemaining = TIMER_DURATION;
let timerIntervalId = null;

function demarrerTimer() {
  // Afficher le temps initial
  afficherTemps(timerRemaining);

  // Démarrer le compte à rebours au pas de 1 seconde
  timerIntervalId = setInterval(() => {
    timerRemaining--;

    if (timerRemaining <= 0) {
      // Temps écoulé : révéler lettre
      timerRemaining = TIMER_DURATION; // reset timer
      révélerLettreAuto();
    }

    afficherTemps(timerRemaining);
  }, 1000);
}

function afficherTemps(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  timerElem.textContent = `Prochaine lettre dans : ${min}:${sec.toString().padStart(2, "0")}`;
}

function révélerLettreAuto() {
  const nonTrouvees = questions.filter(q => !q.found);
  if (nonTrouvees.length === 0) {
    // Tout trouvé, stopper timer
    clearInterval(timerIntervalId);
    timerElem.textContent = "Tous les mots ont été trouvés !";
    return;
  }
  const q = nonTrouvees[Math.floor(Math.random() * nonTrouvees.length)];
  const changed = q.revealRandomLetter();
  if (changed) {
    afficherQuestions();
  }
}

function demarrerTimer() {
  afficherTemps(timerRemaining);

  timerIntervalId = setInterval(() => {
    timerRemaining--;

    if (timerRemaining <= 0) {
      timerRemaining = TIMER_DURATION;
      révélerLettreAuto();
    }

    afficherTemps(timerRemaining);
  }, 1000);
}