/**
 * Bomberman Game - Core Game Logic
 * Handles the game loop, entities, and rendering
 */

import { Enemy } from './ai/enemy.js';
import { PowerUp } from './ai/powerup.js';

// Game constants
const TILE_SIZE = 32; // Size of each grid tile in pixels
const GRID_W = 15;   // Grid width (adjustable)
const GRID_H = 13;   // Grid height (adjustable)
const CANVAS_W = GRID_W * TILE_SIZE + 64; // Canvas with padding
const CANVAS_H = GRID_H * TILE_SIZE + 64;

// Tile types (used in level data and collision detection)
const TILES = {
  EMPTY: 0,    // Walkable floor
  WALL: 1,     // Destructible wall
  HARD_WALL: 2,// Indestructible border
  ITEM: 3,     // Collectible item
};

// Tile rendering characters (simple ASCII-style)
const TILE_CHARS = {
  [TILES.EMPTY]: '.',
  [TILES.WALL]: 'o',
  [TILES.HARD_WALL]: '#',
  [TILES.ITEM]: '*',
};

/**
 * Game State Class
 */
export class Game {
  constructor(canvasId) {
    // DOM reference to the canvas element
    this.canvas = document.getElementById('root').getElementsByTagName('canvas')[0];
    if (!this.canvas) {
      this.canvas = document.createElement('canvas');
      document.getElementById('root').appendChild(this.canvas);
    }
    
    // Canvas dimensions match calculated sizes
    this.canvas.width = CANVAS_W;
    this.canvas.height = CANVAS_H;
    
    // Rendering context
    this.ctx = this.canvas.getContext('2d');
    
    // Grid dimensions based on tile size
    this.gridW = Math.floor(this.canvas.width / TILE_SIZE);
    this.gridH = Math.floor(this.canvas.height / TILE_SIZE);
    
    // Level data (0 = empty, 1 = wall, 2 = hard wall)
    this.levelData = [];
    
    // Game objects
    this.player = null;
    this.enemies = [];
    this.bombs = [];
    this.particles = [];
    this.score = 0;
    this.gameOver = false;
    
    // Input handling
    this.keys = {};
    window.addEventListener('keydown', e => {
      this.keys[e.key.toLowerCase()] = true;
      
      // Bomb placement with spacebar
      if (e.code === 'Space' && !this.bombs.length) {
        this.player.placeBomb();
      }
      
      // Restart with R when game over
      if (e.key.toLowerCase() === 'r' && this.gameOver) {
        this.restartGame();
      }
    });
    
    window.addEventListener('keyup', e => {
      this.keys[e.key.toLowerCase()] = false;
    });
    
    // Game loop references
    this.animationId = null;
    
    // Initialize first level
    this.loadLevel(1);
  }
  
  /**
   * Create initial level layout
   */
  loadLevel(levelNum) {
    console.log(`Loading level ${levelNum}...`);
    const gridW = GRID_W;
    const gridH = GRID_H;
    
    // Initialize empty grid
    this.levelData = Array(gridH).fill().map(() => Array(gridW).fill(TILES.EMPTY));
    
    // Add border walls (indestructible)
    for (let y = 0; y < gridH; y++) {
      this.levelData[y][0] = TILES.HARD_WALL;
      this.levelData[y][gridW - 1] = TILES.HARD_WALL;
    }
    for (let x = 0; x < gridW; x++) {
      this.levelData[0][x] = TILES.HARD_WALL;
      this.levelData[gridH - 1][x] = TILES.HARD_WALL;
    }
    
    // Add destructible walls in pattern
    for (let y = 1; y < gridH - 1; y++) {
      // Keep some empty spaces for player movement
      if ((y + x) % 3 !== 0 || y <= 2 || y >= gridH - 3) {
        this.levelData[y][x] = TILES.WALL;
      }
    }
    
    // Add starting items (health, bomb power-up at bottom center)
    const startX = Math.floor(gridW / 2);
    this.levelData[gridH - 3][startX] = TILES.ITEM; // Health
    this.levelData[gridH - 4][startX] = TILES.ITEM; // Another health
  }
  
