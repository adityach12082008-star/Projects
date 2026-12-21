const { createHouseGenerator } = require("./houses");
const { createTreeGenerator } = require("./trees");

const createWorld = function (GRASS, size) {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => GRASS.id));
};

const main = function () {
  const TERRAIN = {
    GRASS: { id: 1, emoji: "🟩" },
    TREE: { id: 2, emoji: "🌲" },
    HOUSE: { id: 3, emoji: "🏠" },
  };

  const TERRAIN_LOOKUP = {
    [TERRAIN.GRASS.id]: TERRAIN.GRASS.emoji,
    [TERRAIN.TREE.id]: TERRAIN.TREE.emoji,
    [TERRAIN.HOUSE.id]: TERRAIN.HOUSE.emoji,
  };

  const grid = createWorld(TERRAIN.GRASS, 20);

  const houseGenerator = createHouseGenerator(TERRAIN, grid);
  houseGenerator.placeHouses(10);

  const treeGenerator = createTreeGenerator(TERRAIN, grid);
  treeGenerator.placeTrees(100);

  grid.forEach((row) => console.log(row.map((id) => TERRAIN_LOOKUP[id]).join("")));
};

main();
