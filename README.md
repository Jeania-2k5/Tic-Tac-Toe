# Midnight Minimalist Tic-Tac-Toe

A sleek, high-performance Tic-Tac-Toe game built with vanilla HTML, CSS, and JavaScript. Features a minimalist dark theme with smooth animations and intelligent AI opponents.

## 🎮 Features

### Visual Design
- **Pure Black Theme**: Clean, distraction-free interface with `#000000` background
- **Minimalist UI**: Stark white lines and elements on a dark canvas
- **Smooth Animations**: All interactions use premium cubic-bezier easing for a polished feel
- **SVG-Based Graphics**: Crisp, scalable pieces that draw themselves on the board

### Game Modes
- **Player vs Player**: Classic two-player gameplay
- **Easy Bot**: Opponent makes random moves
- **Medium Bot**: Strategic opponent that prioritizes winning and blocking
- **Hard Bot**: Unbeatable AI using the Minimax algorithm

### Animation & Polish
- **Grid Animation**: Lines draw themselves from the center on page load
- **Piece Drawing**: X and O pieces animate with smooth stroke-dashoffset effects
- **Hover Preview**: Faint piece preview (10% opacity) appears when hovering over empty cells
- **Win Animation**: 
  - Strike-through line across the winning trio with glow effect
  - Losing pieces fade to 30% opacity
  - Smooth win overlay with result display
- **Invalid Move Feedback**: Subtle screen shake when clicking an occupied cell
- **Bot Thinking Delay**: 600ms delay before bot moves to maintain game flow

### Technical Highlights
- **Minimax Algorithm**: Hard bot is mathematically unbeatable
- **Modular Code**: Clean separation of concerns with dedicated functions
- **Board Locking**: Prevents interaction during animations and bot thinking
- **Premium Easing**: All transitions use `cubic-bezier(0.4, 0, 0.2, 1)` for weighted feel

## 🚀 Quick Start

1. Open `index.html` in your web browser
2. Select your desired game mode from the menu
3. Click cells to place your piece (X always goes first)
4. Win by getting three in a row horizontally, vertically, or diagonally
5. Use the "Reset" button to start a new game

## 📁 Files

- **index.html**: Main game structure and styling
- **app.js**: Game logic, AI algorithms, and animations
- **README.md**: This file

## 🎯 Game Rules

- Players alternate placing X and O on a 3×3 grid
- First player to get three in a row (any direction) wins
- If all cells are filled with no winner, the game is a draw
- In bot modes, you are X and the bot is O

## 🤖 Bot Difficulty Levels

### Easy Bot
Chooses completely randomly from available cells.

### Medium Bot
1. If it can win this turn, it wins
2. If the player can win next turn, it blocks
3. Otherwise, moves randomly

### Hard Bot
Uses the **Minimax algorithm** to evaluate all possible game states and choose the optimal move. This bot is mathematically unbeatable—at best, you can achieve a draw.

## 🎨 Color Scheme

| Element | Color | Hex |
|---------|-------|-----|
| Background | Pure Black | `#000000` |
| Grid & Text | Pure White | `#ffffff` |
| Hover State | White (2% opacity) | `rgba(255, 255, 255, 0.02)` |
| Preview Piece | White (10% opacity) | `rgba(255, 255, 255, 0.1)` |
| Losing Pieces | White (30% opacity) | `rgba(255, 255, 255, 0.3)` |
| Win Line Glow | White with shadow | Drop-shadow effect |

## ⚡ Performance

- **No external dependencies** (except Tailwind CDN for utilities)
- **Instant response**: Vanilla JavaScript for zero-lag interaction
- **Optimized animations**: GPU-accelerated transforms and opacity changes
- **Minimal repaints**: CSS animations reduce layout recalculations

## 🎮 Controls

- **Click any cell** to place your piece
- **Hover** to preview your move
- **Reset button** (top-right) to start over
- **Back to Menu** button in game over overlay to select a new mode

## 🏗️ Code Structure

### Game State
```javascript
gameState = {
    board: Array(9),      // Board cells (null, 'X', or 'O')
    currentPlayer: 'X',   // Current turn
    gameMode: null,       // 'pvp', 'easy', 'medium', 'hard'
    gameActive: true,     // Game in progress flag
    isAnimating: false,   // Animation lock
    botDelay: 600         // Bot move delay (ms)
}
```

### Key Functions
- `makeMove(index, player)`: Place a piece on the board
- `checkGameEnd()`: Check for win/draw conditions
- `minimax(depth, isMaximizing)`: Hard bot AI algorithm
- `drawWinLine(combo)`: Animate winning line
- `triggerShake()`: Invalid move feedback

## 🌟 Browser Compatibility

Works on all modern browsers supporting:
- ES6 JavaScript
- CSS3 Animations & Transforms
- SVG
- CSS Grid

## 📝 License

Free to use and modify for personal and educational purposes.

---

**Built with ❤️ - Midnight Minimalist Aesthetic**
