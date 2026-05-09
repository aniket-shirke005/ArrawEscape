import { Level } from '../types';

/** Level 1 — Vertical Chain (3×3, 3 arrows) Solution: a3 → a2 → a1 */
const level1: Level = {
  id: 1, title: 'First Steps', rows: 3, cols: 3,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2', x: 0, y: 1, direction: 'DOWN' },
    { id: 'a3', x: 0, y: 2, direction: 'DOWN' },
  ],
};

/** Level 2 — Horizontal Chain (3×3, 3 arrows) Solution: a3 → a2 → a1 */
const level2: Level = {
  id: 2, title: 'Going Right', rows: 3, cols: 3,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2', x: 1, y: 0, direction: 'RIGHT' },
    { id: 'a3', x: 2, y: 0, direction: 'RIGHT' },
  ],
};

/** Level 3 — L-Chain (3×3, 4 arrows) Solution: a4 → a3 → a2 → a1 */
const level3: Level = {
  id: 3, title: 'The Corner', rows: 3, cols: 3,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2', x: 0, y: 1, direction: 'DOWN' },
    { id: 'a3', x: 0, y: 2, direction: 'RIGHT' },
    { id: 'a4', x: 1, y: 2, direction: 'RIGHT' },
  ],
};

/** Level 4 — Z-Chain (3×3, 4 arrows) Solution: a4 → a3 → a2 → a1 */
const level4: Level = {
  id: 4, title: 'Zigzag', rows: 3, cols: 3,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2', x: 1, y: 0, direction: 'DOWN' },
    { id: 'a3', x: 1, y: 1, direction: 'RIGHT' },
    { id: 'a4', x: 2, y: 1, direction: 'DOWN' },
  ],
};

/** Level 5 — U-Shape (3×3, 4 arrows) Solution: a4 → a3 → a2 → a1 */
const level5: Level = {
  id: 5, title: 'U-Turn', rows: 3, cols: 3,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2', x: 0, y: 1, direction: 'RIGHT' },
    { id: 'a3', x: 1, y: 1, direction: 'RIGHT' },
    { id: 'a4', x: 2, y: 1, direction: 'UP' },
  ],
};

/** Level 6 — Fork (4×4, 6 arrows) */
const level6: Level = {
  id: 6, title: 'Fork in the Road', rows: 4, cols: 4,
  arrows: [
    { id: 'a1', x: 2, y: 2, direction: 'RIGHT' },
    { id: 'a2', x: 3, y: 1, direction: 'DOWN' },
    { id: 'a3', x: 3, y: 2, direction: 'DOWN' },
    { id: 'a4', x: 3, y: 3, direction: 'RIGHT' },
    { id: 'a5', x: 1, y: 1, direction: 'RIGHT' },
    { id: 'a6', x: 2, y: 1, direction: 'RIGHT' },
  ],
};

/** Level 7 — Two Chains (4×4, 7 arrows) */
const level7: Level = {
  id: 7, title: 'Double Trouble', rows: 4, cols: 4,
  arrows: [
    { id: 'a1', x: 0, y: 3, direction: 'UP' },
    { id: 'a2', x: 0, y: 2, direction: 'UP' },
    { id: 'a3', x: 0, y: 1, direction: 'UP' },
    { id: 'a4', x: 0, y: 0, direction: 'UP' },
    { id: 'a5', x: 1, y: 3, direction: 'RIGHT' },
    { id: 'a6', x: 2, y: 3, direction: 'RIGHT' },
    { id: 'a7', x: 3, y: 3, direction: 'RIGHT' },
  ],
};

/** Level 8 — Snake (4×4, 8 arrows) Solution: a8 → a7 → ... → a1 */
const level8: Level = {
  id: 8, title: 'The Snake', rows: 4, cols: 4,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2', x: 1, y: 0, direction: 'RIGHT' },
    { id: 'a3', x: 2, y: 0, direction: 'DOWN' },
    { id: 'a4', x: 2, y: 1, direction: 'LEFT' },
    { id: 'a5', x: 1, y: 1, direction: 'LEFT' },
    { id: 'a6', x: 0, y: 1, direction: 'DOWN' },
    { id: 'a7', x: 0, y: 2, direction: 'RIGHT' },
    { id: 'a8', x: 1, y: 2, direction: 'RIGHT' },
  ],
};

