const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const GRID_SIZE = 20;
const SPEED = 120;

let snake;
let direction;
let nextDirection;
let food;
let score;
let gameOver;
let lastTime = 0;

// ------------------ CLASSES ------------------

class SnakePart {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    draw() {
        ctx.fillStyle = 'lime';
        ctx.fillRect(this.x, this.y, GRID_SIZE, GRID_SIZE);
    }
}

// ------------------ GAME SETUP ------------------

function initGame() {
    snake = [new SnakePart(200, 200)];
    direction = { x: 0, y: 0 };
    nextDirection = { x: 0, y: 0 };
    score = 0;
    gameOver = false;
    spawnFood();
}

function spawnFood() {
    const maxX = canvas.width / GRID_SIZE;
    const maxY = canvas.height / GRID_SIZE;

    food = {
        x: Math.floor(Math.random() * maxX) * GRID_SIZE,
        y: Math.floor(Math.random() * maxY) * GRID_SIZE
    };
}

// ------------------ DRAW ------------------

function drawFood() {
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food.y, GRID_SIZE, GRID_SIZE);
}

function drawSnake() {
    snake.forEach(part => part.draw());
}

// ------------------ LOGIC ------------------

function moveSnake() {
    direction = { ...nextDirection };

    const head = snake[0];
    const newHead = new SnakePart(
        head.x + direction.x * GRID_SIZE,
        head.y + direction.y * GRID_SIZE
    );

    snake.unshift(newHead);

    // Eat food
    if (newHead.x === food.x && newHead.y === food.y) {
        score++;
        spawnFood();
    } else {
        snake.pop();
    }

    checkCollision();
}

function checkCollision() {
    const head = snake[0];

    // Wall collision
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= canvas.width ||
        head.y >= canvas.height
    ) {
        gameOver = true;
        return;
    }

    // Self collision
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver = true;
            return;
        }
    }
}

// ------------------ GAME OVER SCREEN ------------------

function drawGameOver() {
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = '30px Arial';
    ctx.fillText(
        `Game Over! Score: ${score}`,
        canvas.width / 2,
        canvas.height / 2
    );

    ctx.font = '18px Arial';
    ctx.fillText(
        'Press SPACE to restart',
        canvas.width / 2,
        canvas.height / 2 + 40
    );
}

// ------------------ MAIN LOOP ------------------

function gameLoop(time) {
    requestAnimationFrame(gameLoop);

    if (gameOver) {
        drawGameOver();
        return;
    }

    const delta = time - lastTime;
    if (delta > SPEED) {
        lastTime = time;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        moveSnake();
        drawFood();
        drawSnake();
    }
}

// ------------------ CONTROLS ------------------

document.addEventListener('keydown', e => {
    if (e.key === ' ' && gameOver) {
        initGame();
        return;
    }

    if (e.key === 'ArrowUp' && direction.y === 0) {
        nextDirection = { x: 0, y: -1 };
    }
    if (e.key === 'ArrowDown' && direction.y === 0) {
        nextDirection = { x: 0, y: 1 };
    }
    if (e.key === 'ArrowLeft' && direction.x === 0) {
        nextDirection = { x: -1, y: 0 };
    }
    if (e.key === 'ArrowRight' && direction.x === 0) {
        nextDirection = { x: 1, y: 0 };
    }
});

// ------------------ START ------------------

initGame();
requestAnimationFrame(gameLoop);
