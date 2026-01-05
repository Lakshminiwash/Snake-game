let start = document.querySelector(".start");
let startbtn = document.querySelector(".start button");
let restart = document.querySelector(".restart");
let restartbtn = document.querySelector(".restart button");
let scoreElement = document.querySelector(".score h1 span");
let highScoreElement = document.querySelector(".h-score h1 span");
let timerElement = document.querySelector(".time h1 span");

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let time = `00-00`;
let timerIntervalId = null

let size = 40;
var grid = document.querySelector(".grid");
var main = document.querySelector(".main");
var col = Math.floor(grid.clientWidth / size);
var row = Math.floor(grid.clientHeight / size);

const blocks = [];
let food = {
  x: Math.floor(Math.random() * row),
  y: Math.floor(Math.random() * col),
};
let snake = [
  {
    x: 3,
    y: 4,
  },
  {
    x: 4,
    y: 4,
  }
];
let direction = "down";

let intervalId = null;

//gpt
//mobile touch code
window.addEventListener("touchstart", (e) => {
  const touchX = e.touches[0].clientX;
  const touchY = e.touches[0].clientY;

  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const centerX = screenWidth / 2;
  const centerY = screenHeight / 2;

  // LEFT / RIGHT
  if (Math.abs(touchX - centerX) > Math.abs(touchY - centerY)) {
    if (touchX > centerX && direction !== "left") {
      direction = "right";
    } else if (touchX < centerX && direction !== "right") {
      direction = "left";
    }
  }
  // UP / DOWN
  else {
    if (touchY > centerY && direction !== "up") {
      direction = "down";
    } else if (touchY < centerY && direction !== "down") {
      direction = "up";
    }
  }
});



for (let rows = 0; rows < row; rows++) {
  for (let cols = 0; cols < col; cols++) {
    const block = document.createElement("div");
    block.classList.add("block");
    grid.appendChild(block);
    // block.innerText = `${rows}-${cols}`;

    blocks[`${rows}-${cols}`] = block;
  }
}

function render() {
  //bol collision
  let head = null;
  blocks[`${food.x}-${food.y}`].classList.add("foodColor");
  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }
  if (head.x < 0 || head.x >= row || head.y < 0 || head.y >= col) {
    // alert("game over");
    clearInterval(intervalId);
    start.style.display = "none";
    restart.style.display = "flex";
    return;
  }

  //food consume
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreElement.innerText = score;
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore.toString());
    }
    blocks[`${food.x}-${food.y}`].classList.remove("foodColor");
    food = {
      x: Math.floor(Math.random() * row),
      y: Math.floor(Math.random() * col),
    };
    blocks[`${food.x}-${food.y}`].classList.add("foodColor");
    snake.unshift(head);
  }

  snake.forEach((data) => {
    blocks[`${data.x}-${data.y}`].classList.remove("color");
  });

  snake.unshift(head);
  snake.pop();
  snake.forEach((data) => {
    blocks[`${data.x}-${data.y}`].classList.add("color");
  });
}

startbtn.addEventListener("click", () => {
  start.style.display = "none";
  score = 0;
  scoreElement.innerHTML = score;
  highScoreElement.innerText = highScore;
  intervalId = setInterval(() => {
    render();
  }, 200);
  timerIntervalId = setInterval(() => {
    let [min,sec] = time.split("-").map(Number)
    if(sec==59){
      min += 1
      sec = 0
    }else {
      sec +=1 
    }

    time = `${min}-${sec}`
    timerElement.innerText = time
  }, 1000);
});

restartbtn.addEventListener("click", () => {
  restartGame();
});

function restartGame() {
  score = 0;
  time = `00-00`
  scoreElement.innerHTML = score;
  highScoreElement.innerText = highScore;

  direction = "down";
  restart.style.display = "none";
  blocks[`${food.x}-${food.y}`].classList.remove("foodColor");
  snake.forEach((data) => {
    blocks[`${data.x}-${data.y}`].classList.remove("color");
  });
  snake = [
    {
      x: 3,
      y: 4,
    },
    {
      x: 4,
      y: 4,
    }
  ];
  food = {
    x: Math.floor(Math.random() * row),
    y: Math.floor(Math.random() * col),
  };
  intervalId = setInterval(() => {
    render();
  }, 200);
}
addEventListener("keydown", (evt) => {
  if (evt.key === "ArrowUp" && direction !== "down") {
    direction = "up";
  } else if (evt.key === "ArrowDown" && direction !== "up") {
    direction = "down";
  } else if (evt.key === "ArrowLeft" && direction !== "right") {
    direction = "left";
  } else if (evt.key === "ArrowRight" && direction !== "left") {
    direction = "right";
  }
});
