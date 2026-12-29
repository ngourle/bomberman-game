/**
 * Simple power-up handler for player pickup effects
 */

export class PowerUp {
  static POWERUPS = {
    HEALTH: 'health',
    BOMB: 'bomb',
    SPEED: 'speed',
    SHIELD: 'shield',
  };
  
  /**
   * Handle power-up spawn and pickup
   * @param {number} x - X position (unused, but kept for API compatibility)
   * @param {number} y - Y position (unused, but kept for API compatibility)
   * @param {string} type - Power-up type
   */
  static spawnPowerUp(x, y, type) {
    return {
      x, y,
      type,
      width: 32, // TILE_SIZE constant would come from game module
      height: 32,
    };
  }
  
  /**
   * Handle power-up collision with player
   * @param {{health, bombCount, speed}} player - Player state object
   * @param {Object} powerUp - Power-up data
   */
  static handlePickup(player, powerUp) {
    console.log(`Picked up ${powerUp.type}!`);
    
    switch (powerUp.type) {
      case 'health':
        player.health = Math.min(player.health + 1, 3); // Max 3 health
        console.log('Health increased to:', player.health);
        break;
        
      case 'bomb':
        if (player.bombCount < 5) {
          player.bombCount += 1;
          console.log('Bomb count increased to:', player.bombCount);
        }
        break;
        
      case 'speed':
        player.speed = Math.min(player.speed + 0.5, 6); // Max speed
        console.log('Speed increased to:', player.speed);
        break;
    }
    
    return powerUp;
  }
}

export default PowerUp;
