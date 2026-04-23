let questions = [];
let selectedIndex = null;

const questionsListElem = document.getElementById("questionsList");
const titreElem = document.getElementById("titre");

function loadQuestions(callback) {
  fetch('questions.json')
    .then(res => res.json())
    .then(data => {
      questions = data.map(q => new LabelQuestion(q.wordToFind, q.question, q.found));
      afficherQuestions();
      if (callback) callback();
    })
    .catch(err => console.error(err));
}

function afficherQuestions() {
  questionsListElem.innerHTML = "";
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.classList.add("question-item");
    if (q.found) div.classList.add("found");
    if (i === selectedIndex) div.classList.add("selected");

    div.textContent = `${i + 1}. ${q.getDisplayText()}`;

    div.addEventListener("click", () => {
      selectedIndex = i;
      titreElem.textContent = q.question;
      document.getElementById("reponseInput").focus();
      afficherQuestions();
      startQuestionTimer(i);
    });

    questionsListElem.appendChild(div);
  });
}