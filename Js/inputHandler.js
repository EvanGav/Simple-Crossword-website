const inputReponse = document.getElementById("reponseInput");

function initInputHandler() {
  inputReponse.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    if (selectedIndex === null) return;

    const value = inputReponse.value.trim().toUpperCase();
    const current = questions[selectedIndex];

    if (value === current.wordToFind.toUpperCase()) {
      current.found = true;
      current.revealedLetters = Array(current.wordToFind.length).fill(true);
      const foundIndex = selectedIndex;

      let nextIndex = selectedIndex + 1;
      if (nextIndex >= questions.length) {
        nextIndex = 0;
      }

      let attempts = 0;
      while (questions[nextIndex].found && attempts < questions.length) {
        nextIndex = (nextIndex + 1) % questions.length;
        attempts++;
      }

      if (attempts >= questions.length) {
        selectedIndex = null;
        titreElem.textContent = "Bravo ! Tous les mots sont trouvés ! 🎉";
      }
      else {
        selectedIndex = nextIndex;
        titreElem.textContent = questions[nextIndex].question;
      }

      inputReponse.value = "";
      afficherQuestions();
      updateGridForWord(foundIndex);
      checkVictory();
      stopQuestionTimer();

      inputReponse.focus();
    }
    else {
      inputReponse.classList.add("error-shake");

      setTimeout(() => {
        inputReponse.classList.remove("error-shake");
      }, 1000);

      inputReponse.select();
    }
  });
}