// 游戏配置
const BOARD_SIZE = 15; // 15x15 棋盘
const CELL_SIZE = 40; // 每个格子的大小
const PIECE_RADIUS = 16; // 棋子半径

// 游戏状态
let board = []; // 棋盘状态：0=空，1=黑棋，2=白棋
let currentPlayer = 1; // 1=玩家(黑棋)，2=AI(白棋)
let gameOver = false;
let difficulty = 'medium';

// 初始化
const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const currentPlayerEl = document.getElementById('currentPlayer');
const difficultySelect = document.getElementById('difficulty');
const newGameBtn = document.getElementById('newGame');

// 初始化棋盘
function initBoard() {
    board = [];
    for (let i = 0; i < BOARD_SIZE; i++) {
        board[i] = [];
        for (let j = 0; j < BOARD_SIZE; j++) {
            board[i][j] = 0;
        }
    }
    currentPlayer = 1;
    gameOver = false;
    updateStatus();
    drawBoard();
}

// 绘制棋盘
function drawBoard() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制背景
    ctx.fillStyle = '#deb887';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制网格线
    ctx.strokeStyle = '#8b4513';
    ctx.lineWidth = 1;
    
    const offset = CELL_SIZE;
    const boardWidth = (BOARD_SIZE - 1) * CELL_SIZE;
    
    for (let i = 0; i < BOARD_SIZE; i++) {
        const pos = i * CELL_SIZE + offset;
        
        // 横线
        ctx.beginPath();
        ctx.moveTo(offset, pos);
        ctx.lineTo(offset + boardWidth, pos);
        ctx.stroke();
        
        // 竖线
        ctx.beginPath();
        ctx.moveTo(pos, offset);
        ctx.lineTo(pos, offset + boardWidth);
        ctx.stroke();
    }
    
    // 绘制天元和星位
    const starPositions = [3, 7, 11];
    ctx.fillStyle = '#8b4513';
    starPositions.forEach(x => {
        starPositions.forEach(y => {
            const px = x * CELL_SIZE + offset;
            const py = y * CELL_SIZE + offset;
            ctx.beginPath();
            ctx.arc(px, py, 4, 0, Math.PI * 2);
            ctx.fill();
        });
    });
    
    // 绘制棋子
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] !== 0) {
                drawPiece(i, j, board[i][j]);
            }
        }
    }
}

// 绘制棋子
function drawPiece(row, col, player) {
    const x = col * CELL_SIZE + CELL_SIZE;
    const y = row * CELL_SIZE + CELL_SIZE;
    
    ctx.beginPath();
    ctx.arc(x, y, PIECE_RADIUS, 0, Math.PI * 2);
    
    if (player === 1) {
        // 黑棋
        const gradient = ctx.createRadialGradient(x - 3, y - 3, 0, x, y, PIECE_RADIUS);
        gradient.addColorStop(0, '#666');
        gradient.addColorStop(1, '#000');
        ctx.fillStyle = gradient;
    } else {
        // 白棋
        const gradient = ctx.createRadialGradient(x - 3, y - 3, 0, x, y, PIECE_RADIUS);
        gradient.addColorStop(0, '#fff');
        gradient.addColorStop(1, '#ddd');
        ctx.fillStyle = gradient;
    }
    
    ctx.fill();
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    ctx.stroke();
}

// 将屏幕坐标转换为棋盘坐标
function screenToBoard(x, y) {
    const rect = canvas.getBoundingClientRect();
    const canvasX = x - rect.left;
    const canvasY = y - rect.top;
    
    const col = Math.round((canvasX - CELL_SIZE) / CELL_SIZE);
    const row = Math.round((canvasY - CELL_SIZE) / CELL_SIZE);
    
    if (row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE) {
        return { row, col };
    }
    return null;
}

// 落子
function placePiece(row, col, player) {
    if (board[row][col] !== 0 || gameOver) {
        return false;
    }
    
    board[row][col] = player;
    drawBoard();
    
    // 检查胜负
    if (checkWin(row, col, player)) {
        gameOver = true;
        if (player === 1) {
            statusEl.textContent = '恭喜！你赢了！';
            statusEl.style.color = '#4CAF50';
        } else {
            statusEl.textContent = 'AI获胜！';
            statusEl.style.color = '#f44336';
        }
        return true;
    }
    
    // 检查平局
    if (isBoardFull()) {
        gameOver = true;
        statusEl.textContent = '平局！';
        statusEl.style.color = '#ff9800';
        return true;
    }
    
    return true;
}

