(function () {
  "use strict";

  const DIRS = [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1],
  ];

  function scoreLine(count, openEnds) {
    if (count >= 5) return 1000000;
    if (count === 4 && openEnds === 2) return 100000;
    if (count === 4 && openEnds === 1) return 12000;
    if (count === 3 && openEnds === 2) return 8000;
    if (count === 3 && openEnds === 1) return 900;
    if (count === 2 && openEnds === 2) return 450;
    if (count === 2 && openEnds === 1) return 80;
    if (count === 1 && openEnds === 2) return 18;
    return 2;
  }

  function evaluateCell(board, size, x, y, mark) {
    let total = 0;
    for (let d = 0; d < DIRS.length; d++) {
      const dx = DIRS[d][0];
      const dy = DIRS[d][1];
      let count = 1;
      let openEnds = 0;

      for (let step = 1; step < 5; step++) {
        const nx = x + dx * step;
        const ny = y + dy * step;
        if (nx < 0 || ny < 0 || nx >= size || ny >= size) break;
        const v = board[ny * size + nx];
        if (v === mark) count += 1;
        else {
          if (v === 0) openEnds += 1;
          break;
        }
      }

      for (let step = 1; step < 5; step++) {
        const nx = x - dx * step;
        const ny = y - dy * step;
        if (nx < 0 || ny < 0 || nx >= size || ny >= size) break;
        const v = board[ny * size + nx];
        if (v === mark) count += 1;
        else {
          if (v === 0) openEnds += 1;
          break;
        }
      }

      total += scoreLine(count, openEnds);
    }
    return total;
  }

  function getCandidates(board, size) {
    const out = [];
    let hasStone = false;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (board[y * size + x] !== 0) {
          hasStone = true;
          continue;
        }
        let near = false;
        for (let dy = -2; dy <= 2 && !near; dy++) {
          for (let dx = -2; dx <= 2 && !near; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && ny >= 0 && nx < size && ny < size && board[ny * size + nx] !== 0) {
              near = true;
            }
          }
        }
        if (near) out.push([x, y]);
      }
    }
    if (!hasStone) {
      const c = Math.floor(size / 2);
      return [[c, c]];
    }
    return out;
  }

  function pickBestMove(board, size, aiMark, difficulty) {
    const oppMark = aiMark === 1 ? 2 : 1;
    const candidates = getCandidates(board, size);
    if (candidates.length === 0) return null;

    const scored = [];
    const center = (size - 1) / 2;

    for (let i = 0; i < candidates.length; i++) {
      const x = candidates[i][0];
      const y = candidates[i][1];
      const atk = evaluateCell(board, size, x, y, aiMark);
      const def = evaluateCell(board, size, x, y, oppMark);
      const centerBonus = Math.max(0, 14 - (Math.abs(x - center) + Math.abs(y - center)));

      let score;
      if (difficulty === "hard") {
        score = atk * 1.15 + def * 1.05 + centerBonus;
      } else if (difficulty === "easy") {
        score = atk * 0.8 + def * 0.6 + centerBonus + Math.random() * 600;
      } else {
        score = atk * 1.05 + def * 0.95 + centerBonus + Math.random() * 60;
      }
      scored.push({ x: x, y: y, score: score });
    }

    scored.sort(function (a, b) { return b.score - a.score; });

    if (difficulty === "easy" && scored.length > 3 && scored[0].score < 10000) {
      const pick = scored[Math.floor(Math.random() * Math.min(4, scored.length))];
      return { x: pick.x, y: pick.y };
    }
    return { x: scored[0].x, y: scored[0].y };
  }

  window.GomokuAI = {
    pickBestMove: pickBestMove,
  };
})();
