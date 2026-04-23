class LabelQuestion {
  constructor(wordToFind, question, found = false) {
    this.wordToFind = wordToFind;
    this.question = question;
    this.found = found;
    this.revealedLetters = Array(wordToFind.length).fill(false);
  }

  revealRandomLetter() {
    const hiddenIndexes = this.revealedLetters
      .map((v, i) => (!v ? i : null))
      .filter(i => i !== null);
    if (hiddenIndexes.length === 0) return false;

    const randomIndex = hiddenIndexes[Math.floor(Math.random() * hiddenIndexes.length)];
    this.revealedLetters[randomIndex] = true;

    if (this.revealedLetters.every(v => v)) this.found = true;
    return true;
  }

  getDisplayText() {
    if (this.found) return this.wordToFind;
    return this.wordToFind
      .split("")
      .map((c, i) => (this.revealedLetters[i] ? c : " _"))
      .join("");
  }
}