const r = require("raylib");

const getConfig = function () {
  const WIDTH = 1000;
  const HEIGHT = 800;
  const FPS = 60;

  const GRID_WIDTH = 500;
  const GRID_HEIGHT = 500;

  const ROWS = 4;
  const COLS = 4;

  const GRID_X = (WIDTH - GRID_WIDTH) / 2;
  const GRID_Y = ((HEIGHT - GRID_HEIGHT) * 85) / 100;

  return { WIDTH, HEIGHT, FPS, GRID_HEIGHT, GRID_WIDTH, ROWS, COLS, GRID_X, GRID_Y };
};

const running = function () {
  return !r.WindowShouldClose();
};

const setup = function () {
  const CONFIG = getConfig();

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(CONFIG.WIDTH, CONFIG.HEIGHT, "Memory Game");
  r.SetTargetFPS(CONFIG.FPS);

  const grid = Array.from({ length: CONFIG.ROWS }, () => Array(CONFIG.COLS).fill(0));

  return { grid, CONFIG };
};

const update = function (world) {};

const draw = function (world) {
  const { CONFIG } = world;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  const CELL_WIDTH = CONFIG.GRID_WIDTH / CONFIG.COLS;
  const CELL_HEIGHT = CONFIG.GRID_HEIGHT / CONFIG.ROWS;

  for (let row = 0; row < CONFIG.ROWS; row++) {
    for (let col = 0; col < CONFIG.COLS; col++) {
      const x = CONFIG.GRID_X + col * CELL_WIDTH;
      const y = CONFIG.GRID_Y + row * CELL_HEIGHT;

      r.DrawRectangleLines(x, y, CELL_WIDTH, CELL_HEIGHT, r.BLACK);
    }
  }

  r.EndDrawing();
};

const teardown = function () {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
