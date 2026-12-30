# Procédures de Test - Bomberman Game

## 🧪 Vue d'ensemble

Ce projet intègre un système de test pour valider les fonctionnalités avant chaque push ou PR.

### Objectifs des tests
- ✅ Vérifier que le jeu se construit sans erreurs
- ✅ Valider la présence des mécaniques de base (mouvement, collisions, bombes)
- ✅ S'assurer que tous les fichiers requis sont en place
- ✅ Détecter les régressions avant merge

## 📁 Structure des tests

```
src/
├── test/
│   ├── setup.js          # Environnement de test mocké
│   └── spec.js           # Tests d'intégration du jeu
├── game.test.js          # (à venir - tests unitaires Game)
├── ai/
│   ├── enemy.test.js     # (à venir - tests Enemy AI)
│   └── powerup.test.js   # (à venir - tests Power-up)
```

## 🚀 Lancer les tests manuellement

```bash
# Exécuter tous les tests
npm test

# Mode watch pour développement
npm run test:watch
```

### Output attendu

```
Test Files  1 passed (1)
      Tests  19 passed (19)
   Duration  204ms
```

## 🤖 GitHub Actions Auto-Tests

Les tests s'exécutent automatiquement sur :
- **Push** vers `main` ou `develop`
- **Pull Requests** vers `main` ou `develop`

### Workflow : `.github/workflows/tests.yml`

```yaml
jobs:
  test:     # Installation + tests + build prod
    - npm ci
    - npm test
    - npm run build
  
  lint:     # Analyseur de code (optionnel)
    - ESLint si disponible
```

## 📝 Ajouter des nouveaux tests

### 1. Créer un fichier de test

```javascript
// src/game.test.js
import { Game } from './game.js';

describe('Game - Level Loading', () => {
  it('should load valid level', () => {
    const game = new Game();
    game.loadLevel(1);
    
    expect(game.levelData).toBeDefined();
  });
});
```

### 2. Structurer les tests

- **Tests unitaires** (`*.test.js`) : Une fonctionnalité spécifique
- **Tests d'intégration** (`*.spec.js`) : Validation globale du jeu

### 3. Exécution

```bash
# Vérifier syntaxe avant commit
npm test

# Lancer en watch mode
npm run test:watch

# Tests spécifiques à un fichier
npm test -- src/game.test.js
```

## ✅ Checklist DevOps

Avant chaque feature :
1. [ ] Ajouter tests dans `src/test.spec.js`
2. [ ] Exécuter `npm test`
3. [ ] Vérifier GitHub Actions passe green
4. [ ] Commit avec message incluant `[test]` ou `[fix]` si corrige un bug

## 🔄 Workflow typique

```bash
# 1. Créer la feature + tests
git add .

# 2. Lancer tests
npm test

# 3. Si OK, commit
git commit -m "[feat] ajouter système de score"

# 4. Push déclenche CI
git push origin main
```

## 🐛 Débuggage si échec

### Tests échouent ?

```bash
# Mode verbose pour détails
npm test -- --reporter=verbose

# Voir coverage (à configurer)
npm test -- --coverage

# Exécuter manuellement en environnement navigateur
npm run dev && open http://localhost:3000
```

### CI échoue mais tests locaux OK ?

1. Vérifier Node.js version : `node -v` (devrait être ≥ 20)
2. Clear cache npm : `npm cache clean --force`
3. Reinstall : `rm -rf node_modules && npm install`

## 📈 Mesures de qualité

```json
// package.json scripts à ajouter pour coverage
"test:coverage": "vitest run --coverage",
"test:ui": "vitest ui",
```

## 🎯 Cibles de couverture (futur)

- **Jeu principal** : 80%+
- **Collision detection** : 90%+
- **Bomb placement/timers** : 85%+
- **Player movement** : 80%+

---

*Mise à jour : Tests validés, CI green. Prêt pour review de PR.*
