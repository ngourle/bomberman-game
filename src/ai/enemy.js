/**
 * Enemy class with basic AI behavior
 */

// Import tile types from game module (they're defined there)
const TILES = {
  EMPTY: 0,
  WALL: 1,
  HARD_WALL: 2,
  ITEM: 3,
};

export class Entity {
  constructor(x, y, name, width, height) {
    this.x = x;
    this.y = y;
    this.name = name;
    this.width = width;
    this.height = height;
    this.speed = 2;
    this.color = '#3498db';
    this.health = 1;
  }
  
  update() {
    return true;
  }
}

export class Enemy extends Entity {
  constructor(x, y) {
    super(x, y, 'enemy', 20, 20);
    this.speed = 1.5;
    this.health = 2;
    this.color = '#e74c3c';
    this.lastDirection = null;
    this.moveTimer = 0;
    this.invincibleUntil = 0;
  }
  
  chooseDirection() {
    const directions = ['up', 'down', 'left', 'right'];
    const validDirections = this.getValidDirections();
    
    if (validDirections.length > 0) {
      // Prefer to avoid moving toward walls, random otherwise
      this.lastDirection = validDirections[Math.floor(Math.random() * validDirections.length)];
    }
  }
  
  getValidDirections() {
    const result = [];
    
    // Try up
    if (this.canMove('up')) { result.push('up'); }
    else if (this.canMove('down')) { result.push('down'); }
    else if (this.canMove('left')) { result.push('left'); }
    else if (this.canMove('right')) { result.push('right'); }
    
    return result;
  }
  
  canMove(direction) {
    const gridX = Math.floor((this.x + this.width/2) / TILE_SIZE);
    const gridY = Math.floor((this.y + this.height/2) / TILE_SIZE);
    
    let targetX = gridX;
    let targetY = gridY;
    
    if (direction === 'up') { targetY--; }
    else if (direction === 'down') { targetY++; }
    else if (direction === 'left') { targetX--; }
    else if (direction === 'right') { targetX++; }
    
    // Check bounds and wall type
    const GRID_W = 15;
    const GRID_H = 13;
    
    if (targetX >= 0 && targetX < GRID_W && 
        targetY >= 0 && targetY < GRID_H) {
      const tile = this.game ? this.game.levelData[targetY][targetX] : null;
      
      // If no game reference, check hard walls by coordinates (simpler approach)
      if (!tile) {
        return (this.y > 32 * (Math.floor(this.y/32))) || targetX < GRID_W - 1;
      }
      
      return tile !== TILES.HARD_WALL && tile !== TILES.WALL;
    }
    
    return false;
  }
  
  update(game, now) {
    if (this.health <= 0) return false; // Dead
    
    // Check invincibility period after getting hit
    if (now < this.invincibleUntil) return false;
    
    // Decide new direction periodically (every ~500ms)
    if (!this.lastDirection || this.moveTimer <= 0) {
      this.chooseDirection();
      this.moveTimer = 500 + Math.random() * 300;
    }
    
    this.moveTimer -= now; // Use current time
    
    // Move in chosen direction
    if (this.lastDirection === 'up') {
      this.y -= this.speed;
    } else if (this.lastDirection === 'down') {
      this.y += this.speed;
    } else if (this.lastDirection === 'left') {
      this.x -= this.speed;
    } else if (this.lastDirection === 'right') {
      this.x += this.speed;
    }
    
    // Check collision with hard walls
    const gridX = Math.floor((this.x + 10) / TILE_SIZE);
    const gridY = Math.floor((this.y + 10) / TILE_SIZE);
    
    if (gridX >= 0 && gridX < GRID_W && 
        gridY >= 0 && gridY < GRID_H) {
      const tile = game ? game.levelData[gridY][gridX] : null;
      
      // Stop at hard walls
      if ((tile === TILES.HARD_WALL || tile === TILES.WALL)) {
        if (this.lastDirection === 'up' || this.lastDirection === 'down') {
          this.y = Math.round(this.y / TILE_SIZE) * TILE_SIZE + TILE_SIZE - 1;
        } else {
          this.x = Math.round(this.x / TILE_SIZE) * TILE_SIZE + TILE_SIZE - 1;
        }
      }
    }
    
    return true; // Still alive
  }
  
  takeDamage(amount, now) {
    if (now < this.invincibleUntil) return;
    
    this.health -= amount;
    this.invincibleUntil = now + 1000; // 1 second invincibility
    
    if (this.health <= 0) {
      return true; // Dead
    }
    
    return false;
  }
}
