const r = require("raylib");
const cells = require("./cells");
const { createGrid } = require("./grid");
const particle = require("./particle");

const setup = () => {
  const SCREEN = {
    WIDTH: 600,
    HEIGHT: 600,
    FPS: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "sand fall");
  r.SetTargetFPS(SCREEN.FPS);

  const cellSize = 1;
  const speed = 1;
  const palette = {
    sand: { r: 230, g: 194, b: 136, a: 255 },
    bg: { r: 32, g: 37, b: 43, a: 255 },
  };

  const grid = createGrid(SCREEN, cellSize);

  return { grid, cellSize, speed, palette };
};

const update = (world) => {
  const { grid, speed, cellSize } = world;

  if (r.IsMouseButtonDown(r.MOUSE_BUTTON_LEFT)) {
    const mouse = r.GetMousePosition();

    world.grid.cells = particle.createSand(grid.cells, mouse, cellSize);
  }

  cells.update(grid.cells, speed);
};

const draw = (world) => {
  const {
    grid,
    cellSize,
    palette: { sand, bg },
  } = world;

  r.BeginDrawing();
  r.ClearBackground(bg);

  cells.draw(grid, cellSize, sand);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

const main = () => {
  const world = setup();
  loop(world);
  r.CloseWindow();
};

main();
