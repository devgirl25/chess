// script.js

let selectedCell = null;
let currentTurn = "white";

const turnIndicator = document.getElementById("turn");

// Select all game cells
const cells = document.querySelectorAll(".gamecell");

// Add click listeners to each cell
cells.forEach(cell => {
  cell.addEventListener("click", () => handleCellClick(cell));
});

function handleCellClick(cell) {
  // If nothing is selected yet
  if (!selectedCell) {
    selectedCell = cell;
    cell.classList.add("green"); // highlight selection
  } 
  else if (selectedCell === cell) {
    // Deselect the same cell
    selectedCell.classList.remove("green");
    selectedCell = null;
  } 
  else {
    // Simulate move by copying content (for now only visual)
    cell.textContent = selectedCell.textContent;
    selectedCell.textContent = "";

    // Remove highlight
    selectedCell.classList.remove("green");
    selectedCell = null;

    // Switch turn
    switchTurn();
  }
}

function switchTurn() {
  if (currentTurn === "white") {
    currentTurn = "black";
    turnIndicator.textContent = "It’s Black’s Turn!";
    turnIndicator.classList.add("turnheightlight");
  } else {
    currentTurn = "white";
    turnIndicator.textContent = "It’s White’s Turn!";
    turnIndicator.classList.remove("turnheightlight");
  }
}