/** Level 9 — Branching (4×4, 9 arrows) */
const level9: Level = {
  id: 9, title: 'Crossroads', rows: 4, cols: 4,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2', x: 1, y: 0, direction: 'RIGHT' },
    { id: 'a3', x: 2, y: 0, direction: 'DOWN' },
    { id: 'a4', x: 2, y: 1, direction: 'DOWN' },
    { id: 'a5', x: 2, y: 2, direction: 'DOWN' },
    { id: 'a6', x: 1, y: 2, direction: 'LEFT' },
    { id: 'a7', x: 0, y: 2, direction: 'UP' },
    { id: 'a8', x: 0, y: 1, direction: 'UP' },
    { id: 'a9', x: 3, y: 3, direction: 'LEFT' },
  ],
};

/** Level 10 — Converging Paths (4×4, 9 arrows) */
const level10: Level = {
  id: 10, title: 'Convergence', rows: 4, cols: 4,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2', x: 0, y: 1, direction: 'RIGHT' },
    { id: 'a3', x: 1, y: 1, direction: 'DOWN' },
    { id: 'a4', x: 1, y: 2, direction: 'RIGHT' },
    { id: 'a5', x: 2, y: 2, direction: 'DOWN' },
    { id: 'a6', x: 3, y: 0, direction: 'LEFT' },
    { id: 'a7', x: 2, y: 0, direction: 'DOWN' },
    { id: 'a8', x: 2, y: 1, direction: 'DOWN' },
    { id: 'a9', x: 3, y: 3, direction: 'UP' },
  ],
};

/** Level 11 — Two Dependent Chains (5×5, 8 arrows) */
const level11: Level = {
  id: 11, title: 'Chain Reaction', rows: 5, cols: 5,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2', x: 1, y: 0, direction: 'RIGHT' },
    { id: 'a3', x: 2, y: 0, direction: 'RIGHT' },
    { id: 'a4', x: 3, y: 0, direction: 'RIGHT' },
    { id: 'a5', x: 0, y: 4, direction: 'UP' },
    { id: 'a6', x: 0, y: 3, direction: 'UP' },
    { id: 'a7', x: 0, y: 2, direction: 'UP' },
    { id: 'a8', x: 0, y: 1, direction: 'UP' },
  ],
};

/** Level 12 — Pinwheel (5×5, 9 arrows) */
const level12: Level = {
  id: 12, title: 'Pinwheel', rows: 5, cols: 5,
  arrows: [
    { id: 'a1', x: 2, y: 0, direction: 'UP' },
    { id: 'a2', x: 2, y: 1, direction: 'UP' },
    { id: 'a3', x: 2, y: 2, direction: 'UP' },
    { id: 'a4', x: 2, y: 3, direction: 'UP' },
    { id: 'a5', x: 2, y: 4, direction: 'UP' },
    { id: 'a6', x: 1, y: 2, direction: 'RIGHT' },
    { id: 'a7', x: 0, y: 2, direction: 'RIGHT' },
    { id: 'a8', x: 3, y: 2, direction: 'LEFT' },
    { id: 'a9', x: 4, y: 2, direction: 'LEFT' },
  ],
};

/** Level 13 — Interlocked Chains (5×5, 10 arrows) */
const level13: Level = {
  id: 13, title: 'Interlock', rows: 5, cols: 5,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2', x: 0, y: 1, direction: 'DOWN' },
    { id: 'a3', x: 0, y: 2, direction: 'DOWN' },
    { id: 'a4', x: 0, y: 3, direction: 'DOWN' },
    { id: 'a5', x: 0, y: 4, direction: 'RIGHT' },
    { id: 'a6', x: 4, y: 0, direction: 'LEFT' },
    { id: 'a7', x: 3, y: 0, direction: 'LEFT' },
    { id: 'a8', x: 2, y: 0, direction: 'LEFT' },
    { id: 'a9', x: 1, y: 0, direction: 'DOWN' },
    { id: 'a10', x: 4, y: 4, direction: 'UP' },
  ],
};

