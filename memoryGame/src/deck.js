const r = require("raylib");
const { createCard } = require("./cards");

const createDeck = function (values) {
  const deck = values.flatMap((value) => [createCard(value), createCard(value)]);

  return {
    get: function () {
      return [...deck];
    },

    shuffle: function () {
      for (let index = deck.length - 1; index > 0; index--) {
        const randomIndex = r.GetRandomValue(0, index);

        [deck[index], deck[randomIndex]] = [deck[randomIndex], deck[index]];
      }
    },

    updatePositions: function (GRID) {
      const { X, Y, ROWS, COLS, CELL_HEIGHT, CELL_WIDTH } = GRID;

      for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
          const index = row * COLS + col;

          deck[index].x = X + col * CELL_WIDTH;
          deck[index].y = Y + row * CELL_HEIGHT;
        }
      }
    },
  };
};

module.exports = { createDeck };