// 检查是否获胜
function checkWin(row, col, player) {
    const directions = [
        [[0, 1], [0, -1]],   // 横向
        [[1, 0], [-1, 0]],   // 纵向
        [[1, 1], [-1, -1]],  // 主对角线
        [[1, -1], [-1, 1]]   // 副对角线
    ];
    
    for (let dir of directions) {
        let count = 1; // 包括当前棋子
        
        // 检查两个方向
        for (let d of dir) {
            let r = row + d[0];
            let c = col + d[1];
            
            while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && 
                   board[r][c] === player) {
                count++;
                r += d[0];
                c += d[1];
            }
        }
        
        if (count >= 5) {
            return true;
        }
    }
    
    return false;
}

// 检查棋盘是否已满
function isBoardFull() {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === 0) {
                return false;
            }
        }
    }
    return true;
}

// 更新状态显示
function updateStatus() {
    if (gameOver) {
        return;
    }
    
    if (currentPlayer === 1) {
        statusEl.textContent = '轮到你了，请落子';
        statusEl.style.color = '#333';
        currentPlayerEl.textContent = '当前玩家: 黑棋 (你)';
    } else {
        statusEl.textContent = 'AI思考中...';
        statusEl.style.color = '#666';
        currentPlayerEl.textContent = '当前玩家: 白棋 (AI)';
    }
}

// AI落子 - 简单难度
function aiMoveEasy() {
    // 随机选择一个空位
    const emptyCells = [];
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === 0) {
                emptyCells.push({ row: i, col: j });
            }
        }
    }
    
    if (emptyCells.length === 0) {
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const move = emptyCells[randomIndex];
    
    setTimeout(() => {
        placePiece(move.row, move.col, 2);
        currentPlayer = 1;
        updateStatus();
    }, 300);
}

// AI落子 - 中等难度
function aiMoveMedium() {
    // 1. 检查是否能获胜（连成五子）
    let move = findWinningMove(2);
    if (move) {
        setTimeout(() => {
            placePiece(move.row, move.col, 2);
            currentPlayer = 1;
            updateStatus();
        }, 300);
        return;
    }
    
    // 2. 检查是否需要防守（阻止玩家获胜）
    move = findWinningMove(1);
    if (move) {
        setTimeout(() => {
            placePiece(move.row, move.col, 2);
            currentPlayer = 1;
            updateStatus();
        }, 300);
        return;
    }
    
    // 3. 尝试形成活四或冲四
    move = findBestMove(2);
    if (move) {
        setTimeout(() => {
            placePiece(move.row, move.col, 2);
            currentPlayer = 1;
            updateStatus();
        }, 300);
        return;
    }
    
    // 4. 随机选择
    aiMoveEasy();
}

// AI落子 - 困难难度
function aiMoveHard() {
    // 使用Minimax算法
    const move = minimax(board, 3, true, -Infinity, Infinity);
    
    setTimeout(() => {
        if (move && move.row !== undefined && move.col !== undefined) {
            placePiece(move.row, move.col, 2);
            currentPlayer = 1;
            updateStatus();
        } else {
            // 如果Minimax失败，使用中等难度策略
            aiMoveMedium();
        }
    }, 500);
}

// 查找获胜的落子位置
function findWinningMove(player) {
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === 0) {
                board[i][j] = player;
                if (checkWin(i, j, player)) {
                    board[i][j] = 0;
                    return { row: i, col: j };
                }
                board[i][j] = 0;
            }
        }
    }
    return null;
}

// 评估位置分数
function evaluatePosition(row, col, player) {
    if (board[row][col] !== 0) {
        return 0;
    }
    
    let score = 0;
    const directions = [
        [[0, 1], [0, -1]],   // 横向
        [[1, 0], [-1, 0]],   // 纵向
        [[1, 1], [-1, -1]],  // 主对角线
        [[1, -1], [-1, 1]]   // 副对角线
    ];
    
    for (let dir of directions) {
        let pattern = '';
        
        // 收集这个方向的模式
        for (let d of dir) {
            let r = row + d[0];
            let c = col + d[1];
            let count = 0;
            
            while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && count < 4) {
                if (board[r][c] === player) {
                    pattern += '1';
                } else if (board[r][c] === 0) {
                    pattern += '0';
                } else {
                    break;
                }
                r += d[0];
                c += d[1];
                count++;
            }
        }
        
        // 评估模式
        const fullPattern = pattern.split('').reverse().join('') + '0' + pattern;
        
        // 五连
        if (fullPattern.includes('11111')) {
            score += 100000;
        }
        // 活四
        else if (fullPattern.includes('011110')) {
            score += 10000;
        }
        // 冲四
        else if (fullPattern.includes('01111') || fullPattern.includes('11110')) {
            score += 1000;
        }
        // 活三
        else if (fullPattern.includes('01110')) {
            score += 100;
        }
        // 眠三
        else if (fullPattern.includes('0111') || fullPattern.includes('1110')) {
            score += 10;
        }
        // 活二
        else if (fullPattern.includes('0110')) {
            score += 1;
        }
    }
    
    return score;
}

