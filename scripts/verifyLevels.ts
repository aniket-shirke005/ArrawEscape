import { LEVELS } from '../src/levels/levels';
import { solve } from '../src/engine/solver';

let allPass = true;

for (const level of LEVELS) {
  const solution = solve(level);
  if (solution) {
    console.log(`✅ Level ${level.id} (${level.title}) — solvable in ${solution.length} moves`);
  } else {
    console.log(`❌ Level ${level.id} (${level.title}) — NO SOLUTION FOUND`);
    allPass = false;
  }
}

if (allPass) {
  console.log('\nAll levels verified ✅');
} else {
  console.log('\nSome levels failed ❌');
  process.exit(1);
}
