// =====================
// Tic Tac Toe Game Logic
// =====================

// Select cells and reset button
const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('reset');

let currentPlayer = 'X'; // X always starts
let boardState = Array(9).fill(''); // Track board

// Winning combinations
const winningCombos = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
];

// Add event listeners
cells.forEach(cell => cell.addEventListener('click', handleClick, { once: true }));
resetBtn.addEventListener('click', resetGame);

// Handle cell click
function handleClick(e) {
    const index = e.target.dataset.index;
    boardState[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    if (checkWinner(currentPlayer)) {
        setTimeout(() => alert(`${currentPlayer} wins!`), 10);
        highlightWinner(currentPlayer);
        return;
    }

    if (isDraw()) {
        setTimeout(() => alert(`It's a draw!`), 10);
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

// Check for winner
function checkWinner(player) {
    return winningCombos.some(combo => {
        return combo.every(i => boardState[i] === player);
    });
}

// Highlight winning cells
function highlightWinner(player) {
    winningCombos.forEach(combo => {
        if (combo.every(i => boardState[i] === player)) {
            combo.forEach(i => cells[i].style.backgroundColor = '#34d399'); // green highlight
        }
    });
}

// Check for draw
function isDraw() {
    return boardState.every(cell => cell !== '');
}

// Reset game
function resetGame() {
    boardState.fill('');
    cells.forEach(cell => {
        cell.textContent = '';
        cell.style.backgroundColor = '#e2e8f0';
    });
    currentPlayer = 'X';
}