// 找到最佳落子位置（中等难度使用）
function findBestMove(player) {
    let bestScore = -1;
    let bestMove = null;
    
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === 0) {
                const score = evaluatePosition(i, j, player);
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = { row: i, col: j };
                }
            }
        }
    }
    
    return bestMove;
}

// Minimax算法（困难难度使用）
function minimax(board, depth, isMaximizing, alpha, beta) {
    // 检查游戏是否结束
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] !== 0) {
                if (checkWin(i, j, board[i][j])) {
                    if (board[i][j] === 2) {
                        return { score: 10000 - depth };
                    } else {
                        return { score: -10000 + depth };
                    }
                }
            }
        }
    }
    
    if (depth === 0 || isBoardFull()) {
        return { score: evaluateBoard() };
    }
    
    if (isMaximizing) {
        let maxScore = -Infinity;
        let bestMove = null;
        
        const moves = getPossibleMoves();
        for (let move of moves) {
            board[move.row][move.col] = 2;
            const result = minimax(board, depth - 1, false, alpha, beta);
            board[move.row][move.col] = 0;
            
            if (result.score > maxScore) {
                maxScore = result.score;
                bestMove = move;
            }
            
            alpha = Math.max(alpha, result.score);
            if (beta <= alpha) {
                break; // Alpha-Beta剪枝
            }
        }
        
        return { score: maxScore, ...bestMove };
    } else {
        let minScore = Infinity;
        let bestMove = null;
        
        const moves = getPossibleMoves();
        for (let move of moves) {
            board[move.row][move.col] = 1;
            const result = minimax(board, depth - 1, true, alpha, beta);
            board[move.row][move.col] = 0;
            
            if (result.score < minScore) {
                minScore = result.score;
                bestMove = move;
            }
            
            beta = Math.min(beta, result.score);
            if (beta <= alpha) {
                break; // Alpha-Beta剪枝
            }
        }
        
        return { score: minScore, ...bestMove };
    }
}

// 评估整个棋盘
function evaluateBoard() {
    let score = 0;
    
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] === 2) {
                score += evaluatePosition(i, j, 2);
            } else if (board[i][j] === 1) {
                score -= evaluatePosition(i, j, 1);
            }
        }
    }
    
    return score;
}

// 获取可能的落子位置（优化：只考虑有棋子附近的空位）
function getPossibleMoves() {
    const moves = [];
    const used = new Set();
    
    for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
            if (board[i][j] !== 0) {
                // 检查周围8个方向
                for (let di = -2; di <= 2; di++) {
                    for (let dj = -2; dj <= 2; dj++) {
                        const ni = i + di;
                        const nj = j + dj;
                        if (ni >= 0 && ni < BOARD_SIZE && nj >= 0 && nj < BOARD_SIZE &&
                            board[ni][nj] === 0) {
                            const key = `${ni},${nj}`;
                            if (!used.has(key)) {
                                used.add(key);
                                moves.push({ row: ni, col: nj });
                            }
                        }
                    }
                }
            }
        }
    }
    
    // 如果棋盘为空，返回中心位置
    if (moves.length === 0) {
        moves.push({ row: Math.floor(BOARD_SIZE / 2), col: Math.floor(BOARD_SIZE / 2) });
    }
    
    return moves;
}

// 鼠标点击事件
canvas.addEventListener('click', (e) => {
    if (gameOver || currentPlayer !== 1) {
        return;
    }
    
    const pos = screenToBoard(e.clientX, e.clientY);
    if (pos && placePiece(pos.row, pos.col, 1)) {
        currentPlayer = 2;
        updateStatus();
        
        // AI落子
        if (!gameOver) {
            difficulty = difficultySelect.value;
            if (difficulty === 'easy') {
                aiMoveEasy();
            } else if (difficulty === 'medium') {
                aiMoveMedium();
            } else {
                aiMoveHard();
            }
        }
    }
});

// 新游戏按钮
newGameBtn.addEventListener('click', () => {
    difficulty = difficultySelect.value;
    initBoard();
});

// 难度选择变化
difficultySelect.addEventListener('change', () => {
    if (!gameOver) {
        difficulty = difficultySelect.value;
    }
});

// 初始化游戏
initBoard();

