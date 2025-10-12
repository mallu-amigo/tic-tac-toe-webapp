// Select all cells
const cells = document.querySelectorAll('.cell');

// Keep track of player turn (X starts)
let currentPlayer = 'X';

// Add click event to each cell
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick, { once: true }); // once: true ensures a cell is clicked only once
});

// Handle cell click
function handleCellClick(e) {
    const cell = e.target;
    // Place X or O in the clicked cell
    cell.textContent = currentPlayer;

    // Check if current player won
    if (checkWin(currentPlayer)) {
        alert(`${currentPlayer} wins!`);
        resetBoard();
        return;
    }

    // Check for draw
    if (isDraw()) {
        alert("It's a draw!");
        resetBoard();
        return;
    }

    // Switch player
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
    return winningCombinations.some(combination => {
        return combination.every(index => cells[index].textContent === player);
    });
}

// Check for draw
function isDraw() {
    return [...cells].every(cell => cell.textContent === 'X' || cell.textContent === 'O');
}

// Reset the board
function resetBoard() {
    cells.forEach(cell => cell.textContent = '');
    currentPlayer = 'X';
}
