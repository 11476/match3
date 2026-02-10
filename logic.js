var ratemoves = false;
var board = [];
var nxt;

var nxtfull = [
  5, 3, 5, 5, 1, 3, 4, 4, 0, 5, 4, 0, 0, 3, 2, 0, 3, 5, 3, 5, 1, 5, 5, 2, 1, 2,
  1, 1, 3, 0, 1, 1, 2, 0, 4, 1, 1, 2, 4, 4, 2, 1, 2, 0, 4, 1, 5, 1, 5, 1, 3, 3,
  0, 1, 3, 5, 5, 4, 1, 0, 5, 5, 2, 3, 0, 0, 5, 1, 2, 4, 0, 1, 1, 0, 4, 4, 2, 3,
  4, 3, 1, 5, 4, 3, 3, 2, 2, 1, 4, 0, 1, 0, 4, 4, 3, 5, 5, 2, 1, 2, 4, 2, 4, 3,
  1, 4, 4, 0, 3, 3, 0, 0, 5, 5, 1, 2, 0, 2, 2, 2, 1, 5, 0, 0, 4, 3, 3, 3, 4, 0,
  5, 3, 5, 4, 0, 1, 4, 5, 3, 5, 1, 2, 4, 3, 1, 2, 3, 2, 3, 2, 5, 0, 2, 1, 1, 3,
  0, 3, 4, 2, 2, 2, 5, 3, 3, 3, 1, 0, 0, 0, 1, 1, 0, 4, 5, 3, 0, 2, 5, 5, 1, 4,
  1, 0, 5, 4, 0, 2, 4, 5, 5, 5, 2, 0, 4, 5, 4, 1, 2, 4, 5, 0, 0, 0, 0, 5, 4, 0,
  5, 3, 1, 5, 1, 4, 2, 4, 1, 3, 3, 0, 3, 3, 1, 1, 3, 0, 4, 2, 4, 4, 3, 5, 4, 5,
  5, 3, 2, 0, 0, 4, 5, 5, 4, 3, 2, 3, 2, 4, 4, 0, 5, 4, 2, 2, 2, 4, 2, 1, 1, 2,
  3, 5, 3, 2, 3, 2, 5, 3, 1, 2, 2, 0, 0, 3, 2, 0, 2, 4, 4, 1, 2, 0, 5, 1, 5, 5,
  2, 4, 4, 2, 1, 4, 0, 0, 2, 4, 4, 3, 3, 2, 5, 1, 3, 1, 2, 3, 3, 4, 0, 0, 3, 1,
  5, 2, 0, 2, 5, 1, 3, 3, 2, 3, 3, 5, 1, 5, 2, 5, 0, 1, 2, 4, 2, 0, 0, 1, 1, 3,
  3, 2, 0, 3, 4, 5, 3, 3, 1, 2, 5, 5, 1, 5, 3, 3, 5, 3, 5, 1, 2, 3, 3, 3, 5, 5,
  2, 5, 4, 2, 5, 1, 2, 3, 4, 3, 1, 1, 1, 2, 3, 5, 5, 1, 2, 1, 0, 4, 1, 0, 4, 5,
  3, 0, 1, 4, 4, 5, 4, 5, 5, 2, 1, 5, 2, 4, 4, 4, 5, 0, 1, 0, 1, 1, 3, 5, 5, 3,
  0, 3, 1, 5, 1, 1, 1, 0, 1, 1, 3, 4, 2, 1, 0, 5, 0, 3, 5, 1, 3, 0, 1, 0, 1, 0,
  0, 2, 5, 2, 4, 3, 2, 2, 1, 2, 3, 3, 2, 0, 1, 0, 3, 3, 3, 5, 5, 4, 5, 4, 4, 0,
  3, 3, 5, 0, 4, 2, 0, 0, 2, 3, 1, 0, 0, 2, 3, 2, 3, 4, 3, 0, 1, 1, 0, 0, 4, 4,
  1, 5, 5, 3, 1, 4, 3, 0, 5, 2, 4, 4, 0, 5, 4, 2, 0, 4, 0, 2, 0, 5, 1, 2, 1, 4,
  4, 5, 2, 4, 3, 1, 4, 4, 5, 5, 5, 2, 3, 2, 5, 4, 4, 4, 4, 0, 1, 4, 2, 2, 1, 1,
  0, 4, 1, 0, 1, 4, 0, 4, 3, 5, 5, 1, 3, 2, 2, 2, 4, 5, 3, 5, 0, 1, 2, 0, 1, 2,
  4, 5, 0, 2, 5, 4, 3, 5, 1, 2, 2, 0, 4, 0, 2, 5, 3, 5, 2, 5, 5, 2, 1, 1, 1, 4,
  0, 1, 4, 3, 5, 2, 0, 1, 2, 1, 0, 4, 3, 4, 1, 0, 1, 0, 4, 1, 0, 4, 5, 4, 3, 2,
  1, 4, 0, 2, 4, 1, 1, 1, 3, 5, 0, 2, 1, 3, 0, 2, 1, 1, 0, 5, 3, 5, 2, 0, 1, 0,
  2, 4, 3, 4, 3, 2, 3, 3, 2, 0, 5, 4, 2, 0, 3, 2, 2, 2, 2, 0, 1, 2, 3, 3, 0, 4,
  2, 0, 3, 2, 2, 1, 2, 1, 4, 5, 1, 2, 2, 4, 0, 1, 0, 3, 0, 5, 4, 0, 4, 2, 3, 0,
  3, 3, 5, 5, 2, 3, 2, 0, 1, 0, 1, 0, 3, 5, 0, 0, 2, 1, 1, 2, 0, 4, 2, 0, 3, 3,
  3, 4, 1, 5, 2, 2, 3, 1, 1, 5, 3, 5, 3, 2, 0, 1, 4, 0, 3, 5, 3, 1, 0, 0, 2, 3,
  4, 0, 5, 0, 5, 0, 1, 4, 3, 5, 4, 0, 3, 2, 1, 5, 4, 0, 4, 3, 0, 0, 3, 2, 0, 3,
  3, 5, 2, 5, 0, 0, 5, 2, 2, 2, 3, 1, 4, 3, 5, 5, 2, 4, 0, 2, 5, 3, 3, 4, 2, 1,
  5, 4, 5, 4, 2, 4, 5, 1, 5, 0, 2, 0, 4, 3, 4, 5, 3, 2, 3, 1, 0, 0, 2, 3, 4, 3,
  1, 4, 3, 4, 2, 5, 5, 1, 2, 5, 4, 5, 3, 2, 4, 4, 5, 3, 1, 4, 3, 0, 5, 1, 1, 0,
  3, 3, 2, 0, 2, 5, 1, 2, 1, 2, 5, 5, 0, 5, 0, 5, 0, 2, 1, 2, 0, 5, 5, 3, 0, 1,
  3, 4, 0, 3, 1, 5, 5, 1, 5, 3, 3, 0, 4, 1, 3, 4, 4, 4, 2, 0, 2, 1, 4, 2, 3, 3,
  0, 1, 1, 2, 3, 4, 5, 5, 0, 0, 0, 4, 2, 2, 1, 4, 5, 3, 1, 5, 0, 5, 1, 3, 0, 2,
  3, 5, 1, 2, 3, 3, 0, 1, 2, 5, 2, 2, 3, 0, 0, 4, 5, 4, 0, 4, 0, 5, 2, 4, 0, 3,
  1, 0, 2, 3, 4, 1, 1, 0, 2, 3, 0, 1, 3, 0, 5, 1, 5, 5, 3, 3, 5, 1, 5, 3, 3, 4,
  4, 4, 3, 0, 5, 4, 4, 2, 2, 5, 0, 2,
];
if (window.GHGHHG == undefined) {
  nxt = nxtfull.slice(1, 235);
} else {
  nxt = nxtfull;
}
var won = false;
var colorscollected = [0, 0]; // red, blue
var goals = [40, 40];
const pieces = ["0red", "0blue", "1", "2", "3", "4"];
const npieces = pieces.length;
var score = 0;
var resolving = false;
var boardcontainer = document.getElementById("board");
var imageelements = [];

