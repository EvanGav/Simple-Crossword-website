const timerElem = document.getElementById("timer");
let timerRemaining = 150;
let questionTimerId = null;

function startQuestionTimer(index) {
  stopQuestionTimer();
  timerRemaining = 150;
  afficherTemps();

  questionTimerId = setInterval(() => {
    timerRemaining--;
    afficherTemps();

    if (timerRemaining <= 0) {
      timerRemaining = 150;
      revealLetterForQuestion(index);
    }
  }, 1000);
}

function stopQuestionTimer() {
  if (questionTimerId) {
    clearInterval(questionTimerId);
    questionTimerId = null;
  }
}

function afficherTemps() {
  const min = Math.floor(timerRemaining / 60);
  const sec = timerRemaining % 60;
  timerElem.textContent = `Prochaine lettre dans : ${min}:${sec.toString().padStart(2,"0")}`;
}

function revealLetterForQuestion(index) {
  const q = questions[index];
  if (!q || q.found) return;

  q.revealRandomLetter();
  if (q.found) stopQuestionTimer();
  afficherQuestions();
}