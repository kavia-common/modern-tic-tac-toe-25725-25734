# Tic Tac Toe Frontend (Ocean Professional)

A modern, responsive Tic Tac Toe game built with React, styled using the Ocean Professional theme.

## Features
- 3x3 board with clickable squares
- Alternate turns (X then O) with current player indicator
- Win detection with highlighted winning line
- Draw detection
- New Game and Reset to start buttons
- Optional history with jump to move
- Responsive layout, rounded corners, subtle shadows
- Accessible: aria-labels on squares and status region

## Run
- npm install
- npm start
App runs at http://localhost:3000

No environment variables are required.

## Structure
- src/components/Game.jsx — state, history, win/draw logic
- src/components/Board.jsx — renders 9 squares
- src/components/Square.jsx — square button
- src/components/GameStatus.jsx — status panel
- src/styles.css — Ocean Professional theme
- src/App.js — app shell and layout

## Theme
Ocean Professional
- primary: #2563EB
- secondary/success: #F59E0B
- error: #EF4444
- background: #f9fafb
- surface: #ffffff
- text: #111827