const consistency = true;
if (!consistency) {
  for (let i = 0; i < 8; i++) {
    const row = [];
    for (let j = 0; j < 8; j++) {
      let value;
      do {
        value = pieces[Math.floor(Math.random() * npieces)];
      } while (
        (j >= 2 && value === row[j - 1] && value === row[j - 2]) ||
        (i >= 2 && value === board[i - 1][j] && value === board[i - 2][j])
      );
      row.push(value);
    }
    board.push(row);
  }
} else {
  board = [
    ["2", "2", "1", "0", "2", "3", "2", "2"],
    ["2", "1", "0", "1", "0red", "2", "1", "0"],
    ["0", "0", "3", "2", "0", "1", "0blue", "0"],
    ["3", "1", "2", "1", "3", "2", "1", "1"],
    ["2", "3", "3", "0", "2", "0blue", "3", "0"],
    ["3", "2", "3", "0", "2", "3", "0", "1"],
    ["0blue", "0", "0red", "1", "0", "3", "0", "0red"],
    ["0", "3", "0", "0", "3", "1", "1", "0"],
  ];
}
console.log(board);
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function draw(highlight = null, specialhighlight = null) {
  var doskosdkos = document.getElementById("score");
  doskosdkos.innerHTML = `
  Score: ${score} <br> 
  ${
    goals[0] <= colorscollected[0]
      ? `<marquee direction="down" behavior="alternate" style="box-sizing: content-box; display: inline-block; width: 10vmin; height: 10vmin;  font-size: 24px; color: #000000; background: #cc352a; border-radius: 6px;"><marquee behavior="alternate" scrolldelay="80">✔</marquee></marquee>`
      : `${goals[0] - colorscollected[0]} red boxes left, `
  } ${
    goals[1] <= colorscollected[1]
      ? `<div style=" box-sizing: content-box; width: 10vmin; height: 10vmin; padding: 12px; background: #5678ef; border-radius: 6px;"><marquee class="ifanoc" scrolldelay="90" direction="up" behavior="alternate" style="box-sizing: content-box; display: inline-block;   font-size: 24px; color: #000000; "><marquee behavior="alternate" scrolldelay="90">✔</marquee></marquee></div>`
      : `${goals[1] - colorscollected[1]} blue boxes left`
  } <hr> ${nxt.length} PIECES REPLACABLE`;
  boardcontainer.replaceChildren();
  board.forEach((row, rowIndex) => {
    row.forEach((_, colIndex) => {
      const img = document.createElement("img");
      img.src = `${board[rowIndex][colIndex]}.svg`;
      img.style.gridRow = rowIndex + 1;
      img.style.gridColumn = colIndex + 1;
      img.style.objectFit = "scale-down";
      img.style.width = "10vmin";
      img.style.height = "10vmin";
      img.alt = board[rowIndex][colIndex];
      img.onclick = function () {
        onclick(rowIndex * 8 + colIndex);
      };
      img.classList.add("cell");
      if (highlight && highlight[rowIndex][colIndex]) {
        img.classList.add("cellmatch");
      }
      if (specialhighlight && specialhighlight[rowIndex][colIndex]) {
        img.classList.add("cellspecial");
      }
      boardcontainer.appendChild(img);
      imageelements[rowIndex * 8 + colIndex] = img;
    });
  });
}
async function removematches(board) {
  let matchFound = false;
  // Track which cells to replace
  const toReplace = Array.from(
    {
      length: 8,
    },
    () => Array(8).fill(false),
  );
  const specialToReplace = Array.from(
    {
      length: 8,
    },
    () => Array(8).fill(false),
  );
  // Horizontal matches
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 6; j++) {
      const v = board[i][j] + [];
      if (v[0] == "0") continue;
      if (v == board[i][j + 1] && v == board[i][j + 2]) {
        if (j < 5 && v == board[i][j + 3]) {
          if (j < 4 && v == board[i][j + 4]) {
            toReplace[i][j] = toReplace[i][j + 4] = true;
            specialToReplace[i][j] = specialToReplace[i][j + 4] = true;
          }
          toReplace[i][j] = toReplace[i][j + 3] = true;
          specialToReplace[i][j] =
            specialToReplace[i][j + 3] =
            specialToReplace[i][j + 2] =
            specialToReplace[i][j + 1] =
              true;
        }
        matchFound = true;
        toReplace[i][j] = toReplace[i][j + 1] = toReplace[i][j + 2] = true;
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 8; j++) {
      const v = board[i][j] + [];

      if (v[0] == "0") continue;
      if (v === board[i + 1][j] && v === board[i + 2][j]) {
        if (i < 5 && v === board[i + 3][j]) {
          if (i < 4 && v === board[i + 4][j]) {
            toReplace[i][j] = toReplace[i + 4][j] = true;
            specialToReplace[i][j] = specialToReplace[i + 4][j] = true;
          }
          toReplace[i][j] = toReplace[i + 3][j] = true;
          specialToReplace[i][j] =
            specialToReplace[i + 3][j] =
            specialToReplace[i + 2][j] =
            specialToReplace[i + 1][j] =
              true;
        }
        matchFound = true;
        toReplace[i][j] = toReplace[i + 1][j] = toReplace[i + 2][j] = true;
      }
    }
  }
  // Remove adjacent zeros
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      if (toReplace[i][j]) {
        // Check neighbors
        const dirs = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ];
        if ((board[i][j] + [])[0] == "0") continue;
        for (const [dx, dy] of dirs) {
          const ni = i + dx;
          const nj = j + dy;
          if (ni >= 0 && ni < 8 && nj >= 0 && nj < 8) {
            if (board[ni][nj] == "0") {
              score += 1;
              toReplace[ni][nj] = true;
            } else if (board[ni][nj] == "00") {
              board[ni][nj] = "0";
            } else if (board[ni][nj] === "0red") {
              score += 1;
              colorscollected[0] += 1;
              toReplace[ni][nj] = true;
            } else if (board[ni][nj] === "0blue") {
              score += 1;
              colorscollected[1] += 1;
              toReplace[ni][nj] = true;
            }
          }
        }
      }
    }
  }

  if (matchFound) {
    draw(toReplace, specialToReplace);
    await sleep(400);
    // Apply gravity
    for (let j = 0; j < 8; j++) {
      let emptyRow = 7; // Start from the bottom row

      for (let i = 7; i >= 0; i--) {
        if (!toReplace[i][j]) {
          board[emptyRow][j] = board[i][j];
          emptyRow--;
        }
      }
      // Fill the remaining empty cells at the top
      for (let i = emptyRow; i >= 0; i--) {
        board[i][j] = pieces[nxt[0]];
        nxt.shift();
      }
    }
  }

  if (
    !won &&
    colorscollected[0] >= goals[0] &&
    colorscollected[1] >= goals[1]
  ) {
    nxt = nxtfull;
    alert(`You Won! You can still play if you want.`);
    document.getElementById("yuasd").style.opacity = 1;
    document.getElementById("1523684").style.opacity = 1;
    won = true;
  }
  if (nxt.length == 0 && !won) {
    alert("You Lost....");
    error();
  } else if (won && nxt.length == 0) {
    alert("You ran out of pieces,,, after winning??? Here comes a new supply.");
    nxt = nxtfull;
  }
  draw();
  return matchFound;
}
async function resolve() {
  draw();
  resolving = true;
  while (await removematches(board)) {}
  resolving = false;
}
resolve();
let first = null,
  firstidx = null,
  second = null,
  secondidx = null;
