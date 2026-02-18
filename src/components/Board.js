import { useState, useEffect } from 'react';
import './board.css';

export default function Board() {
  const [squares, setSquares] = useState(initialGameBoard);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Handle keyboard input
  const handleKeyPress = (event) => {
    if (gameOver) return;

    event.preventDefault();
    let result;

    if (event.key === 'ArrowUp') {
      result = moveBoard(squares, 'up');
    } 
    else if (event.key === 'ArrowDown') {
      result = moveBoard(squares, 'down');
    } 
    else if (event.key === 'ArrowLeft') {
      result = moveBoard(squares, 'left');
    } 
    else if (event.key === 'ArrowRight') {
      result = moveBoard(squares, 'right');
    }
    else {
      return;
    }

    const newBoard = addRandomSquare(result.board);
    setSquares(newBoard);
    setScore(currentScore => currentScore + result.score);
  };
  
  useEffect(() => {
    if (!isMovePossible(squares)) {
      let bestScore = localStorage.getItem('bestScore');

      // no records yet
      if (!bestScore) {
        localStorage.setItem('bestScore', score);
      }

      // new highscore
      else if (score > bestScore) {
        localStorage.setItem('bestScore', score);
      }

      setGameOver(true); 
    }

    // Add event listener when component mounts
    window.addEventListener('keydown', handleKeyPress);

    // Cleanup: remove event listener when component unmounts
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [squares]);

  return (
    <div className='container'>
      {gameOver && (
        <div className='endTag'>Game over!</div>
      )}
      <Score score={score} />
      <div className="board">
        <div className="board-row">
          <Square value={squares[0][0]} />
          <Square value={squares[0][1]} />
          <Square value={squares[0][2]} />
          <Square value={squares[0][3]} />
        </div>
        <div className="board-row">
          <Square value={squares[1][0]} />
          <Square value={squares[1][1]} />
          <Square value={squares[1][2]} />
          <Square value={squares[1][3]} />
        </div>
        <div className="board-row">
          <Square value={squares[2][0]} />
          <Square value={squares[2][1]} />
          <Square value={squares[2][2]} />
          <Square value={squares[2][3]} />
        </div>
        <div className="board-row">
          <Square value={squares[3][0]} />
          <Square value={squares[3][1]} />
          <Square value={squares[3][2]} />
          <Square value={squares[3][3]} />
        </div>
      </div>
      <button className='newGameButton' onClick={() => { 
          setSquares(initialGameBoard);
          setScore(0);
          setGameOver(false);
        }}>
        NEW GAME
      </button>
    </div>
  )
}

function isMovePossible(board) {
  // go only through the neccessary part of the board
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 4; column++) {

      // check for empty tiles, or matching neighbours
      if (!board[row][column] ||
          (row < 3 && board[row][column] === board[row + 1][column]) ||
          (column < 3 && board[row][column] === board[row][column + 1]) ) {
        return true;
      }
    }
  }

  return false;
}

function Score({ score }) {
  let bestScore = localStorage.getItem('bestScore')
  
  if (!bestScore) {
    console.log('its null')
    bestScore = 0;    
  }

  return (
    <div className='score-container'>
      <div className='current-score'>
        <div className='current-score-label'>
          SCORE
        </div>
        <div className='current-score-value'>
          {score}
        </div>
      </div>
      <div className='best-score'>
        <div className='best-score-label'>
          BEST
        </div>
        <div className='best-score-value'>
          {bestScore}
        </div>
      </div>
    </div>
  )
}

function Square({ value }) {
  return <div id={`square-${value}`} className='square'>{value}</div>;
}


function initialGameBoard() {
  // null filled 4x4 board
  let gameBoard = Array(4).fill(null).map(() => Array(4).fill(null));

  // set first random position to 2
  let row = randomNum(3);
  let column = randomNum(3);
  gameBoard[row][column] = 2;

  // set a different random position to 2
  while (gameBoard[row][column] === 2) {
    row = randomNum(3);
    column = randomNum(3);
  }
  gameBoard[row][column] = 2;

  return gameBoard;
}

