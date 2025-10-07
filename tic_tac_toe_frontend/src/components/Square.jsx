import React from 'react';

/**
 * Square is an individual board cell button that shows X/O and handles clicks.
 */
// PUBLIC_INTERFACE
export default function Square({ value, onClick, ariaLabel, isWinning = false, disabled = false }) {
  return (
    <button
      type="button"
      className={`square${isWinning ? ' square--winning' : ''}`}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {value}
    </button>
  );
}
