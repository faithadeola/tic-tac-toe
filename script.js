const playerOne = document.querySelector(".player1");
const playerTwo = document.querySelector(".player2")
const cells = document.querySelectorAll(".cell")
const result = document.querySelector(".result")
const resultText = document.querySelector(".result-h1")
const restartBtn = document.querySelector(".restart")

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

const playerO = "O";
const playerX = "X" ;
let toggleTurn = true;
let currentPlayer = playerX

cells.forEach(cell => {
    cell.addEventListener("click", () => {
       if(currentPlayer === playerO){
        currentPlayer = playerX
       }else{
        currentPlayer = playerO
       }
        cell.classList.add("disabled")

        addInCell(cell , currentPlayer)
       if(winCheck(currentPlayer)){
        addInactive()
        resultText.innerText = `Player ${currentPlayer} win the game`  
       } else if(isDraw()){
        addInactive()
        resultText.innerText =  "Draw the Game!";
       } else{
        swapPlayers()
       }
    })
})

function winCheck(currentPlayer) {
    for (let i = 0; i < winningConditions.length; i++) {
        let condition = winningConditions[i];
        let hasWon = true;

        for (let j = 0; j < condition.length; j++) {
            let index = condition[j];

            if (!cells[index].classList.contains(currentPlayer)) {
                hasWon = false;
                break;
            }
        }

        if (hasWon) {
            return true;
        }
    }

    return false;
}

function isDraw() {
    for (let i = 0; i < cells.length; i++) {
        let cell = cells[i];

        let isFilled =
            cell.classList.contains(playerX) ||
            cell.classList.contains(playerO);

        if (!isFilled) {
            return false; 
        }
    }

    return true; 
}


function swapPlayers() {
    toggleTurn = !toggleTurn;
    if(toggleTurn){
        playerOne.classList.add("active")
        playerTwo.classList.remove("active")
    }else{
         playerTwo.classList.add("active")
        playerOne.classList.remove("active")
    }
}

function addInCell(cell , currentPlayer){
    cell.innerHTML = currentPlayer;
    cell.classList.add(currentPlayer)
}

function addInactive(){
    result.classList.remove("inactive")
}
restartBtn.addEventListener("click",() => {
    location.reload()
})
