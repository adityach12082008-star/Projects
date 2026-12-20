const createGrid = (TERRAIN, size) => {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => TERRAIN.GRASS.id));
};

const generateRandom = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const createHouseGenerator = function (TERRAIN, grid) {
  return {
    generatePoints: function (count) {
      const points = [];

      for (let i = 0; i < count; i++) {
        let r = generateRandom(1, grid.length - 2);
        let c = generateRandom(1, grid.length - 2);

        points.push({ row: r, col: c });
      }

      return points;
    },

    placeHousesOnGrid: function (grid, points) {
      for (const pos of points) {
        const { row, col } = pos;
        grid[row][col] = TERRAIN.HOUSE.id;
        grid[row + 1][col] = TERRAIN.HOUSE.id;
        grid[row][col + 1] = TERRAIN.HOUSE.id;
        grid[row + 1][col + 1] = TERRAIN.HOUSE.id;
      }
    },
  };
};

const createTreeGenerator = function (TERRAIN, grid) {
  return {
    generatePoints: function (count) {
      let placed = 0;
      const points = [];

      while (placed < count) {
        const r = generateRandom(0, grid.length - 1);
        const c = generateRandom(0, grid.length - 1);

        if (grid[r][c] === TERRAIN.GRASS.id) {
          points.push({ row: r, col: c });
          placed++;
        }
      }

      return points;
    },

    placeTreesOnGrid: function (grid, points) {
      for (const pos of points) {
        const { row, col } = pos;
        grid[row][col] = TERRAIN.TREE.id;
      }
    },
  };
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

  const grid = createGrid(TERRAIN, 40);

  const houseGenerator = createHouseGenerator(TERRAIN, grid);
  const houseLocations = houseGenerator.generatePoints(10);

  houseGenerator.placeHousesOnGrid(grid, houseLocations);

  const treeGenerator = createTreeGenerator(TERRAIN, grid);
  const treeLocations = treeGenerator.generatePoints(100);

  treeGenerator.placeTreesOnGrid(grid, treeLocations);

  grid.forEach((row) => console.log(row.map((id) => TERRAIN_LOOKUP[id]).join("")));
};

main();
