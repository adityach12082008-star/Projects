const generateRandom = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const createHouseGenerator = function (TERRAIN, grid) {
  return {
    placeHouses: function (count) {
      const maxAttempts = 1000;
      let attempts = 0;
      let placed = 0;

      while (placed < count && attempts < maxAttempts) {
        attempts++;

        const row = generateRandom(0, grid.length - 2);
        const col = generateRandom(0, grid.length - 2);

        const canPlace =
          grid[row][col] === TERRAIN.GRASS.id &&
          grid[row + 1][col] === TERRAIN.GRASS.id &&
          grid[row][col + 1] === TERRAIN.GRASS.id &&
          grid[row + 1][col + 1] === TERRAIN.GRASS.id;

        if (canPlace) {
          grid[row][col] = TERRAIN.HOUSE.id;
          grid[row + 1][col] = TERRAIN.HOUSE.id;
          grid[row][col + 1] = TERRAIN.HOUSE.id;
          grid[row + 1][col + 1] = TERRAIN.HOUSE.id;

          placed++;
        }
      }
    },
  };
};

module.exports = { createHouseGenerator };
