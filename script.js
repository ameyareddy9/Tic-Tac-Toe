const gameBoard = (() => {
    let board = [[' ', ' ', ' '],
                 [' ', ' ', ' '],
                 [' ', ' ', ' ']];
    
    const mark = function(val, i, j) {
        board[i][j] = val;
    }

    const getBoard = function() {
        const copy = [[...board[0]], [...board[1]], [...board[2]]];
        return copy;
    }

    const clearBoard = function() {
        board = [[' ', ' ', ' '],
                 [' ', ' ', ' '],
                 [' ', ' ', ' ']];
    }

    return {mark, getBoard, clearBoard};
})();

const createPlayer = (name, sign) => {
    let row = [0, 0, 0], col = [0, 0, 0], dia = [0, 0];

    const addMark = (i, j) => {
        if(i >= 0 && j >= 0 && i <= 2 && j <= 2 && gameBoard.getBoard()[i][j] === ' ') {
            row[i]++; col[j]++; if(i == j) dia[0]++; if(i + j == 2) dia[1]++;
            gameBoard.mark(sign, i, j);
            return true;
        }
        return false;
    }

    const checkIfWon = (i, j) => {
        if(row[i] == 3 || col[j] == 3 || (i == j && dia[0] == 3) || (i + j == 2 && dia[1] == 3)) return true;
        return false;
    }

    const clearScore = () => {
        row = [0, 0, 0], col = [0, 0, 0], dia = [0, 0];
    }

    return {name, sign, addMark, checkIfWon, clearScore};
}

const playGame = (() => {
    const player1 = prompt("Player 1:");
    const p1 = createPlayer(player1, 'O');
    const player2 = prompt("Player 2:")
    const p2 = createPlayer(player2, 'X');
    let turns = 0;

    const restart = () => {
            console.log("restarting...")
            turns = 0;
            p1.clearScore();
            p2.clearScore();
            gameBoard.clearBoard();
        }

    while(1) {
        const mark = prompt(`${turns & 1 ? "Player2" : "Player1"}'s turn: `);

        if(mark === "R") {
            restart();
            continue;
        }

        let [i, j] = mark.trim().split(" ");
        i = Number(i); j = Number(j);
        if(turns & 1 ? p2.addMark(i, j) : p1.addMark(i, j)) {
            turns++;

            const board = gameBoard.getBoard();
            console.log(`[${board[0][0]} ${board[0][1]} ${board[0][2]}]
[${board[1][0]} ${board[1][1]} ${board[1][2]}]
[${board[2][0]} ${board[2][1]} ${board[2][2]}]`);

            if(turns >= 5) {
                if(turns & 1 ? p1.checkIfWon(i, j) : p2.checkIfWon(i, j)) {
                    const playerWon = (turns & 1 ? player1 : player2);
                    console.log(`${playerWon} won the game!`)
                    restart();
                    continue;
                }
                
                else if(turns === 9) {
                    console.log("Game ends in a draw!");
                    restart();
                    continue;
                }
            }
        }
    }
});

playGame(); 


