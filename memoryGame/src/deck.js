const r = require("raylib");

const createCard = function (value) {
  return { value, isMatched: false, isFlipped: false };
};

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
  };
};

module.exports = { createDeck };