  /**
   * Create player entity
   */
  createPlayer(x, y) {
    return {
      x: x * TILE_SIZE + TILE_SIZE / 2,
      y: y * TILE_SIZE + TILE_SIZE / 2,
      width: 20,
      height: 20,
      speed: 3,
      color: '#3498db',
      bombCount: 1,
      health: 1,
      invincibleUntil: 0,
    };
  }
  
  /**
   * Place bomb at player position
   */
  placeBomb() {
    // Get grid coordinates of player
    const gridX = Math.floor((this.player.x - this.player.width / 2) / TILE_SIZE);
    const gridY = Math.floor((this.player.y - this.player.height / 2) / TILE_SIZE);
    
    // Only place if on empty floor and not already have bomb
    if (this.levelData[gridY][gridX] === TILES.EMPTY && !this.bombs.length) {
      const now = Date.now();
      const bomb = {
        x: gridX * TILE_SIZE + TILE_SIZE / 2,
        y: gridY * TILE_SIZE + TILE_SIZE / 2,
        timer: 3000, // 3 seconds
        radius: 2,
        placedAt: now,
      };
      this.bombs.push(bomb);
    }
  }
  
  /**
   * Create enemy entity
   */
  createEnemy(x, y) {
    return {
      x: x * TILE_SIZE + TILE_SIZE / 2,
      y: y * TILE_SIZE + TILE_SIZE / 2,
      width: 20,
      height: 20,
      speed: 1.5,
      color: '#e74c3c',
      health: 2,
      lastDirection: null,
    };
  }
  
  /**
   * Main game loop - runs every frame
   */
  update() {
    if (this.gameOver) return;
    
    const now = Date.now();
    
    // Update each bomb timer
    this.bombs = this.bombs.filter(bomb => {
      const remaining = bomb.timer - (now - bomb.placedAt);
      
      // Remove expired bombs after explosion handling
      if (remaining <= 0) return false;
      
      bomb.timer = remaining;
      return true;
    });
    
    // Update player position based on input (CORRECTED)
    if (this.keys['arrowleft'] || this.keys['a']) {
      this.player.x -= this.player.speed;
    } else if (!this.keys['arrowright'] && !this.keys['d']) {
      this.player.x += this.player.speed;
    }
    
    if (this.keys['arrowright'] || this.keys['d']) {
      this.player.x += this.player.speed;
    } else if (this.keys['arrowleft'] || this.keys['a']) {
      this.player.x -= this.player.speed;
    }
    
    // Vertical movement (CORRECTED)
    if (this.keys['arrowup'] || this.keys['w']) {
      this.player.y -= this.player.speed;
    } else if (!this.keys['arrowdown'] && !this.keys['s']) {
      this.player.y += this.player.speed;
    }
    
    if (this.keys['arrowdown'] || this.keys['s']) {
      this.player.y += this.player.speed;
    } else if (this.keys['arrowup'] || this.keys['w']) {
      this.player.y -= this.player.speed;
    }
    
    // Collision detection - stop at walls and bombs
    this.checkPlayerCollisions();
  }
  
