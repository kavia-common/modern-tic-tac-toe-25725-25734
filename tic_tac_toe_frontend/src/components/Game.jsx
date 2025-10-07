import React, { useMemo, useState } from 'react';
import Board from './Board';
import GameStatus from './GameStatus';

/**
 * Calculates the winner of the given squares array.
 * Returns { winner: 'X'|'O'|null, line: number[]|null }.
 */
function calculateWinner(squares) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
  ];
  for (const [a,b,c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a,b,c] };
    }
  }
  return { winner: null, line: null };
}

/**
 * Determines if the board is in a draw state (filled with no winner).
 */
function isDraw(squares) {
  return squares.every(Boolean) && !calculateWinner(squares).winner;
}

/**
 * Game component manages state, history, and game logic for Tic Tac Toe.
 */
// PUBLIC_INTERFACE
export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [step, setStep] = useState(0);
  const current = history[step];
  const xIsNext = step % 2 === 0;

  const { winner, line } = useMemo(() => calculateWinner(current), [current]);
  const draw = useMemo(() => isDraw(current), [current]);
  const gameOver = Boolean(winner || draw);

  function handlePlay(index) {
    if (current[index] || gameOver) return;
    const nextSquares = current.slice();
    nextSquares[index] = xIsNext ? 'X' : 'O';
    const nextHistory = history.slice(0, step + 1).concat([nextSquares]);
    setHistory(nextHistory);
    setStep(nextHistory.length - 1);
  }

  // PUBLIC_INTERFACE
  function reset() {
    setHistory([Array(9).fill(null)]);
    setStep(0);
  }

  // PUBLIC_INTERFACE
  function jumpTo(move) {
    setStep(move);
  }

  const moves = history.map((squares, move) => {
    const label = move ? `Move #${move}` : 'Game start';
    return (
      <li key={move} className="move-item">
        <span className="badge"><span className="badge-dot" /> {label}</span>
        <button
          className="btn btn-ghost move-btn"
          onClick={() => jumpTo(move)}
          aria-label={`Jump to ${label}`}
          disabled={move === step}
        >
          {move === step ? 'Current' : 'Go'}
        </button>
      </li>
    );
  });

  return (
    <section className="game-card" aria-live="polite">
      <Board
        squares={current}
        onPlay={handlePlay}
        winningLine={line}
        disabled={gameOver}
      />
      <div className="panel">
        <GameStatus
          xIsNext={xIsNext}
          winner={winner}
          draw={draw}
        />
        <div className="actions">
          <button className="btn" onClick={reset} aria-label="Start a new game">
            New Game
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => jumpTo(0)}
            aria-label="Reset to game start"
            disabled={step === 0}
          >
            Reset Moves
          </button>
        </div>

        <div className="status-card" aria-label="Move history">
          <h3 className="status-title">History</h3>
          <ul className="move-list">{moves}</ul>
        </div>
      </div>
    </section>
  );
}