async function onclick(idx) {
  if (resolving) return;
  if (first == null) {
    first = imageelements[idx];
    firstidx = idx;
    first.style.backgroundColor = "#abcdef";
    if (imageelements[idx + 1]) {
      imageelements[idx + 1].style.backgroundColor = "#cdefba";
    }
    if (imageelements[idx - 1]) {
      imageelements[idx - 1].style.backgroundColor = "#cdefba";
    }
    if (imageelements[idx + 8]) {
      imageelements[idx + 8].style.backgroundColor = "#cdefba";
    }
    if (imageelements[idx - 8]) {
      imageelements[idx - 8].style.backgroundColor = "#cdefba";
    }
  } else {
    second = imageelements[idx];
    secondidx = idx;
    first.style.backgroundColor = "#8f8f7f";
    if (imageelements[firstidx + 1]) {
      imageelements[firstidx + 1].style.backgroundColor = "#8f8f7f";
    }
    if (imageelements[firstidx - 1]) {
      imageelements[firstidx - 1].style.backgroundColor = "#8f8f7f";
    }
    if (imageelements[firstidx + 8]) {
      imageelements[firstidx + 8].style.backgroundColor = "#8f8f7f";
    }
    if (imageelements[firstidx - 8]) {
      imageelements[firstidx - 8].style.backgroundColor = "#8f8f7f";
    }
    if (
      secondidx != firstidx + 1 &&
      secondidx != firstidx - 1 &&
      secondidx != firstidx + 8 &&
      secondidx != firstidx - 8
    ) {
      first = null;
      second = null;
    }
  }

  if (first != null && second != null) {
    const row1 = Math.floor(firstidx / 8);
    const col1 = firstidx % 8;
    const row2 = Math.floor(secondidx / 8);
    const col2 = secondidx % 8;
    const temp = board[row1][col1];
    if (ratemoves) {
      let ranking = best2moveranking(board, nxt);
      let rank = findindexinranking(col1, row1, col2, row2, ranking);
      alert(
        `This move is ranked #${rank + 1} out of ${ranking.length}\n Best: (${ranking[0].from.x},${ranking[0].from.y}) -> (${ranking[0].to.x},${ranking[0].to.y})`,
      );
    }
    board[row1][col1] = board[row2][col2];
    board[row2][col2] = temp;

    // Redraw and resolve matches
    await resolve();
    // Reset selection

    first = null;
    second = null;
    firstidx = null;
    secondidx = null;
  }
}
