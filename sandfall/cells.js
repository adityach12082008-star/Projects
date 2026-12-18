const r = require("raylib");
const { isInBounds } = require("./geometry");

const calcCellDimension = (cellSize, colIndex, rowIndex) => {
  return {
    x: cellSize * colIndex,
    y: cellSize * rowIndex,
    width: cellSize,
    height: cellSize,
  };
};

const isCellOccupied = (cells, row, col) => {
  return cells[row][col] !== 0;
};

const drawOccupiedCell = (cellDimension, color) => {
  r.DrawRectangleRec(cellDimension, color);
};

const draw = ({ cells, width, height }, cellSize, color) => {
  for (let row = 0; row < height; row++) {
    for (let col = 0; col < width; col++) {
      if (isCellOccupied(cells, row, col)) {
        const cellDimension = calcCellDimension(cellSize, col, row);

        drawOccupiedCell(cellDimension, color);
      }
    }
  }
};

const moveCellVertically = (cells, row, targetRow, col) => {
  cells[targetRow][col] = cells[row][col];
  cells[row][col] = 0;
};

const moveCellDiagonally = (cells, row, col) => {
  const direction = r.GetRandomValue(0, 1) === 0 ? -1 : 1;
  const nextCol = col + direction;
  const nextRow = row + 1;

  if (isInBounds(cells.length, nextRow, nextCol) && cells[nextRow][nextCol] === 0) {
    cells[nextRow][nextCol] = cells[row][col];
    cells[row][col] = 0;
  }
};

const findTargetRow = (cells, particleSpeed, row, col) => {
  let targetRow = row;

  for (let step = 1; step <= particleSpeed; step++) {
    const nextRow = row + step;

    if (nextRow >= cells.length || isCellOccupied(cells, nextRow, col)) {
      break;
    }

    targetRow = nextRow;
  }

  return targetRow;
};

const moveCell = (cells, targetRow, row, col) => {
  if (targetRow > row) {
    moveCellVertically(cells, row, targetRow, col);
  } else {
    moveCellDiagonally(cells, targetRow, col);
  }
};

const moveCells = (cells, particleSpeed) => {
  for (let row = cells.length - 1; row >= 0; row--) {
    for (let col = cells[row].length - 1; col >= 0; col--) {
      if (isCellOccupied(cells, row, col)) {
        const targetRow = findTargetRow(cells, particleSpeed, row, col);

        moveCell(cells, targetRow, row, col);
      }
    }
  }
};

const update = (cells, particleSpeed) => {
  moveCells(cells, particleSpeed);
};

module.exports = { draw, update };
