const createGrid = ({ WIDTH, HEIGHT }, cellSize) => {
  const width = WIDTH / cellSize;
  const height = HEIGHT / cellSize;
  const cells = Array.from({ length: height }, () => Array.from({ length: width }, () => 0));

  return { width, height, cells };
};

module.exports = { createGrid };
