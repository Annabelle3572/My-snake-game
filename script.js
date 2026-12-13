const canvas = document.getElementById("gameBoard");
const ctx = canvas.getContext("2d");

const box = 20;
let snake = [{ x: 200, y: 200 }];
let food = { x: 100, y: 100 };
let direction = "RIGHT";
let score = 0;
let gameOver = false;

function changeDirection(event) {
    if (event.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    } else if (event.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    } else if (event.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    } else if (event.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }
}

document.addEventListener("keydown", changeDirection);

function generateFood() {
    let validPosition = false;

    while (!validPosition) {
        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };

        validPosition = !snake.some(part => part.x === food.x && part.y === food.y);
    }
}

function drawGame() {
    if (gameOver) {
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";
        ctx.font = "30px Arial";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
        ctx.textAlign = "start";
        return;
    }

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    ctx.fillStyle = "limegreen";
    snake.forEach(part => ctx.fillRect(part.x, part.y, box, box));

    const head = { x: snake[0].x, y: snake[0].y };

    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;

    const ateFood = head.x === food.x && head.y === food.y;

    if (ateFood) {
        score++;
        document.getElementById("score").innerText = score;
        generateFood();
    } else {
        snake.pop();
    }

    if (
        head.x < 0 ||
        head.x >= canvas.width ||
        head.y < 0 ||
        head.y >= canvas.height ||
        snake.some(part => part.x === head.x && part.y === head.y)
    ) {
        gameOver = true;
    }

    snake.unshift(head);
}

function restartGame() {
    snake = [{ x: 200, y: 200 }];
    food = { x: 100, y: 100 };
    direction = "RIGHT";
    score = 0;
    gameOver = false;
    document.getElementById("score").innerText = score;
}

setInterval(drawGame, 150);
