const r = require("raylib");
const { getConfig } = require("./config.js");
const { createDeck } = require("./deck.js");
const { drawCards } = require("./cards.js");

const running = function () {
  return !r.WindowShouldClose();
};

const setup = function () {
  const DATA = getConfig();
  const { SCREEN, GRID, values } = DATA;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "Memory Game");
  r.SetTargetFPS(SCREEN.FPS);

  const deck = createDeck(values);
  deck.shuffle();
  deck.updatePositions(GRID);

  return { DATA, deck };
};

const update = function (world) {};

const draw = function (world) {
  const { GRID, SCREEN } = world.DATA;
  const { deck } = world;

  r.BeginDrawing();
  r.ClearBackground(SCREEN.COLOR);

  drawCards(deck.get(), GRID);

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