/** Level 14 — Bottleneck (5×5, 11 arrows) */
const level14: Level = {
  id: 14, title: 'Bottleneck', rows: 5, cols: 5,
  arrows: [
    { id: 'a1',  x: 2, y: 0, direction: 'DOWN' },
    { id: 'a2',  x: 2, y: 1, direction: 'DOWN' },
    { id: 'a3',  x: 0, y: 3, direction: 'RIGHT' },
    { id: 'a4',  x: 1, y: 3, direction: 'RIGHT' },
    { id: 'a5',  x: 2, y: 3, direction: 'UP' },
    { id: 'a6',  x: 4, y: 2, direction: 'LEFT' },
    { id: 'a7',  x: 3, y: 2, direction: 'LEFT' },
    { id: 'a8',  x: 4, y: 4, direction: 'UP' },
    { id: 'a9',  x: 0, y: 4, direction: 'RIGHT' },
    { id: 'a10', x: 1, y: 2, direction: 'LEFT' },
    { id: 'a11', x: 2, y: 2, direction: 'LEFT' },
  ],
};

/** Level 15 — Three Rows (5×5, 11 arrows) */
const level15: Level = {
  id: 15, title: 'Three Rows', rows: 5, cols: 5,
  arrows: [
    { id: 'a1', x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2', x: 1, y: 0, direction: 'RIGHT' },
    { id: 'a3', x: 2, y: 0, direction: 'RIGHT' },
    { id: 'a4', x: 0, y: 2, direction: 'RIGHT' },
    { id: 'a5', x: 1, y: 2, direction: 'RIGHT' },
    { id: 'a6', x: 2, y: 2, direction: 'RIGHT' },
    { id: 'a7', x: 1, y: 4, direction: 'RIGHT' },
    { id: 'a8', x: 2, y: 4, direction: 'RIGHT' },
    { id: 'a9', x: 3, y: 4, direction: 'RIGHT' },
    { id: 'a10', x: 4, y: 1, direction: 'UP' },
    { id: 'a11', x: 4, y: 3, direction: 'UP' },
  ],
};

/** Level 16 — Spiral Entry (5×5, 11 arrows) */
const level16: Level = {
  id: 16, title: 'Spiral Entry', rows: 5, cols: 5,
  arrows: [
    { id: 'a1',  x: 0, y: 0, direction: 'UP' },
    { id: 'a2',  x: 0, y: 1, direction: 'UP' },
    { id: 'a3',  x: 0, y: 2, direction: 'UP' },
    { id: 'a4',  x: 0, y: 3, direction: 'UP' },
    { id: 'a5',  x: 0, y: 4, direction: 'RIGHT' },
    { id: 'a6',  x: 1, y: 4, direction: 'RIGHT' },
    { id: 'a7',  x: 2, y: 4, direction: 'RIGHT' },
    { id: 'a8',  x: 3, y: 4, direction: 'RIGHT' },
    { id: 'a9',  x: 4, y: 4, direction: 'UP' },
    { id: 'a10', x: 4, y: 3, direction: 'UP' },
    { id: 'a11', x: 4, y: 2, direction: 'UP' },
  ],
};

/** Level 17 — Extended Snake (5×5, 12 arrows) */
const level17: Level = {
  id: 17, title: 'Long Snake', rows: 5, cols: 5,
  arrows: [
    { id: 'a1',  x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2',  x: 1, y: 0, direction: 'RIGHT' },
    { id: 'a3',  x: 2, y: 0, direction: 'RIGHT' },
    { id: 'a4',  x: 3, y: 0, direction: 'RIGHT' },
    { id: 'a5',  x: 4, y: 0, direction: 'DOWN' },
    { id: 'a6',  x: 4, y: 1, direction: 'LEFT' },
    { id: 'a7',  x: 3, y: 1, direction: 'LEFT' },
    { id: 'a8',  x: 2, y: 1, direction: 'LEFT' },
    { id: 'a9',  x: 1, y: 1, direction: 'LEFT' },
    { id: 'a10', x: 0, y: 1, direction: 'DOWN' },
    { id: 'a11', x: 0, y: 2, direction: 'RIGHT' },
    { id: 'a12', x: 1, y: 2, direction: 'RIGHT' },
  ],
};

/** Level 18 — Multi-Branch (5×5, 13 arrows) */
const level18: Level = {
  id: 18, title: 'Many Paths', rows: 5, cols: 5,
  arrows: [
    { id: 'a1',  x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2',  x: 0, y: 1, direction: 'DOWN' },
    { id: 'a3',  x: 0, y: 2, direction: 'DOWN' },
    { id: 'a4',  x: 0, y: 3, direction: 'DOWN' },
    { id: 'a5',  x: 4, y: 1, direction: 'UP' },
    { id: 'a6',  x: 4, y: 2, direction: 'UP' },
    { id: 'a7',  x: 4, y: 3, direction: 'UP' },
    { id: 'a8',  x: 4, y: 4, direction: 'UP' },
    { id: 'a9',  x: 1, y: 4, direction: 'RIGHT' },
    { id: 'a10', x: 2, y: 4, direction: 'RIGHT' },
    { id: 'a11', x: 3, y: 4, direction: 'RIGHT' },
    { id: 'a12', x: 2, y: 2, direction: 'RIGHT' },
    { id: 'a13', x: 1, y: 2, direction: 'RIGHT' },
  ],
};

/** Level 19 — Outer Spiral (5×5, 13 arrows) */
const level19: Level = {
  id: 19, title: 'The Spiral', rows: 5, cols: 5,
  arrows: [
    { id: 'a1',  x: 0, y: 0, direction: 'DOWN' },
    { id: 'a2',  x: 0, y: 1, direction: 'DOWN' },
    { id: 'a3',  x: 0, y: 2, direction: 'DOWN' },
    { id: 'a4',  x: 0, y: 3, direction: 'DOWN' },
    { id: 'a5',  x: 0, y: 4, direction: 'RIGHT' },
    { id: 'a6',  x: 1, y: 4, direction: 'RIGHT' },
    { id: 'a7',  x: 2, y: 4, direction: 'RIGHT' },
    { id: 'a8',  x: 3, y: 4, direction: 'RIGHT' },
    { id: 'a9',  x: 4, y: 4, direction: 'UP' },
    { id: 'a10', x: 4, y: 3, direction: 'UP' },
    { id: 'a11', x: 4, y: 2, direction: 'UP' },
    { id: 'a12', x: 4, y: 1, direction: 'UP' },
    { id: 'a13', x: 4, y: 0, direction: 'UP' },
  ],
};

/** Level 20 — Full Ring (5×5, 14 arrows) */
const level20: Level = {
  id: 20, title: 'The Ring', rows: 5, cols: 5,
  arrows: [
    { id: 'a1',  x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2',  x: 1, y: 0, direction: 'RIGHT' },
    { id: 'a3',  x: 2, y: 0, direction: 'RIGHT' },
    { id: 'a4',  x: 3, y: 0, direction: 'RIGHT' },
    { id: 'a5',  x: 4, y: 0, direction: 'DOWN' },
    { id: 'a6',  x: 4, y: 1, direction: 'DOWN' },
    { id: 'a7',  x: 4, y: 2, direction: 'DOWN' },
    { id: 'a8',  x: 4, y: 3, direction: 'DOWN' },
    { id: 'a9',  x: 4, y: 4, direction: 'LEFT' },
    { id: 'a10', x: 3, y: 4, direction: 'LEFT' },
    { id: 'a11', x: 2, y: 4, direction: 'LEFT' },
    { id: 'a12', x: 1, y: 4, direction: 'LEFT' },
    { id: 'a13', x: 0, y: 4, direction: 'UP' },
    { id: 'a14', x: 0, y: 3, direction: 'UP' },
  ],
};

const level21: Level = {
  id: 21, title: 'Aniket Special', rows: 10, cols: 10,
  arrows: [
    { id: 'a1',  x: 0, y: 0, direction: 'RIGHT' },
    { id: 'a2',  x: 1, y: 0, direction: 'RIGHT' },
    { id: 'a3',  x: 2, y: 0, direction: 'RIGHT' },
    { id: 'a4',  x: 3, y: 0, direction: 'RIGHT' },
    { id: 'a5',  x: 4, y: 0, direction: 'DOWN' },
    { id: 'a6',  x: 4, y: 1, direction: 'DOWN' },
    { id: 'a7',  x: 4, y: 2, direction: 'DOWN' },
    { id: 'a8',  x: 4, y: 3, direction: 'DOWN' },
    { id: 'a9',  x: 4, y: 4, direction: 'LEFT' },
    { id: 'a10', x: 3, y: 4, direction: 'LEFT' },
    { id: 'a11', x: 2, y: 4, direction: 'LEFT' },
    { id: 'a12', x: 1, y: 4, direction: 'LEFT' },
    { id: 'a13', x: 0, y: 4, direction: 'UP' },
    { id: 'a14', x: 0, y: 3, direction: 'UP' },
  ],
};

export const LEVELS: Level[] = [
  level1, level2, level3, level4, level5,
  level6, level7, level8, level9, level10,
  level11, level12, level13, level14, level15,
  level16, level17, level18, level19, level20,level21,
];
