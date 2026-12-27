const app = require("./src/app");

const loop = function (world) {
  while (app.running()) {
    app.update(world);
    app.draw(world);
  }
};

const main = function () {
  const world = app.setup();
  loop(world);
  app.teardown();
};

main();
