const r = require("raylib");

const createCard = function (value) {
  return { value, isMatched: false, isFlipped: false };
};

const drawCard = function (card, x, y, width, height) {
  r.DrawRectangle(x, y, width, height, r.GRAY);

  r.DrawRectangleLines(x, y, width, height, r.WHITE);

  if (card.isFlipped || card.isMatched) {
    const text = String(card.value);
    const fontSize = 30;

    r.DrawText(text, x, y, fontSize, r.WHITE);
  }
};

const drawCards = function (cards, GRID) {
  const { X, Y, CELL_WIDTH, CELL_HEIGHT, ROWS, COLS } = GRID;

  for (let row = 0; row < ROWS; row++) {
    for (let coloumn = 0; coloumn < COLS; coloumn++) {
      const x = X + coloumn * CELL_WIDTH;
      const y = Y + row * CELL_HEIGHT;

      const index = row * COLS + coloumn;

      drawCard(cards[index], x, y, CELL_WIDTH, CELL_HEIGHT);
    }
  }
};

module.exports = { createCard, drawCards };
