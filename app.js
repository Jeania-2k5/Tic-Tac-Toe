// Game State
const gameState = {
    board: Array(9).fill(null),
    currentPlayer: 'X',
    gameMode: null,
    gameActive: true,
    isAnimating: false,
    botDelay: 600,
};

// DOM Elements
const board = document.getElementById('board');
const menuOverlay = document.getElementById('menuOverlay');
const gameOverlay = document.getElementById('gameOverlay');
const resultText = document.getElementById('resultText');
const gameInfo = document.getElementById('gameInfo');
const winLine = document.getElementById('winLine');
const backToMenuBtn = document.getElementById('backToMenuBtn');

// Initialize cells
function initializeBoard() {
    board.innerHTML = '';
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.index = i;
        cell.innerHTML = '<svg class="cell-svg" viewBox="0 0 100 100"></svg>';
        cell.addEventListener('click', handleCellClick);
        cell.addEventListener('mouseenter', handleCellHover);
        cell.addEventListener('mouseleave', handleCellLeave);
        board.appendChild(cell);
    }
}

// Handle mode selection
document.querySelectorAll('.mode-button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        gameState.gameMode = e.target.dataset.mode;
        menuOverlay.classList.add('menu-hidden');
        gameState.board = Array(9).fill(null);
        gameState.currentPlayer = 'X';
        gameState.gameActive = true;
        initializeBoard();
        updateGameInfo();
    });
});

// Back to menu button
backToMenuBtn.addEventListener('click', () => {
    location.reload();
});

// Cell click handler
function handleCellClick(e) {
    const cell = e.currentTarget;
    const index = parseInt(cell.dataset.index);

    if (gameState.isAnimating || board.classList.contains('board-locked')) {
        return;
    }

    if (gameState.board[index] !== null || !gameState.gameActive) {
        triggerShake();
        return;
    }

    makeMove(index, gameState.currentPlayer);

    // Check for win/draw
    const result = checkGameEnd();
    if (result) {
        endGame(result);
        return;
    }

    // Switch player
    gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
    updateGameInfo();

    // Bot move
    if (gameState.gameMode !== 'pvp' && gameState.currentPlayer === 'O') {
        board.classList.add('board-locked');
        setTimeout(() => {
            const botMove = getBotMove();
            makeMove(botMove, 'O');

            const result = checkGameEnd();
            if (result) {
                endGame(result);
                board.classList.remove('board-locked');
                return;
            }

            gameState.currentPlayer = 'X';
            updateGameInfo();
            board.classList.remove('board-locked');
        }, gameState.botDelay);
    }
}

// Handle hover preview
function handleCellHover(e) {
    const cell = e.currentTarget;
    const index = parseInt(cell.dataset.index);

    if (gameState.board[index] === null && gameState.gameActive && gameState.currentPlayer === 'X') {
        const svg = cell.querySelector('.cell-svg');
        drawPiece(svg, 'X', true);
    }
}

function handleCellLeave(e) {
    const cell = e.currentTarget;
    const index = parseInt(cell.dataset.index);
    const svg = cell.querySelector('.cell-svg');
    // Only clear if the cell is still empty
    if (gameState.board[index] === null) {
        svg.innerHTML = '';
    }
}

// Draw piece on board
function makeMove(index, player) {
    gameState.board[index] = player;
    const cell = document.querySelector(`[data-index="${index}"]`);
    const svg = cell.querySelector('.cell-svg');
    svg.innerHTML = '';
    drawPiece(svg, player, false);
}

// Draw SVG piece
function drawPiece(svg, player, isPreview) {
    // Clear any existing content first (especially preview pieces)
    if (!isPreview) {
        svg.innerHTML = '';
    }
    
    const size = 40;
    const startX = 50 - size / 2;
    const startY = 50 - size / 2;

    if (player === 'X') {
        const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line1.setAttribute('x1', startX);
        line1.setAttribute('y1', startY);
        line1.setAttribute('x2', startX + size);
        line1.setAttribute('y2', startY + size);
        line1.setAttribute('stroke', '#ffffff');
        line1.setAttribute('stroke-width', '3');
        line1.setAttribute('stroke-linecap', 'round');
        if (!isPreview) {
            line1.classList.add('piece-x');
        } else {
            line1.classList.add('piece-preview');
        }

        const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line2.setAttribute('x1', startX + size);
        line2.setAttribute('y1', startY);
        line2.setAttribute('x2', startX);
        line2.setAttribute('y2', startY + size);
        line2.setAttribute('stroke', '#ffffff');
        line2.setAttribute('stroke-width', '3');
        line2.setAttribute('stroke-linecap', 'round');
        if (!isPreview) {
            line2.classList.add('piece-x');
        } else {
            line2.classList.add('piece-preview');
        }

        svg.appendChild(line1);
        svg.appendChild(line2);
    } else {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', '50');
        circle.setAttribute('cy', '50');
        circle.setAttribute('r', size / 2);
        circle.setAttribute('fill', 'none');
        circle.setAttribute('stroke', '#ffffff');
        circle.setAttribute('stroke-width', '3');
        if (!isPreview) {
            circle.classList.add('piece-o');
        } else {
            circle.classList.add('piece-preview');
        }

        svg.appendChild(circle);
    }
}

