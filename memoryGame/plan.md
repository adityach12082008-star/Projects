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

1. Initialise Setup

- Set up Raylib.
- Initialise window settings.
- Set target FPS.

2. Create Window

- Create the game window.
- Set window width and height.
- Verify the window opens correctly.

3. Draw Grid

- Decide the number of rows and columns.
- Calculate grid dimensions.
- Calculate individual card dimensions.
- Draw the grid.

4. Fill Grid with Array of Cards

- Create an array to hold cards.
- Decide the card data structure.
- Set up the card values.
- Make the grid size configurable.

5. Add Cards

- Position cards inside the grid.
- Draw cards face down.
- Add card flipping.
- Display matched cards.
- Flip unmatched cards back after a delay.
- Prevent selecting matched cards.
- Prevent selecting the same card twice.
- Prevent additional selections while checking a pair.
- End the game when all pairs are matched.
