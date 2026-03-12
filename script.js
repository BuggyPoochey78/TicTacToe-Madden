// Select elements from the DOM
const cells = document.querySelectorAll(".cell");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");

// Game state variables
let board = ["", "", "", "", "", "", "", "", ""]; // Array to track board state
let currentPlayer = "X"; // Starting player
let isGameActive = true; // Flag to indicate if the game is ongoing

// Define all winning combinations (indices corresponding to the board array)
const winningConditions = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal from top-left to bottom-right
  [2, 4, 6], // diagonal from top-right to bottom-left
];

// Function to handle a cell click
function handleCellClick(e) {
  const cell = e.target;
  const index = cell.getAttribute("data-index");

  // If the cell is already marked or the game is over, exit the function
  if (board[index] !== "" || !isGameActive) {
    return;
  }

  // Mark the board and the UI with the current player's symbol
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;

  // Check for a winning move
  if (checkWin()) {
    messageEl.textContent = `Player ${currentPlayer} wins!`;
    isGameActive = false;
    return;
  }

  // Check for a tie (if no empty cell exists)
  if (board.indexOf("") === -1) {
    messageEl.textContent = "It's a tie!";
    isGameActive = false;
    return;
  }

  // Switch to the other player and update the message
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  messageEl.textContent = `Player ${currentPlayer}'s turn`;
}

// Function to check if the current move results in a win
function checkWin() {
  console.log("running");
  for (let i = 0; i < winningConditions.length; i++) {
    const [a, b, c] = winningConditions[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return true; // A winning combination is found
    }
  }
  return false;
}

// Function to reset the game to its initial state
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  isGameActive = true;
  currentPlayer = "X";
  messageEl.textContent = `Player ${currentPlayer}'s turn`;
  cells.forEach((cell) => {
    cell.textContent = "";
  });
}

// Attach click event listeners to each cell
cells.forEach((cell) => cell.addEventListener("click", handleCellClick));

// Attach click event listener to the reset button
resetBtn.addEventListener("click", resetGame);