// Check for win or draw
function checkGameEnd() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (
            gameState.board[a] !== null &&
            gameState.board[a] === gameState.board[b] &&
            gameState.board[b] === gameState.board[c]
        ) {
            return { type: 'win', player: gameState.board[a], combo };
        }
    }

    if (gameState.board.every(cell => cell !== null)) {
        return { type: 'draw' };
    }

    return null;
}

// End game
function endGame(result) {
    gameState.gameActive = false;
    board.classList.add('board-locked');

    if (result.type === 'win') {
        const { player, combo } = result;
        setTimeout(() => {
            // Draw win line
            drawWinLine(combo);
            // Fade losing pieces
            fadeLosingPieces(combo);
            // Show result
            setTimeout(() => {
                resultText.textContent = `${player} WINS`;
                gameOverlay.classList.remove('game-overlay-hidden');
            }, 400);
        }, 200);
    } else {
        resultText.textContent = "IT'S A DRAW";
        gameOverlay.classList.remove('game-overlay-hidden');
    }
}

// Draw win line
function drawWinLine(combo) {
    const [a, b, c] = combo;
    const positions = [
        { row: 0, col: 0 }, // 0
        { row: 0, col: 1 }, // 1
        { row: 0, col: 2 }, // 2
        { row: 1, col: 0 }, // 3
        { row: 1, col: 1 }, // 4
        { row: 1, col: 2 }, // 5
        { row: 2, col: 0 }, // 6
        { row: 2, col: 1 }, // 7
        { row: 2, col: 2 }, // 8
    ];

    const startPos = positions[a];
    const endPos = positions[c];

    const startX = startPos.col * 100 + 50;
    const startY = startPos.row * 100 + 50;
    const endX = endPos.col * 100 + 50;
    const endY = endPos.row * 100 + 50;

    winLine.setAttribute('x1', startX);
    winLine.setAttribute('y1', startY);
    winLine.setAttribute('x2', endX);
    winLine.setAttribute('y2', endY);
    winLine.style.display = 'block';
}

// Fade losing pieces
function fadeLosingPieces(combo) {
    for (let i = 0; i < 9; i++) {
        if (!combo.includes(i) && gameState.board[i] !== null) {
            const cell = document.querySelector(`[data-index="${i}"]`);
            const svg = cell.querySelector('.cell-svg');
            const pieces = svg.querySelectorAll('line, circle');
            pieces.forEach(piece => piece.classList.add('losing-piece'));
        }
    }
}

// Trigger screen shake
function triggerShake() {
    const gameContainer = document.querySelector('[style*="position: absolute"]');
    gameContainer.classList.add('shake');
    setTimeout(() => {
        gameContainer.classList.remove('shake');
    }, 150);
}

// Update game info
function updateGameInfo() {
    if (gameState.gameMode === 'pvp') {
        gameInfo.textContent = `${gameState.currentPlayer}'S TURN`;
    } else {
        if (gameState.currentPlayer === 'X') {
            gameInfo.textContent = "YOUR TURN (X)";
        } else {
            gameInfo.textContent = "BOT THINKING (O)";
        }
    }
}

// Bot AI
function getBotMove() {
    if (gameState.gameMode === 'easy') {
        return getEasyMove();
    } else if (gameState.gameMode === 'medium') {
        return getMediumMove();
    } else if (gameState.gameMode === 'hard') {
        return getHardMove();
    }
}

// Easy bot: random move
function getEasyMove() {
    const available = gameState.board
        .map((cell, index) => (cell === null ? index : null))
        .filter(index => index !== null);
    return available[Math.floor(Math.random() * available.length)];
}

// Medium bot: win/block/random
function getMediumMove() {
    // Try to win
    const winMove = findWinningMove('O');
    if (winMove !== null) return winMove;

    // Try to block
    const blockMove = findWinningMove('X');
    if (blockMove !== null) return blockMove;

    // Random move
    return getEasyMove();
}

// Find winning move
function findWinningMove(player) {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        const cells = [gameState.board[a], gameState.board[b], gameState.board[c]];
        const emptyCount = cells.filter(cell => cell === null).length;
        const playerCount = cells.filter(cell => cell === player).length;

        if (playerCount === 2 && emptyCount === 1) {
            const emptyIndex = combo[cells.indexOf(null)];
            return emptyIndex;
        }
    }

    return null;
}

// Hard bot: Minimax algorithm
function getHardMove() {
    let bestScore = -Infinity;
    let bestMove = null;

    for (let i = 0; i < 9; i++) {
        if (gameState.board[i] === null) {
            gameState.board[i] = 'O';
            const score = minimax(0, false);
            gameState.board[i] = null;

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    return bestMove;
}

// Minimax algorithm
function minimax(depth, isMaximizing) {
    const result = checkGameEnd();

    if (result) {
        if (result.type === 'win') {
            return result.player === 'O' ? 10 - depth : depth - 10;
        } else {
            return 0;
        }
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (gameState.board[i] === null) {
                gameState.board[i] = 'O';
                const score = minimax(depth + 1, false);
                gameState.board[i] = null;
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (gameState.board[i] === null) {
                gameState.board[i] = 'X';
                const score = minimax(depth + 1, true);
                gameState.board[i] = null;
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

// Initialize
initializeBoard();
