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

const running = function () {
  return !r.WindowShouldClose();
};

const shuffle = function (array) {
  const deck = [...array];

  for (let index = deck.length - 1; index >= 0; index--) {
    const randomIndex = r.GetRandomValue(0, index);
    [deck[index], deck[randomIndex]] = [deck[randomIndex], deck[index]];
  }

  return deck;
};

const createCard = function (value) {
  return { value, isMatched: false, isFlipped: false };
};

const createDeck = function (values) {
  return values.flatMap((value) => [createCard(value), createCard(value)]);
};

const setup = function () {
  const CONFIG = getConfig();
  const { SCREEN, values } = CONFIG;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "Memory Game");
  r.SetTargetFPS(SCREEN.FPS);

  const deck = createDeck(values);
  const shuffedDeck = shuffle(deck);

  return { CONFIG, shuffedDeck };
};

const drawGrid = function (GRID) {
  const { X, Y, CELL_WIDTH, CELL_HEIGHT, COLOR, ROWS, COLS } = GRID;

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const x = X + col * CELL_WIDTH;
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
