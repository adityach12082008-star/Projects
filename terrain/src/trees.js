const { generateRandom } = require("./math");

const createTreeGenerator = function (TERRAIN, grid) {
  return {
    placeTrees: function (count) {
      const maxAttempts = 1000;
      let attempts = 0;
      let placed = 0;

      while (placed < count && attempts < maxAttempts) {
        const row = generateRandom(0, grid.length - 1);
        const col = generateRandom(0, grid.length - 1);

        if (grid[row][col] === TERRAIN.GRASS.id) {
          grid[row][col] = TERRAIN.TREE.id;
          placed++;
        }
        attempts++;
      }
    },
  };
};

module.exports = { createTreeGenerator };
