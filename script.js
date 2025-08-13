document.addEventListener('DOMContentLoaded', () => {
    // Game constants
    const BOARD_SIZE = 20;
    const WIN_CONDITION = 5;
    
    // Game variables
    let board = [];
    let currentPlayer = 'x';
    let gameOver = false;
    let moveHistory = [];
    
    // DOM elements
    const boardElement = document.getElementById('board');
    const currentPlayerElement = document.getElementById('current-player');
    const resetButton = document.getElementById('reset-button');
    const undoButton = document.getElementById('undo-button');
    const gameResultElement = document.getElementById('game-result');
    const modal = document.getElementById('winner-modal');
    const closeButton = document.querySelector('.close-button');
    const winnerMessage = document.getElementById('winner-message');
    const playAgainButton = document.getElementById('play-again-button');
    
    // Initialize game
    initGame();
    
    // Event listeners
    resetButton.addEventListener('click', resetGame);
    undoButton.addEventListener('click', undoLastMove);
    closeButton.addEventListener('click', () => {
        modal.style.display = "none";
    });
    playAgainButton.addEventListener('click', () => {
        modal.style.display = "none";
        resetGame();
    });
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
    
    /**
     * Initialize the game board
     */
    function initGame() {
        // Clear board array
        board = Array(BOARD_SIZE).fill().map(() => Array(BOARD_SIZE).fill(''));
        
        // Clear the board element
        boardElement.innerHTML = '';
        
        // Create board cells
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let col = 0; col < BOARD_SIZE; col++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                cell.dataset.row = row;
                cell.dataset.col = col;
                cell.addEventListener('click', cellClickHandler);
                boardElement.appendChild(cell);
            }
        }
        
        // Reset game state
        currentPlayer = 'x';
        currentPlayerElement.textContent = currentPlayer.toUpperCase();
        gameOver = false;
        gameResultElement.textContent = '';
        
        // Clear move history
        moveHistory = [];
        updateUndoButton();
    }
    
    /**
     * Handle cell click event
     */
    function cellClickHandler(event) {
        if (gameOver) return;
        
        const cell = event.target;
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        
        // Check if cell is already occupied
        if (board[row][col] !== '') return;
        
        // Store move in history
        moveHistory.push({
            row: row,
            col: col,
            player: currentPlayer
        });
        
        // Update board state
        board[row][col] = currentPlayer;
        
        // Update UI
        cell.textContent = currentPlayer.toUpperCase();
        cell.classList.add(currentPlayer);
        
        // Update undo button state
        updateUndoButton();
        
        // Check for winner
        if (checkWinner(row, col)) {
            gameOver = true;
            gameResultElement.textContent = `Người chơi ${currentPlayer.toUpperCase()} thắng!`;
            // Show winner popup
            showWinnerModal(`Người chơi ${currentPlayer.toUpperCase()} đã chiến thắng!`);
            return;
        }
        
        // Check for draw
        if (checkDraw()) {
            gameOver = true;
            gameResultElement.textContent = 'Hòa!';
            // Show draw popup
            showWinnerModal('Trận đấu kết thúc với kết quả hòa!');
            return;
        }
        
        // Switch player
        currentPlayer = currentPlayer === 'x' ? 'o' : 'x';
        currentPlayerElement.textContent = currentPlayer.toUpperCase();
    }
    
    /**
     * Check if the current move results in a win
     */
    function checkWinner(row, col) {
        const directions = [
            [1, 0],   // vertical
            [0, 1],   // horizontal
            [1, 1],   // diagonal down-right
            [1, -1]   // diagonal down-left
        ];
        
        for (const [dx, dy] of directions) {
            let count = 1;  // Count the current cell
            
            // Check in positive direction
            count += countConsecutive(row, col, dx, dy);
            
            // Check in negative direction
            count += countConsecutive(row, col, -dx, -dy);
            
            // If we have 5 or more consecutive pieces, we have a winner
            if (count >= WIN_CONDITION) {
                return true;
            }
        }
        
        return false;
    }
    
    /**
     * Count consecutive pieces of the same player in a given direction
     */
    function countConsecutive(row, col, dx, dy) {
        const player = board[row][col];
        let count = 0;
        let r = row + dx;
        let c = col + dy;
        
        while (
            r >= 0 && r < BOARD_SIZE && 
            c >= 0 && c < BOARD_SIZE && 
            board[r][c] === player
        ) {
            count++;
            r += dx;
            c += dy;
        }
        
        return count;
    }
    
    /**
     * Check if the game is a draw
     */
    function checkDraw() {
        for (let row = 0; row < BOARD_SIZE; row++) {
            for (let col = 0; col < BOARD_SIZE; col++) {
                if (board[row][col] === '') {
                    return false;
                }
            }
        }
        return true;
    }
    
    /**
     * Reset the game
     */
    function resetGame() {
        initGame();
    }
    
    /**
     * Show winner modal with message
     */
    function showWinnerModal(message) {
        winnerMessage.textContent = message;
        modal.style.display = "block";
    }
    
    /**
     * Update the undo button state based on move history
     */
    function updateUndoButton() {
        undoButton.disabled = moveHistory.length === 0 || gameOver;
    }
    
    /**
     * Undo the last move
     */
    function undoLastMove() {
        if (moveHistory.length === 0 || gameOver) return;
        
        // Get the last move
        const lastMove = moveHistory.pop();
        const { row, col } = lastMove;
        
        // Clear the cell
        board[row][col] = '';
        
        // Update UI
        const cellIndex = row * BOARD_SIZE + col;
        const cell = boardElement.children[cellIndex];
        cell.textContent = '';
        cell.classList.remove('x', 'o');
        
        // Switch back to previous player
        currentPlayer = currentPlayer === 'x' ? 'o' : 'x';
        currentPlayerElement.textContent = currentPlayer.toUpperCase();
        
        // Update undo button state
        updateUndoButton();
    }
});
