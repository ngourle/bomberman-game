# TODO: Bomberman Game Development

## Setup Phase ⚙️

- [x] Create project directory structure
- [ ] Initialize npm/package.json with build scripts
- [ ] Set up Vite bundler configuration
- [ ] Add basic HTML skeleton (index.html)
- [ ] Install essential dependencies (if needed): `npm install`

## Core Game Loop 🎮

### High Priority 🚀
- [ ] Create main.js entry point and initialize Canvas
- [ ] Implement game loop (requestAnimationFrame cycle)
- [ ] Set up delta time calculation for frame-independent updates
- [ ] Create basic rendering context setup

### Medium Priority 📌
- [ ] Define grid system (tile size, map dimensions)
- [ ] Implement floor/wall tile types and collision map loading
- [ ] Create player entity class with position/velocity/size
- [ ] Implement keyboard input handling (arrows/WASD)
- [ ] Add player movement with wall collision detection

### Low Priority 📝
- [ ] Create bomb entity class
- [ ] Implement bomb placement on floor tiles only
- [ ] Add bomb timer system (visual countdown)
- [ ] Create explosion logic (radius calculation, tile destruction)
- [ ] Implement score tracking and display

## AI & Enemies 🤖

### Medium Priority 📌
- [ ] Create enemy/base class with health/position
- [ ] Implement simple patrol AI (random direction changes)
- [ ] Add enemy movement with collision handling
- [ ] Create basic enemy spawning system

### Low Priority 📝
- [ ] Different enemy types (fast, slow, tank variants)
- [ ] Enemy AI improvements (avoid walls, target player)
- [ ] Enemy death and score reward

## Power-ups & Items ⚡

### Medium Priority 📌
- [ ] Define power-up types (health bomb, speed boost, shield, extra bombs)
- [ ] Create power-up spawn points on maps
- [ ] Implement collision detection for picking up power-ups
- [ ] Apply power-up effects to player state

## Level Design 🗺️

### Low Priority 📝
- [ ] Create level configuration format (JSON-based maps)
- [ ] Design basic starter levels (5x5, 7x7, etc.)
- [ ] Implement level loading system
- [ ] Add level progression between games

## Audio & Visual Polish ✨

### Low Priority 📝
- [ ] Add sound effects (bomb placement, explosion, power-ups)
- [ ] Create visual feedback (particles on explosion, hit flashes)
- [ ] Implement game over screen with score display
- [ ] Add restart/replay functionality

## Optimization & Testing 🧪

### Medium Priority 📌
- [ ] Profile and optimize rendering (reduce draw calls if needed)
- [ ] Test on different screen sizes/resolutions
- [ ] Verify responsive design for mobile browsers (optional)

## GitHub Pages Deployment 🚀

- [ ] Confirm index.html is in repo root or configured correctly
- [ ] Set up Vite build configuration for production bundle
- [ ] Deploy to https://github.com/ngourle/bomberman-game/releases and enable GitHub Pages
- [ ] Test published game across browsers (Chrome, Firefox, Safari)

---

## Notes

- Check `/opt/data/projects/bomberman-game/AGENT.MD` for full specifications
- Keep files organized: one responsibility per file
- Comment code thoroughly — educational project
- Test after each feature addition
