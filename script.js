let lives = 5;
let score = 0;
let time = 30;
let totalBlue = 0;
let pattern = 1;
let timer;

function startGame() {
  clearInterval(timer);

  lives = 5;
  score = 0;
  time = 30;

  document.getElementById("lives").innerText = lives;
  document.getElementById("score").innerText = score;
  document.getElementById("time").innerText = time;
  document.getElementById("result").innerText = "";

  const rows = document.getElementById("rows").value;
  const cols = document.getElementById("cols").value;

  createGrid(rows, cols);
  startTimer();
}

function createGrid(rows, cols) {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = `repeat(${cols}, 40px)`;

  totalBlue = 0;

  for (let i = 0; i < rows * cols; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");

    let rand;

    if (pattern === 1) {
      rand = Math.random();
    } else {
      rand = (i % 2 === 0) ? 0.2 : 0.7; // pattern 2
    }

    if (rand < 0.3) {
      tile.classList.add("blue");
      totalBlue++;
    } else if (rand < 0.5) {
      tile.classList.add("red");
    } else {
      tile.classList.add("green");
    }

    tile.onclick = () => handleClick(tile);

    grid.appendChild(tile);
  }
}

function handleClick(tile) {
  if (tile.classList.contains("blue")) {
    tile.style.background = "black";
    tile.classList.remove("blue");
    score++;
    document.getElementById("score").innerText = score;

    if (score === totalBlue) {
      nextPattern();
    }

  } else if (tile.classList.contains("red")) {
    tile.classList.add("blink");
    lives--;
    document.getElementById("lives").innerText = lives;

    if (lives <= 0) endGame(false);
  }
}

function startTimer() {
  timer = setInterval(() => {
    time--;
    document.getElementById("time").innerText = time;

    if (time <= 0) {
      endGame(false);
    }
  }, 1000);
}

function nextPattern() {
  if (pattern === 1) {
    pattern = 2;
    alert("🎯 Pattern 1 Complete! Starting Pattern 2");
    startGame();
  } else {
    endGame(true);
  }
}

function endGame(win) {
  clearInterval(timer);
  document.getElementById("result").innerText = win ? "🏆 You Win!" : "💀 You Lose!";
}