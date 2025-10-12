// Select all cells
const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('resetBtn');

// Score elements
const xScoreEl = document.getElementById('x-score');
const oScoreEl = document.getElementById('o-score');
const drawScoreEl = document.getElementById('draw-score');

// Keep track of player turn
let currentPlayer = 'X';

// Track scores
let xScore = 0;
let oScore = 0;
let draws = 0;

// Add click event to each cell
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick, { once: true });
});

// Handle cell click
function handleCellClick(e) {
    const cell = e.target;
    cell.textContent = currentPlayer;

    if (checkWin(currentPlayer)) {
        alert(`${currentPlayer} wins!`);
        updateScore(currentPlayer);
        resetBoard();
        return;
    }

    if (isDraw()) {
        alert("It's a draw!");
        updateScore('draw');
        resetBoard();
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

// Winning combinations
const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
];

// Check if player won
function checkWin(player) {
    return winningCombinations.some(combination => 
        combination.every(index => cells[index].textContent === player)
    );
}

// Check for draw
function isDraw() {
    return [...cells].every(cell => cell.textContent === 'X' || cell.textContent === 'O');
}

// Update scoreboard
function updateScore(result) {
    if (result === 'X') xScore++;
    else if (result === 'O') oScore++;
    else draws++;

    xScoreEl.textContent = xScore;
    oScoreEl.textContent = oScore;
    drawScoreEl.textContent = draws;
}

// Reset board
function resetBoard() {
    cells.forEach(cell => cell.textContent = '');
    currentPlayer = 'X';
}

// Reset button click
resetBtn.addEventListener('click', resetBoard);
