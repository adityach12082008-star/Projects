const createGrid = () => Array.from({ length: 10 }, () => Array.from({ length: 10 }, () => "🟩"));

const main = () => {
  const grid = createGrid();

  grid.forEach((row) => console.log(row.join("")));
};

main();
