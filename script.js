const gameBoard = (() => {
    let board = [[0, 0, 0],
                 [0, 0, 0],
                 [0, 0, 0]];
    
    const mark = function(val, i, j) {
        if(i < 0 || j < 0 || i > 2 || j > 2) return;
        board[i][j] = val;
    }

    const getBoard = function() {
        const copy = [[...board[0]], [...board[1]], [...board[2]]];
        return copy;
    }

    const clearBoard = function() {
        board = [[0, 0, 0],
                 [0, 0, 0],
                 [0, 0, 0]];
    }

    return {mark, getBoard, clearBoard};
})();

const createPlayer = (name, sign) => {
    let row = [0, 0, 0], col = [0, 0, 0], dia = [0, 0];

    const addMark = (i, j) => {
        if(gameBoard.getBoard()[i][j] == 0) {
            row[i]++; col[j]++; if(i == j) dia[0]++; if(i + j == 2) dia[1]++;
            gameBoard.mark((sign == 'O' ? 1 : -1), i, j);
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

const p1 = createPlayer("p1", 'O');
const p2 = createPlayer("p2", 'X');


