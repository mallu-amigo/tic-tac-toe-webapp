// Select all cells and the reset button
const cells = document.querySelectorAll('.cell');
const resetButton = document.getElementById('resetButton');

let currentPlayer = 'X';

// Winning combinations
const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
];

// Initialize the game
function initGame() {
    cells.forEach(cell => {
        cell.textContent = '';
        cell.addEventListener('click', handleCellClick, { once: true });
    });
    currentPlayer = 'X';
}

// Handle cell click
function handleCellClick(e) {
    const cell = e.target;
    cell.textContent = currentPlayer;

    if (checkWin(currentPlayer)) {
        setTimeout(() => alert(`${currentPlayer} wins!`), 10);
        return;
    }

    if (isDraw()) {
        setTimeout(() => alert("It's a draw!"), 10);
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

// Check if current player won
function checkWin(player) {
    return winningCombinations.some(combination =>
        combination.every(index => cells[index].textContent === player)
    );
}

// Check for draw
function isDraw() {
    return [...cells].every(cell => cell.textContent === 'X' || cell.textContent === 'O');
}

// Reset the board when reset button is clicked
resetButton.addEventListener('click', initGame);

// Start the game on load
initGame();
