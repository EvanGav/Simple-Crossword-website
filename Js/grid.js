let crosswordGrid = null;
let gridElement = document.getElementById('crossword-grid');

function initGrid(callback) {
  fetch('grille.json')
    .then(res => res.json())
    .then(data => {
      crosswordGrid = data;

      document.documentElement.style.setProperty('--grid-width', data.width);
      document.documentElement.style.setProperty('--grid-height', data.height);

      renderGrid(data);
      if (callback) callback();
    })
    .catch(err => console.error("Erreur grille:", err));
}

function renderGrid(data) {
  gridElement.innerHTML = '';

  const totalCells = data.width * data.height;
  const blackSet = new Set(data.blackSquares.map(([r,c]) => `${r},${c}`));

  for (let row = 0; row < data.height; row++) {
    for (let col = 0; col < data.width; col++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');

      const key = `${row},${col}`;
      if (blackSet.has(key)) {
        cell.classList.add('black');
      } else {
        cell.textContent = ' ';
      }

      const wordStart = data.words.find(w => w.row === row && w.col === col);
      if (wordStart) {
        const numSpan = document.createElement('span');
        numSpan.classList.add('number');
        numSpan.textContent = wordStart.num;
        cell.appendChild(numSpan);
      }

      gridElement.appendChild(cell);
    }
  }
}

function updateGridForWord(questionIndex) {
  const wordData = crosswordGrid.words.find(w => w.questionIndex === questionIndex);
  if (!wordData) return;

  const { row, col, dir, len } = wordData;
  const word = questions[questionIndex].wordToFind;

  let r = row, c = col;
  for (let i = 0; i < len; i++) {
    const cellIndex = r * crosswordGrid.width + c;
    const cell = gridElement.children[cellIndex];
    if (cell && !cell.classList.contains('black')) {
      cell.textContent = word[i];
      cell.classList.add('found');
    }

    if (dir === 'across') c++;
    else r++;
  }
}

function checkVictory() {
  const allFound = questions.every(q => q.found);
  const victoryScreen = document.getElementById('victory-screen');

  if (allFound) {
    victoryScreen.classList.remove('hidden');
    victoryScreen.classList.add('visible');

  }
}