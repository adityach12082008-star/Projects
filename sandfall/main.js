const r = require("raylib");
const cells = require("./cells");
const { createGrid } = require("./grid");
const particle = require("./particle");

const setup = () => {
  const SCREEN = {
    WIDTH: 600,
    HEIGHT: 600,
    FPS: 60,
    TITLE: "sand fall",
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, SCREEN.TITLE);
  r.SetTargetFPS(SCREEN.FPS);

  const cellSize = 6;

  const particleSpeed = 0.01;
  const palette = {
    sand: { r: 230, g: 194, b: 136, a: 255 },
    bg: { r: 32, g: 37, b: 43, a: 255 },
  };

  const grid = createGrid(SCREEN, cellSize);

  return { grid, cellSize, particleSpeed, palette };
};

const update = (world) => {
  const { grid, particleSpeed, cellSize } = world;

  if (r.IsMouseButtonDown(r.MOUSE_BUTTON_LEFT)) {
    const mouse = r.GetMousePosition();

    world.grid.cells = particle.createSand(grid.cells, mouse, cellSize);
  }

  cells.update(grid.cells, particleSpeed);
};

const draw = (world) => {
  const { grid, cellSize, palette } = world;

  r.BeginDrawing();
  r.ClearBackground(palette.bg);

  cells.draw(grid, cellSize, palette.sand);

  r.EndDrawing();
};

const running = () => !r.WindowShouldClose();

const loop = (world) => {
  while (running()) {
    update(world);
    draw(world);
  }
};

const teardown = () => {
  r.CloseWindow();
};

const main = () => {
  const world = setup();
  loop(world);
  teardown();
};

main();
