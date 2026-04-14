const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 300;
canvas.height = 300;

let snake, direction, food, score, gameLoop;

// Sounds
const eatSound = new Audio("sounds/eat.mp3");
const gameOverSound = new Audio("sounds/gameover.mp3");

function startGame() {
  snake = [{ x: 160, y: 160 }];
  direction = "right";
  score = 0;
  food = spawnFood();

  document.getElementById("score").innerText = score;

  clearInterval(gameLoop);
  gameLoop = setInterval(update, 120);
}

function spawnFood() {
  return {
    x: Math.floor(Math.random() * 15) * 20,
    y: Math.floor(Math.random() * 15) * 20
  };
}

function setDirection(dir) {
  direction = dir;
}

function update() {
  let head = { ...snake[0] };

  // Move snake
  if (direction === "up") head.y -= 20;
  if (direction === "down") head.y += 20;
  if (direction === "left") head.x -= 20;
  if (direction === "right") head.x += 20;

  // Add new head
  snake.unshift(head);

  // Eat food
  if (head.x === food.x && head.y === food.y) {
    score++;
    document.getElementById("score").innerText = score;
    food = spawnFood();

    eatSound.currentTime = 0;
    eatSound.play();

    if (navigator.vibrate) navigator.vibrate(50);

  } else {
    snake.pop();
  }

  // Collision check
  if (collision(head)) {
    endGame();
    return;
  }

  draw();
}

function collision(head) {
  if (head.x < 0 || head.y < 0 || head.x >= 300 || head.y >= 300) return true;

  for (let i = 1; i < snake.length; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) return true;
  }
  return false;
}

function endGame() {
  clearInterval(gameLoop);

  gameOverSound.currentTime = 0;
  gameOverSound.play();

  if (navigator.vibrate) {
    navigator.vibrate([200, 100, 200]);
  }

  alert("Game Over! Score: " + score);
}

function draw() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, 300, 300);

  // Food
  ctx.fillStyle = "#ff4757";
  ctx.fillRect(food.x, food.y, 20, 20);

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#00ffcc" : "#00cc99";
    ctx.fillRect(part.x, part.y, 20, 20);
  });
}

// Keyboard support
document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp") direction = "up";
  if (e.key === "ArrowDown") direction = "down";
  if (e.key === "ArrowLeft") direction = "left";
  if (e.key === "ArrowRight") direction = "right";
});