// random number from interval <0 - max>
function randomNum(max) {
  return Math.floor(Math.random() * (max + 1));
}

function addRandomSquare(board) {
  let nullPositions = [];

  // find & store null positions
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 4; column++) {

      if (!board[row][column]) {
        nullPositions.push([row, column]);
      }
    }
  }

  // early return if no tiles are empty
  if (nullPositions.length === 0) return board;

  // pick a random position
  const idx = nullPositions[randomNum(nullPositions.length - 1)];

  // 90% chance for 2, 10% chance for 4
  board[idx[0]][idx[1]] = Math.random() < 0.9 ? 2 : 4;

  return board;
}

function moveBoard(squares, direction) {
  let newBoard = squares.map(row => row.slice());
  let score = 0;
  
  if (direction === 'up') {

    for (let column = 0; column < 4; column++){
      let merge = false;

      for (let row = 1; row < 4; row++) {
        // number found
        if (newBoard[row][column]) {
          // store & null tile
          const num = newBoard[row][column];
          newBoard[row][column] = null;
          
          // find new position for tile
          let newRow = row;
          while (newRow > 0 && !newBoard[newRow - 1][column]) {
            newRow--;
          }

          // merge tiles
          if (!merge && newRow > 0 && num === newBoard[newRow - 1][column]) {
            newBoard[newRow - 1][column] = 2 * num;
            score += 2 * num;
            merge = true;
          }

          // place tile
          else {
            newBoard[newRow][column] = num;
            merge = false;
          }
        }
      }
    }
  }

  else if (direction === 'down') {

    for (let column = 0; column < 4; column++) {
      let merge = false;

      for (let row = 2; row >= 0; row--) {
        // found a number
        if (newBoard[row][column]) {
          // store & null position
          const num = newBoard[row][column];
          newBoard[row][column] = null;

          // find new position for tile
          let newRow = row;
          while (newRow < 3 && !newBoard[newRow + 1][column]) {
            newRow++;
          }

          // merge tiles
          if (!merge && newRow < 3 && num === newBoard[newRow + 1][column]) {
            newBoard[newRow + 1][column] = 2 * num;
            score += 2 * num;
            merge = true;
          }

          // place tile
          else {
            newBoard[newRow][column] = num;
            merge = false;
          }
        }
      }
    }
  }

  else if (direction === 'right') {

    for (let row = 0; row < 4; row++) {
      let merge = false;

      for (let column = 2; column >= 0; column--) {
        // found a number
        if (newBoard[row][column]) {
          // store & null tile
          const num = newBoard[row][column];
          newBoard[row][column] = null;

          // find new position
          let newColumn = column;
          while (newColumn < 3 && !newBoard[row][newColumn + 1]) {
            newColumn++;
          }

          // merge & place
          if (!merge && newColumn < 3 && num === newBoard[row][newColumn + 1]) {
            newBoard[row][newColumn + 1] = 2 * num;
            score += 2 * num;
            merge = true;
          }

          // place
          else {
            newBoard[row][newColumn] = num;
            merge = false;
          }
        }
      }
    }
  }

  else if (direction === 'left') {

    for (let row = 0; row < 4; row++) {
      let merge = false;

      for (let column = 1; column < 4; column++) {
        
        // found a number
        if (newBoard[row][column]) {
          // store it & null the tile
          const num = newBoard[row][column];
          newBoard[row][column] = null;

          // find new position
          let newColumn = column;
          while (newColumn > 0 && !newBoard[row][newColumn - 1]) {
            newColumn--;
          }

          // merge & place
          if (!merge && newColumn > 0 && num === newBoard[row][newColumn - 1]) {
            newBoard[row][newColumn - 1] = 2 * num;
            score += 2 * num;
            merge = true;
          }

          // place
          else {
            newBoard[row][newColumn] = num;
            merge = false;
          }
        }
      }
    }
  }

  return { board: newBoard, score: score };
}

export { moveBoard, isMovePossible };