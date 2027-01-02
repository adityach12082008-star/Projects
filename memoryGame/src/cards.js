const r = require("raylib");

const createCard = function (value) {
  return { value, isMatched: false, isFlipped: false, x: 0, y: 0 };
};

const drawCard = function (card, x, y, width, height) {
  r.DrawRectangle(x, y, width, height, r.GRAY);

  r.DrawRectangleLines(x, y, width, height, r.WHITE);

  if (card.isFlipped) {
    const text = String(card.value);
    const fontSize = 30;

    r.DrawText(text, x, y, fontSize, r.WHITE);
  }
};

const drawCards = function (cards, GRID) {
  const { CELL_WIDTH, CELL_HEIGHT } = GRID;

  for (let index = 0; index < cards.length; index++) {
    drawCard(cards[index], cards[index].x, cards[index].y, CELL_WIDTH, CELL_HEIGHT);
  }
};

module.exports = { createCard, drawCards };
