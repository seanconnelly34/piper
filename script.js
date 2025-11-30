//setting up the page when the window is loaded
window.onload = function () {
  //need to make a snake array so it can grow
  let arraySnake = [];
  //x and y coordinate for the snakes body position
  let snakeX = 9; // Start in the middle of the board
  let snakeY = 9; // Start in the middle of the board
  let score = 0;

  //x and y coordinates for the food which will always start at the same place and then change at random
  let foodPosX;
  let foodPosY;

  //so later on when the snake intersects the boarder or itself gameOver will be set to true
  let gameOver = false;
  let gameStarted = false;

  // Direction of movement
  let velocityX = 0;
  let velocityY = 0;

  //dimensions of gameboard
  let width = 18;
  let height = 18; // Changed from length to height for consistency
  let gameBoard = width * height;

  // Get the gameboard element
  const gameBoardElement = document.querySelector(".gameboard");
  const scoreElement = document.querySelector(".score");

  // Game loop interval
  let gameInterval;

  // Initialize the game board with empty cells
  function initializeBoard() {
    gameBoardElement.innerHTML = "";
    for (let i = 0; i < height; i++) {
      for (let j = 0; j < width; j++) {
        const cell = document.createElement("div");
        cell.style.width = 400 / width + "px";
        cell.style.height = 400 / height + "px";
        cell.style.backgroundColor = "green";
        cell.style.border = "1px solid darkgreen";
        cell.style.boxSizing = "border-box";
        gameBoardElement.appendChild(cell);
      }
    }
  }

  // Initialize the snake
  function initializeSnake() {
    arraySnake = [];
    // Start with a single segment in the middle
    arraySnake.push({ x: snakeX, y: snakeY });
    score = 0;
    updateScore();
  }

  // Update the score display
  function updateScore() {
    scoreElement.textContent = "Score: " + score;
  }

  //in order to randomly place the food I need to use Math.floor and Math.random
  //I need to use both because together they will give me a random integer but one that is between a specific range
  //make sure to randomize for both x and y coordinates
  function randomizeFood() {
    foodPosX = Math.floor(Math.random() * width);
    foodPosY = Math.floor(Math.random() * height);

    // Make sure food doesn't spawn on snake
    for (let i = 0; i < arraySnake.length; i++) {
      if (arraySnake[i].x === foodPosX && arraySnake[i].y === foodPosY) {
        // If food spawns on snake, try again
        randomizeFood();
        return;
      }
    }

    // Render the food
    renderFood();
  }

  // Render the food on the board
  function renderFood() {
    const cells = gameBoardElement.children;
    const foodIndex = foodPosY * width + foodPosX;

    // Make sure the index is valid
    if (foodIndex >= 0 && foodIndex < cells.length) {
      cells[foodIndex].style.backgroundColor = "red";
    }
  }

  // Render the snake on the board
  function renderSnake() {
    // First reset all cells to green
    const cells = gameBoardElement.children;
    for (let i = 0; i < cells.length; i++) {
      cells[i].style.backgroundColor = "green";
    }

    // Render food
    renderFood();

    // Then render snake
    for (let i = 0; i < arraySnake.length; i++) {
      const segment = arraySnake[i];
      const index = segment.y * width + segment.x;

      // Make sure the index is valid
      if (index >= 0 && index < cells.length) {
        // Head is a different color
        if (i === 0) {
          cells[index].style.backgroundColor = "darkblue";
        } else {
          cells[index].style.backgroundColor = "blue";
        }
      }
    }
  }

  // Game loop function
  function gameLoop() {
    if (gameOver || !gameStarted) return;

    // Move the snake
    moveSnake();

    // Check for collisions
    checkCollisions();

    // Render the updated state
    renderSnake();
  }

  // Move the snake based on current velocity
  function moveSnake() {
    // Calculate new head position
    const newHead = {
      x: arraySnake[0].x + velocityX,
      y: arraySnake[0].y + velocityY,
    };

    // Add new head to beginning of array
    arraySnake.unshift(newHead);

    // Check if snake ate food
    if (newHead.x === foodPosX && newHead.y === foodPosY) {
      // Increase score
      score += 10;
      updateScore();

      // Generate new food
      randomizeFood();
    } else {
      // Remove tail if no food was eaten
      arraySnake.pop();
    }
  }

  // Check for collisions with walls or self
  function checkCollisions() {
    const head = arraySnake[0];

    // Check wall collisions
    if (head.x < 0 || head.x >= width || head.y < 0 || head.y >= height) {
      gameOver = true;
      alert("Game Over! Your score: " + score);
      return;
    }

    // Check self collisions (start from 1 to skip the head)
    for (let i = 1; i < arraySnake.length; i++) {
      if (head.x === arraySnake[i].x && head.y === arraySnake[i].y) {
        gameOver = true;
        alert("Game Over! Your score: " + score);
        return;
      }
    }
  }

  // Handle keyboard input for snake movement
  function handleKeyDown(event) {
    // Only respond to arrow keys
    switch (event.key) {
      case "ArrowUp":
        // Prevent moving down if already moving up
        if (velocityY !== 1) {
          velocityX = 0;
          velocityY = -1;
        }
        break;
      case "ArrowDown":
        // Prevent moving up if already moving down
        if (velocityY !== -1) {
          velocityX = 0;
          velocityY = 1;
        }
        break;
      case "ArrowLeft":
        // Prevent moving right if already moving left
        if (velocityX !== 1) {
          velocityX = -1;
          velocityY = 0;
        }
        break;
      case "ArrowRight":
        // Prevent moving left if already moving right
        if (velocityX !== -1) {
          velocityX = 1;
          velocityY = 0;
        }
        break;
    }
  }

  // Initialize the game
  function init() {
    initializeBoard();
    initializeSnake();
    randomizeFood();
    renderSnake();

    // Set up keyboard event listener
    document.addEventListener("keydown", handleKeyDown);
  }

  // Start the game
  function startFunction() {
    if (!gameStarted) {
      gameStarted = true;
      gameOver = false;

      // Reset snake position and direction
      snakeX = 9;
      snakeY = 9;
      velocityX = 1; // Start moving right
      velocityY = 0;

      initializeSnake();
      randomizeFood();

      // Start game loop
      gameInterval = setInterval(gameLoop, 150); // Update every 150ms
    }
  }

  // Restart the game
  function restartFunction() {
    // Clear the game interval
    clearInterval(gameInterval);

    // Reset game state
    gameStarted = false;
    gameOver = false;

    // Reset snake position and direction
    snakeX = 9;
    snakeY = 9;
    velocityX = 0;
    velocityY = 0;

    // Reinitialize
    initializeSnake();
    randomizeFood();
    renderSnake();
  }

  // End the game
  function endFunction() {
    // Clear the game interval
    clearInterval(gameInterval);

    // Reset game state
    gameStarted = false;
    gameOver = true;

    // Clear the board
    initializeBoard();
  }

  // Initialize the game when the page loads
  init();

  // Event listeners for buttons
  document
    .getElementById("start_button")
    .addEventListener("click", startFunction);
  document
    .getElementById("restart_button")
    .addEventListener("click", restartFunction);
  document.getElementById("end_button").addEventListener("click", endFunction);
};
