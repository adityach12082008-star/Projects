const createGrid = (size) => {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => "🟩"));
};

const generateRandom = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const createHouseGenerator = function (grid) {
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
        grid[row][col] = "🏠";
        grid[row + 1][col] = "🏠";
        grid[row][col + 1] = "🏠";
        grid[row + 1][col + 1] = "🏠";
      }
    },
  };
};

const createTreeGenerator = function (grid) {
  return {
    generatePoints: function (count) {
      let placed = 0;
      const points = [];

      while (placed < count) {
        const r = generateRandom(0, grid.length - 1);
        const c = generateRandom(0, grid.length - 1);

        if (grid[r][c] === "🟩") {
          points.push({ row: r, col: c });
          placed++;
        }
      }

      return points;
    },

    placeTreesOnGrid: function (grid, points) {
      for (const pos of points) {
        const { row, col } = pos;
        grid[row][col] = "🌲";
      }
    },
  };
};

const main = function () {
  const grid = createGrid(40);

  const houseGenerator = createHouseGenerator(grid);
  const houseLocations = houseGenerator.generatePoints(10);

  houseGenerator.placeHousesOnGrid(grid, houseLocations);

  const treeGenerator = createTreeGenerator(grid);
  const treeLocations = treeGenerator.generatePoints(100);

  treeGenerator.placeTreesOnGrid(grid, treeLocations);

  grid.forEach((row) => console.log(row.join("")));
};

main();
