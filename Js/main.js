loadQuestions(() => {
  initInputHandler();
  initGrid(() => {
    console.log("Grille chargée");
  });
});

document.getElementById('replay-btn').addEventListener('click', () => {
   questions.forEach(q => {
     q.found = false;
     q.revealedLetters.fill(false);
   });
   selectedIndex = null;
   titreElem.textContent = "Mots croisés : Mme Irma";
   document.getElementById('victory-screen').classList.add('hidden');
   document.getElementById('victory-screen').classList.remove('visible');
   document.querySelector('main').style.display = 'flex';
   afficherQuestions();
   renderGrid(crosswordGrid);
});