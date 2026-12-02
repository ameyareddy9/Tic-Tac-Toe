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
    const player1 = prompt("Name of Player 1:");
    const p1 = createPlayer(player1, 'O');
    const player2 = prompt("Name of Player 2:")
    const p2 = createPlayer(player2, 'X');
    let turns = 0;
    let gameOver = false;

    const restart = () => {
            turns = 0;
            p1.clearScore();
            p2.clearScore();
            gameBoard.clearBoard();
            gameOver = false;
        }

    const getTurns = () => {
        return turns;
    }

    const getGameOver = () => {
        return gameOver;
    }

    const setGameoverToTrue = () => {
        gameOver = true;
    }

    const playMove = (i, j) => {
        if(turns & 1 ? p2.addMark(i, j) : p1.addMark(i, j)) {
            turns++;
            if(turns >= 5 && ((turns & 1) && p1.checkIfWon(i, j)) || (!(turns & 1) && p2.checkIfWon(i, j))) {
                gameOver = true;
                return true;
            }
        }
        return false;
    }

    return {setGameoverToTrue, getGameOver, getTurns, playMove, restart, p1, p2};
})();

const display = (() => {
    const state = document.getElementById("state");
    const restart = document.getElementById("restart");
    const cells = document.querySelectorAll(".cell");

    state.textContent = `${playGame.p1.name}'s move`;
    
    restart.addEventListener('click', () => {
        playGame.restart();
        cells.forEach(c => c.textContent = '    ');
        state.textContent = `${playGame.p1.name}'s move`;
    });

    cells.forEach((cell, i) => {
        cell.addEventListener("click", () => {
            if(playGame.getGameOver() === false) {
                const move = playGame.playMove(Math.floor(i / 3), i % 3);
                const turns = playGame.getTurns();
                if(move === true) state.textContent = `${turns & 1 ? playGame.p1.name : playGame.p2.name} won the game!`;
                else if(turns < 9) state.textContent = `${turns & 1 ? playGame.p2.name : playGame.p1.name}'s move`;
                else {
                    state.textContent = "It's a draw!";
                    playGame.setGameoverToTrue();
                }
                cell.textContent = gameBoard.getBoard()[Math.floor(i / 3)][i % 3];
            } 
        });
    });
})();




