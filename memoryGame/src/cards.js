const r = require("raylib");

const createCard = function (value) {
  return { value, isMatched: false, isFlipped: false, x: 0, y: 0 };
};

const drawCard = function (card, width, height) {
  const { x, y, value, isFlipped } = card;

  r.DrawRectangle(x, y, width, height, r.GRAY);
  r.DrawRectangleLines(x, y, width, height, r.WHITE);

  if (isFlipped) {
    const fontSize = 30;
    r.DrawText(String(value), x, y, fontSize, r.WHITE);
  }
};

const drawCards = function (cards, GRID) {
  const { CELL_WIDTH, CELL_HEIGHT } = GRID;

  cards.forEach((card) => drawCard(card, CELL_WIDTH, CELL_HEIGHT));
};

module.exports = { createCard, drawCards };
