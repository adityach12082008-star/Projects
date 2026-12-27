const r = require("raylib");
const { getConfig } = require("./getConfig");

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
