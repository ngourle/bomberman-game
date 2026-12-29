# Brief: Bomberman Game Creation

## Project Overview

Create a playable Bomberman game ready for GitHub Pages publication. This project uses the bomberman-game repository as the codebase foundation.

---

## Core Requirements

### Technical Stack
- Platform: Web browser (HTML5 Canvas)
- Language: JavaScript/TypeScript with vanilla APIs (no framework dependency)
- Build: Vite or similar for minification and asset bundling

### Key Features
1. **Grid-based arena** with destructible walls
2. **Player character** with movement, health, score tracking
3. **Bomb mechanics**: placement, timers, explosion radius
4. **Enemy AI** with basic patrol behaviors
5. **Power-ups** (health, bomb count, speed, shield)
6. **Score system** for collecting blocks/items
7. **Level progression** with increasing difficulty
8. **Game over/win states** with restart capability

### Game Loop Architecture
```
[Input Handling] → [AI Update] → [Physics/Logic] → [Rendering] → [UI Updates]
```

---

## Development Phases

### Phase 1: Foundation (Priority)
- Initialize project structure in `/opt/data/projects/bomberman-game`
- Set up HTML entry point with Canvas element
- Implement basic grid rendering and player movement
- Establish collision detection between player and walls/floor

### Phase 2: Core Mechanics
- Add bomb placement and timer system
- Implement explosion logic with radius calculation
- Create wall destruction mechanics
- Build score tracking system

### Phase 3: Enemy AI & Power-ups
- Design enemy patrol patterns (random, target-seeking)
- Implement power-up spawn points and effects
- Connect power-ups to player state

### Phase 4: Polish & Publishing
- Add sound effects and visual feedback
- Optimize rendering performance
- Prepare GitHub Pages deployment files (index.html in repo root)
- Test across browsers

---

## File Structure Convention

```
bomberman-game/
├── index.html                 # Entry point for GitHub Pages
├── public/                    # Static assets (images, sounds)
│   ├── sprites/              # Character/enemy graphics
│   └── sounds/               # Sound effects
├── src/
│   ├── main.js               # Application bootstrap
│   ├── game.js               # Game loop and core logic
│   ├── entities/             # Player, enemies, bombs
│   ├── physics/              # Collision detection/response
│   ├── ai/                   # Enemy behavior scripts
│   └── levels/               # Level configurations
├── package.json               # Dependencies and scripts
├── vite.config.js            # Build configuration
└── AGENTS.md                  # Team collaboration guide (future)
```

---

## Success Criteria

A successful completion is defined as:
1. **Functional game**: All core features implemented and tested
2. **GitHub Pages ready**: Build succeeds, index.html accessible via root URL
3. **Cross-browser**: Works in Chrome, Firefox, Safari (ES6 compatible)
4. **Performance**: 60 FPS on modern devices, responsive to input lag <16ms

---

## Notes for Implementation

- Start small: validate core loop before adding features
- Use modular design: each file handles a single responsibility
- Test incrementally after each phase
- Comment code thoroughly — this is educational and maintainable code
- Keep asset files lightweight (SVG sprites, OGG sounds)

---

## Related Resources

- Review `/opt/data/projects/bomberman-game/TODO.md` for existing tasks
- GitHub repo at https://github.com/ngourle/bomberman-game.git
- GitHub Pages will be enabled via Settings > Pages after build