  /**
   * Check collisions for player against environment
   */
  checkPlayerCollisions() {
    const gridX = Math.floor(this.player.x / TILE_SIZE);
    const gridY = Math.floor(this.player.y / TILE_SIZE);
    
    // Get surrounding tiles (including diagonals)
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = gridX + dx;
        const ny = gridY + dy;
        
        // Check bounds and wall collision
        if (nx >= 0 && nx < GRID_W && ny >= 0 && ny < GRID_H) {
          const tile = this.levelData[ny][nx];
          
          // Hard walls stop movement
          if (tile === TILES.HARD_WALL || tile === TILES.WALL) {
            // Block movement in direction toward wall
            if (dx > 0 && this.player.x < nx * TILE_SIZE) {
              this.player.x = nx * TILE_SIZE;
            } else if (dx < 0 && this.player.x > (nx + 1) * TILE_SIZE) {
              this.player.x = (nx + 1) * TILE_SIZE;
            }
            if (dy > 0 && this.player.y < ny * TILE_SIZE) {
              this.player.y = ny * TILE_SIZE;
            } else if (dy < 0 && this.player.y > (ny + 1) * TILE_SIZE) {
              this.player.y = (ny + 1) * TILE_SIZE;
            }
          }
        }
      }
    }
  }
  
  /**
   * Render everything to canvas
   */
  draw() {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw grid background (floor tiles)
    for (let y = 1; y < GRID_H - 1; y++) {
      for (let x = 1; x < GRID_W - 1; x++) {
        const tile = this.levelData[y][x];
        
        if (tile === TILES.EMPTY) {
          // Light blue floor
          this.ctx.fillStyle = '#87CEEB';
          this.ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
          
          // Add grid lines for visibility
          this.ctx.strokeStyle = 'rgba(135, 206, 235, 0.3)';
          this.ctx.strokeRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        } else if (tile === TILES.WALL) {
          // Destructible wall pattern
          this.ctx.fillStyle = '#CD853F';
          this.ctx.fillRect(x * TILE_SIZE + 2, y * TILE_SIZE + 2, TILE_SIZE - 4, TILE_SIZE - 4);
          
          // Crosshatch detail
          this.ctx.strokeStyle = '#8B4513';
          this.ctx.lineWidth = 1;
          this.ctx.beginPath();
          this.ctx.moveTo(x * TILE_SIZE, y * TILE_SIZE);
          this.ctx.lineTo((x + 1) * TILE_SIZE, (y + 1) * TILE_SIZE);
          this.ctx.moveTo((x + 1) * TILE_SIZE, y * TILE_SIZE);
          this.ctx.lineTo(x * TILE_SIZE, (y + 1) * TILE_SIZE);
          this.ctx.stroke();
        } else if (tile === TILES.HARD_WALL) {
          // Indestructible border wall
          this.ctx.fillStyle = '#2C3E50';
          this.ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
          
          // Metallic texture
          this.ctx.strokeStyle = '#7F8C8D';
          this.ctx.strokeRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
      }
    }
    
    // Draw bombs
    this.bombs.forEach(bomb => {
      const now = Date.now();
      const progress = (now - bomb.placedAt) / bomb.timer;
      
      // Calculate explosion radius based on progress (simple implementation)
      this.ctx.fillStyle = '#e67e22';
      this.ctx.beginPath();
      this.ctx.arc(
        bomb.x, bomb.y,
        TILE_SIZE / 2 - 4 + (progress * TILE_SIZE),
        0, Math.PI * 2
      );
      this.ctx.fill();
      
      // Bomb timer indicator
      this.ctx.fillStyle = 'white';
      this.ctx.font = '12px monospace';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(
        Math.ceil((bomb.timer - (now - bomb.placedAt)) / 100),
        bomb.x, bomb.y + 4
      );
    });
    
    // Draw player
    if (!this.gameOver) {
      this.ctx.fillStyle = this.player.color;
      this.ctx.beginPath();
      this.ctx.arc(this.player.x, this.player.y, 10, 0, Math.PI * 2);
      this.ctx.fill();
      
      // Player outline
      this.ctx.strokeStyle = '#2980b9';
      this.ctx.lineWidth = 2;
      this.ctx.stroke();
    }
    
    // Score display (top left)
    this.ctx.fillStyle = 'white';
    this.ctx.font = 'bold 16px monospace';
    this.ctx.fillText(`Score: ${this.score}`, 15, 20);
    
    // Game over screen
    if (this.gameOver) {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      
      this.ctx.fillStyle = '#e74c3c';
      this.ctx.font = 'bold 32px monospace';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('GAME OVER', this.canvas.width / 2, this.canvas.height / 2 - 20);
      
      this.ctx.fillStyle = 'white';
      this.ctx.font = '20px monospace';
      this.ctx.fillText(`Final Score: ${this.score}`, this.canvas.width / 2, this.canvas.height / 2 + 20);
      this.ctx.fillText('Press R to restart', this.canvas.width / 2, this.canvas.height / 2 + 50);
    }
  }
  
  /**
   * Restart the game
   */
  restartGame() {
    this.player = this.createPlayer(GRID_W - 3, GRID_H - 3);
    this.bombs = [];
    this.enemies = [];
    this.particles = [];
    this.gameOver = false;
    this.score = 0;
    
    // Reset level (clear old bombs)
    for (let y = 1; y < GRID_H - 1; y++) {
      for (let x = 1; x < GRID_W - 1; x++) {
        this.levelData[y][x] = TILES.EMPTY;
      }
    }
    
    // Reload level layout
    this.loadLevel(1);
  }
}

// Export Game class for use in main.js
export default Game;
