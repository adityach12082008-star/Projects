// use create particle
const createSand = (cells, mouse, cellSize) => {
  const col = Math.floor(mouse.x / cellSize);
  const row = Math.floor(mouse.y / cellSize);

  if (!cells[row] || cells[row][col] === undefined) return cells;

  if (cells[row][col] === 0) {
    cells[row][col] = 1;
  }

  return cells;
};

module.exports = { createSand };
