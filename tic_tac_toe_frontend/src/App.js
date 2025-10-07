import React from 'react';
import './App.css';
import Game from './components/Game';

/**
 * App is the root component that applies the Ocean Professional theme and renders the Game.
 */
// PUBLIC_INTERFACE
function App() {
  return (
    <div className="ocean-app">
      <div className="ocean-gradient" />
      <main className="container" role="main" aria-label="Tic Tac Toe Game">
        <header className="app-header">
          <h1 className="title">Tic Tac Toe</h1>
          <p className="subtitle">Play X vs O — simple, modern, and responsive</p>
        </header>
        <Game />
        <footer className="app-footer" aria-label="Footer">
          <p className="footer-text">
            Built with React • Ocean Professional Theme
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
