const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const leftScoreEl = document.getElementById("leftScore");
const rightScoreEl = document.getElementById("rightScore");

let leftScore = 0;
let rightScore = 0;

const paddleWidth = 12, paddleHeight = 100;
const player = { x: 20, y: canvas.height / 2 - paddleHeight / 2, score: 0 };
const ai = { x: canvas.width - 32, y: canvas.height / 2 - paddleHeight / 2, score: 0 };

const ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  radius: 8,
  speedX: 5,
  speedY: 5
};

canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const y = e.clientY - rect.top - paddleHeight / 2;
  player.y = Math.max(0, Math.min(canvas.height - paddleHeight, y));
});

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2, false);
  ctx.closePath();
  ctx.fill();
}

function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.speedX = -ball.speedX;
}

function update() {
  ball.x += ball.speedX;
  ball.y += ball.speedY;

  // Üst ve alt duvar sektirmesi
  if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
    ball.speedY = -ball.speedY;
  }

  // AI Rakip hareketi
  ai.y += (ball.y - (ai.y + paddleHeight / 2)) * 0.08;
  ai.y = Math.max(0, Math.min(canvas.height - paddleHeight, ai.y));

  // Çarpmalar
  let currentPaddle = ball.x < canvas.width / 2 ? player : ai;

  if (
    ball.x - ball.radius < currentPaddle.x + paddleWidth &&
    ball.x + ball.radius > currentPaddle.x &&
    ball.y > currentPaddle.y &&
    ball.y < currentPaddle.y + paddleHeight
  ) {
    ball.speedX = -ball.speedX;
  }

  // Sayı kontrolü
  if (ball.x - ball.radius < 0) {
    rightScore++;
    rightScoreEl.textContent = rightScore;
    resetBall();
  } else if (ball.x + ball.radius > canvas.width) {
    leftScore++;
    leftScoreEl.textContent = leftScore;
    resetBall();
  }
}

function render() {
  drawRect(0, 0, canvas.width, canvas.height, "#020617");
  drawRect(player.x, player.y, paddleWidth, paddleHeight, "#38bdf8");
  drawRect(ai.x, ai.y, paddleWidth, paddleHeight, "#f43f5e");
  drawCircle(ball.x, ball.y, ball.radius, "#ffffff");
}

function gameLoop() {
  update();
  render();
  requestAnimationFrame(gameLoop);
}

gameLoop();