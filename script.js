const gameBoard = (() => {
    let board = [[0, 0, 0],
                 [0, 0, 0],
                 [0, 0, 0]];
    
    const mark = function(val, i, j) {
        if(i < 0 || j < 0 || i > 2 || j > 2 || board[i][j] != 0 || (val != 1 && val != -1)) return;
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




