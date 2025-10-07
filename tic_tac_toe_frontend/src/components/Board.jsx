import React from 'react';
import Square from './Square';

/**
 * Board renders a 3x3 grid of Squares.
 */
// PUBLIC_INTERFACE
export default function Board({ squares, onPlay, winningLine = null, disabled = false }) {
  function renderSquare(i) {
    const isWinning = winningLine?.includes(i);
    const value = squares[i];
    const row = Math.floor(i / 3) + 1;
    const col = (i % 3) + 1;
    return (
      <Square
        key={i}
        value={value}
        onClick={() => onPlay(i)}
        ariaLabel={`Row ${row}, Column ${col}${value ? `, ${value}` : ''}`}
        isWinning={isWinning}
        disabled={disabled || Boolean(value)}
      />
    );
  }

  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe Board">
      {Array.from({ length: 9 }, (_, i) => renderSquare(i))}
    </div>
  );
}
