const r = require("raylib");

const getConfig = function () {
  const SCREEN = { WIDTH: 1000, HEIGHT: 800, FPS: 60 };

  const GRID = { WIDTH: 600, HEIGHT: 600, ROWS: 4, COLS: 4 };

  GRID.X = (SCREEN.WIDTH - GRID.WIDTH) / 2;
  GRID.Y = ((SCREEN.HEIGHT - GRID.HEIGHT) * 85) / 100;

  GRID.CELL_WIDTH = GRID.WIDTH / GRID.COLS;
  GRID.CELL_HEIGHT = GRID.HEIGHT / GRID.ROWS;

  const values = [1, 2, 3, 4, 5, 6, 7, 8];

  return { SCREEN, GRID, values };
};

const running = function () {
  return !r.WindowShouldClose();
};

const shuffle = function (array) {
  const cards = [...array];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(r.GetRandomValue(0, i));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return cards;
};

const createCards = function (values) {
  const cardValues = values.flatMap((value) => [value, value]);

  return shuffle(cardValues).map((value) => ({
    value,
    isMatched: false,
    isFlipped: false,
  }));
};

const setup = function () {
  const CONFIG = getConfig();
  const { SCREEN, values } = CONFIG;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "Memory Game");
  r.SetTargetFPS(SCREEN.FPS);

  const cards = createCards(values);

  return { CONFIG, cards };
};

const drawGrid = function (GRID) {
  for (let row = 0; row < GRID.ROWS; row++) {
    for (let col = 0; col < GRID.COLS; col++) {
      const x = GRID.X + col * GRID.CELL_WIDTH;
      const y = GRID.Y + row * GRID.CELL_HEIGHT;

      r.DrawRectangleLines(x, y, GRID.CELL_WIDTH, GRID.CELL_HEIGHT, r.BLACK);
    }
  }
};

const update = function (world) {};

const draw = function (world) {
  const { CONFIG } = world;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawGrid(CONFIG.GRID);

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
