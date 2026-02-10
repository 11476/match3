var scorec = 0;
const pieces_solver = ["0red", "0blue", "1", "2", "3", "4"];
function removematches2(board, nxt) {
  const SIZE = 8;
  const pieces = pieces_solver;
  let score = 0;
  let matchFound = false;

  const toReplace = new Array(SIZE);
  const specialToReplace = new Array(SIZE);
  for (let i = 0; i < SIZE; i++) {
    toReplace[i] = new Array(SIZE).fill(false);
    specialToReplace[i] = new Array(SIZE).fill(false);
  }

  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  for (let i = 0; i < SIZE; i++) {
    const row = board[i];
    for (let j = 0; j <= SIZE - 3; j++) {
      const v = row[j];
      if (v == undefined) return;
      if (v[0] === "0") continue;
      if (v === row[j + 1] && v === row[j + 2]) {
        matchFound = true;
        toReplace[i][j] = toReplace[i][j + 1] = toReplace[i][j + 2] = true;

        if (j + 3 < SIZE && v === row[j + 3]) {
          toReplace[i][j + 3] = true;
          specialToReplace[i][j] =
            specialToReplace[i][j + 1] =
            specialToReplace[i][j + 2] =
            specialToReplace[i][j + 3] =
              true;

          if (j + 4 < SIZE && v === row[j + 4]) {
            toReplace[i][j + 4] = true;
            specialToReplace[i][j] = specialToReplace[i][j + 4] = true;
          }
        }
      }
    }
  }

  for (let j = 0; j < SIZE; j++) {
    for (let i = 0; i <= SIZE - 3; i++) {
      const v = board[i][j];
      if (v[0] === "0") continue;
      if (v === board[i + 1][j] && v === board[i + 2][j]) {
        matchFound = true;
        toReplace[i][j] = toReplace[i + 1][j] = toReplace[i + 2][j] = true;

        if (i + 3 < SIZE && v === board[i + 3][j]) {
          toReplace[i + 3][j] = true;
          specialToReplace[i][j] =
            specialToReplace[i + 1][j] =
            specialToReplace[i + 2][j] =
            specialToReplace[i + 3][j] =
              true;

          if (i + 4 < SIZE && v === board[i + 4][j]) {
            toReplace[i + 4][j] = true;
            specialToReplace[i][j] = specialToReplace[i + 4][j] = true;
          }
        }
      }
    }
  }

  for (let i = 0; i < SIZE; i++) {
    for (let j = 0; j < SIZE; j++) {
      if (!toReplace[i][j]) continue;
      const cell = board[i][j];
      if (cell[0] === "0") continue;
      for (let d = 0; d < 4; d++) {
        const ni = i + dirs[d][0];
        const nj = j + dirs[d][1];
        if (ni >= 0 && ni < SIZE && nj >= 0 && nj < SIZE) {
          const nval = board[ni][nj];
          if (nval === "0") {
            score += 1;
            toReplace[ni][nj] = true;
          } else if (nval === "00") {
            board[ni][nj] = "0";
          } else if (nval === "0red") {
            score += 1;
            toReplace[ni][nj] = true;
          } else if (nval === "0blue") {
            score += 1;
            toReplace[ni][nj] = true;
          }
        }
      }
    }
  }

  if (matchFound) {
    let nxtIndex = 0;
    for (let j = 0; j < SIZE; j++) {
      let writeRow = SIZE - 1;
      for (let i = SIZE - 1; i >= 0; i--) {
        if (!toReplace[i][j]) {
          board[writeRow][j] = board[i][j];
          writeRow--;
        }
      }

      for (let i = writeRow; i >= 0; i--) {
        const nextPieceKey = nxt[nxtIndex++];
        board[i][j] = pieces[nextPieceKey];
      }
    }

    if (nxtIndex > 0) nxt.splice(0, nxtIndex);
  }

  scorec += score;
  return matchFound;
}

function resolve2(board, nxt) {
  scorec = 0;
  while (removematches2(board, nxt)) {}
  return scorec + Math.floor(Math.random()) / 8;
}

