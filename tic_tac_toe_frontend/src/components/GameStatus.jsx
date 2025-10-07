import React from 'react';

/**
 * GameStatus displays the current game state: next player, winner, or draw.
 */
// PUBLIC_INTERFACE
export default function GameStatus({ xIsNext, winner, draw }) {
  let text = '';
  if (winner) {
    text = `Winner: ${winner}`;
  } else if (draw) {
    text = 'Draw game';
  } else {
    text = `Next player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="status-card" role="status" aria-live="polite">
      <h3 className="status-title">Status</h3>
      <p className="status-text">{text}</p>
    </div>
  );
}
