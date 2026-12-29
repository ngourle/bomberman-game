// Bomberman Game - Main Entry Point
// Bootstrap the application and start the game loop

import { Game } from './game.js';

// Get canvas element (it will be created if not exists)
const root = document.getElementById('root');

// Initialize game instance
window.game = new Game();

// Expose for debugging
console.log('Bomberman Game initialized:', window.game);
