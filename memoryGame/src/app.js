const r = require("raylib");
const { getConfig } = require("./config.js");
const { createDeck } = require("./deck.js");
const { drawCards } = require("./cards.js");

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
const update = function (world) {};

const draw = function (world) {
  const { GRID, SCREEN } = world.CONFIG;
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