window.best = function (board, nxt) {
  const N = 8;
  let bestScore = -Infinity;
  let bestMove = null;

  const wrap = (x) => x;

  const directions = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      for (const [dx, dy] of directions) {
        const nx = wrap(x + dx);
        const ny = wrap(y + dy);
        if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;

        const newBoard = board.map((row) => row.slice());
        const newnxt = nxt.slice();
        const temp = newBoard[y][x];
        newBoard[y][x] = newBoard[ny][nx];
        newBoard[ny][nx] = temp;

        const score = resolve2(newBoard, newnxt);

        if (score > bestScore) {
          bestScore = score;
          bestMove = {
            from: { x, y },
            to: { x: nx, y: ny },
            score,
          };
        }
      }
    }
  }
  alert(
    `swap (${bestMove.from.x},${bestMove.from.y}) with (${bestMove.to.x},${bestMove.to.y}) for score ${bestMove.score}`,
  );
  return bestMove;
};
window.best2 = function (board, nxt) {
  const N = 8;
  const wrap = (x) => x;

  const directions = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];

  function cloneBoard(b) {
    return b.map((row) => row.slice());
  }

  function cloneNxt(n) {
    return n.slice();
  }

  function evaluateMoves(b, n, alpha, beta) {
    let best = -Infinity;

    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        for (const [dx, dy] of directions) {
          const nx = wrap(x + dx);
          const ny = wrap(y + dy);
          if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;

          const newBoard = cloneBoard(b);
          const newNxt = cloneNxt(n);

          const temp = newBoard[y][x];
          newBoard[y][x] = newBoard[ny][nx];
          newBoard[ny][nx] = temp;

          const score = resolve2(newBoard, newNxt);

          if (score > best) best = score;
          if (best > alpha) alpha = best;

          if (alpha >= beta) return best;
        }
      }
    }
    return best;
  }

  let bestMove = null;
  let bestTotal = -Infinity;

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      for (const [dx, dy] of directions) {
        const nx = wrap(x + dx);
        const ny = wrap(y + dy);
        if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;

        const board1 = cloneBoard(board);
        const nxt1 = cloneNxt(nxt);

        const temp = board1[y][x];
        board1[y][x] = board1[ny][nx];
        board1[ny][nx] = temp;

        const score1 = resolve2(board1, nxt1);

        const score2 = evaluateMoves(board1, nxt1, -Infinity, Infinity);

        const total = score1 + score2;

        if (total > bestTotal) {
          bestTotal = total;
          bestMove = {
            from: { x, y },
            to: { x: nx, y: ny },
            score1,
            score2,
            total,
          };
        }
      }
    }
  }

  //   alert(
  //     `Best depth-2 move with alpha-beta:\n` +
  //       `Swap (${bestMove.from.x},${bestMove.from.y}) with (${bestMove.to.x},${bestMove.to.y})\n` +
  //       `Immediate score = ${bestMove.score1}\n` +
  //       `Best follow-up score = ${bestMove.score2}\n` +
  //       `Total = ${bestMove.total}`,
  //   );

  return bestMove;
};
window.best2moveranking = function (board, nxt) {
  const N = 8;
  const wrap = (x) => x;
  var ranking = [];
  const directions = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];

  function cloneBoard(b) {
    return b.map((row) => row.slice());
  }

  function cloneNxt(n) {
    return n.slice();
  }

  function evaluateMoves(b, n, alpha, beta) {
    let best = -Infinity;

    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        for (const [dx, dy] of directions) {
          const nx = wrap(x + dx);
          const ny = wrap(y + dy);
          if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;

          const newBoard = cloneBoard(b);
          const newNxt = cloneNxt(n);

          const temp = newBoard[y][x];
          newBoard[y][x] = newBoard[ny][nx];
          newBoard[ny][nx] = temp;

          const score = resolve2(newBoard, newNxt);

          if (score > best) best = score;
          if (best > alpha) alpha = best;

          if (alpha >= beta) return best;
        }
      }
    }
    return best;
  }

  let bestMove = null;
  let bestTotal = -Infinity;

  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      for (const [dx, dy] of directions) {
        const nx = wrap(x + dx);
        const ny = wrap(y + dy);
        if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;

        const board1 = cloneBoard(board);
        const nxt1 = cloneNxt(nxt);

        const temp = board1[y][x];
        board1[y][x] = board1[ny][nx];
        board1[ny][nx] = temp;

        const score1 = resolve2(board1, nxt1);

        const score2 = evaluateMoves(board1, nxt1, -Infinity, Infinity);

        const total = score1 + score2;

        ranking.push({
          from: { x, y },
          to: { x: nx, y: ny },
          score1,
          score2,
          total,
        });
      }
    }
  }

  //   alert(
  //     `Best depth-2 move with alpha-beta:\n` +
  //       `Swap (${bestMove.from.x},${bestMove.from.y}) with (${bestMove.to.x},${bestMove.to.y})\n` +
  //       `Immediate score = ${bestMove.score1}\n` +
  //       `Best follow-up score = ${bestMove.score2}\n` +
  //       `Total = ${bestMove.total}`,
  //   );
  // sort by total descending
  ranking.sort((a, b) => b.total - a.total);
  console.log(ranking);
  return ranking;
};
function findindexinranking(fx, fy, tx, ty, rankings) {
  for (let i = 0; i < rankings.length; i++) {
    const r = rankings[i];
    if (r.from.x === fx && r.from.y === fy && r.to.x === tx && r.to.y === ty) {
      return i;
    }
  }
  return -1;
}
function countNearMatches(board, x, y) {
  const v = board[y][x];
  let count = 0;

  if (x >= 1 && board[y][x - 1] === v) count++;
  if (x <= 6 && board[y][x + 1] === v) count++;

  if (y >= 1 && board[y - 1][x] === v) count++;
  if (y <= 6 && board[y + 1][x] === v) count++;

  return count;
}

function nearMatchesCreated(board, x, y, nx, ny) {
  const a = board[y][x];
  const b = board[ny][nx];

  const before =
    countNearMatches(board, x, y) + countNearMatches(board, nx, ny);

  board[y][x] = b;
  board[ny][nx] = a;

  const after = countNearMatches(board, x, y) + countNearMatches(board, nx, ny);

  board[y][x] = a;
  board[ny][nx] = b;

  return after - before;
}
