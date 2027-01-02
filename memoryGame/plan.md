## OBJECTIVE

- Improve Decison making.

## Rules

- All cards start face down.

- Each card has one matching pair.

- Players can flip two cards at a time.

- Matched cards remain visible.

- Unmatched cards flip back after a short delay.

- Already matched cards cannot be selected.

- The same card cannot be selected twice.

- No additional cards can be selected while checking a pair.

- The game ends when all pairs are matched.

- Grid size must be configurable.

---

## Step By Step Plan

Memory Game – Implementation Plan
Follow these steps one at a time. Complete each mini-step before moving to the next.

~~1. Initialise Setup~~

- Set up Raylib.
- Initialise window settings.
- Set target FPS.

~~2. Create Window~~

- Create the game window.
- Set window width and height.

~~3. Draw Grid~~

- Decide the number of rows and columns.
- Calculate grid dimensions.
- Calculate individual card dimensions.
- Draw the grid.

~~4. Fill Grid with Array of Cards~~

- Create an array to hold cards.
- Shuffle the cards.
- Decide the card data structure.
- Set up the card values.
- Make the grid size configurable.

5. Add Cards – Mini To-Do List
   Each phase focuses on one small task. Finish it before moving forward.

   ~~- Phase 1: Position Cards~~
   - Calculate each card's X position.
   - Calculate each card's Y position.
   - Draw cards at their calculated positions.

   ~~- Phase 2: Draw Cards~~
   - Draw all cards face down.
   - Verify all cards appear correctly.

   - Phase 3: Flip Cards
     - Detect mouse click.
     - Identify which card was clicked.
     - Change the card's state to face up.
     - Draw the card face up.

   - Phase 4: Select Two Cards
     - Store the first selected card.
     - Store the second selected card.
     - Stop accepting selections after two cards.

   - Phase 5: Check Matching
     - Compare the two selected cards.
     - Identify whether they match.
     - Keep matched cards face up.

   - Phase 6: Handle Unmatched Cards
     - Add a short delay.
     - Flip both unmatched cards face down.
     - Allow the next selection.

   - Phase 7: Prevent Invalid Selections
     - Prevent selecting matched cards.
     - Prevent selecting the same card twice.
     - Prevent selecting cards while checking a pair.

   - Phase 8: End Game
     - Check whether all pairs are matched.
     - End the game when all pairs are matched.
