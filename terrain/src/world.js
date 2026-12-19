const createGrid = (size) => {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => "🟩"));
};

const generateRandom = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const generateHouseQuad = function (grid) {
  const length = grid.length;

  return {
    generatePoints: function () {
      const points = [];

      for (let i = 0; i < 5; i++) {
        let row = generateRandom(0, length - 2);
        let col = generateRandom(0, length - 2);

        points.push({ r: row, c: col });
      }

      return points;
    },

    placeHouses: function (grid, points) {
      for (const pos of points) {
        grid[pos.r][pos.c] = "🏠";
        grid[pos.r + 1][pos.c] = "🏠";
        grid[pos.r][pos.c + 1] = "🏠";
        grid[pos.r + 1][pos.c + 1] = "🏠";
      }

      return grid;
    },
  };
};

const main = function () {
  let grid = createGrid(30);

  const houses = generateHouseQuad(grid);
  const points = houses.generatePoints();

  grid = houses.placeHouses(grid, points);

  grid.forEach((row) => console.log(row.join("")));
};

main();
