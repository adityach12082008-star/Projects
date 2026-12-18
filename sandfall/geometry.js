const isInBounds = (length, row, col) => {
  return col >= 0 && col < length && row >= 0 && row < length;
};

module.exports = { isInBounds };
