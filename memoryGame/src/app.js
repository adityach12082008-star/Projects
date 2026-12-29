const r = require("raylib");
const { getConfig } = require("./config.js");
const { createDeck } = require("./deck.js");

const running = function () {
  return !r.WindowShouldClose();
};

const setup = function () {
  const CONFIG = getConfig();
  const { SCREEN, values } = CONFIG;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "Memory Game");
  r.SetTargetFPS(SCREEN.FPS);

  const deck = createDeck(values);
  deck.shuffle();

  return { CONFIG, deck };
};

const drawGrid = function (GRID) {
  const { X, Y, CELL_WIDTH, CELL_HEIGHT, COLOR, ROWS, COLS } = GRID;

  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLS; column++) {
      const x = X + column * CELL_WIDTH;
      const y = Y + row * CELL_HEIGHT;

      r.DrawRectangleLines(x, y, CELL_WIDTH, CELL_HEIGHT, COLOR);
    }
  }
};

const update = function (world) {};

const draw = function (world) {
  const {
    CONFIG: { GRID, SCREEN },
  } = world;

  r.BeginDrawing();
  r.ClearBackground(SCREEN.COLOR);

  drawGrid(GRID);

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
