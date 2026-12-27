const r = require("raylib");

const getConfig = function () {
  const SCREEN = { WIDTH: 1000, HEIGHT: 800, FPS: 60, COLOR: r.BLACK };

  const GRID = { WIDTH: 600, HEIGHT: 600, ROWS: 4, COLS: 4, COLOR: r.WHITE };

  GRID.X = (SCREEN.WIDTH - GRID.WIDTH) / 2;
  GRID.Y = ((SCREEN.HEIGHT - GRID.HEIGHT) * 85) / 100;

  GRID.CELL_WIDTH = GRID.WIDTH / GRID.COLS;
  GRID.CELL_HEIGHT = GRID.HEIGHT / GRID.ROWS;

  const values = [1, 2, 3, 4, 5, 6, 7, 8];

  return { SCREEN, GRID, values };
};
exports.exports = { getConfig };
