/* story.js — every line Elias and the game say, in one place.
   The puzzle chain: look through the telescope, light the lamp with the
   oil can, then open the sea-chest with the brass key. */

const LINES = {
  intro: 'Forty years I kept this light. Tonight is my last watch.',
  telescopeFirst: 'There — a ship, riding low on the horizon! She needs the light, and the lamp is dark.',
  telescopeAgain: 'The ship holds her course. She is counting on us now.',
  lampDark: 'The lamp is cold and dark. It needs oil — I have a can in my pack.',
  lampWrongItem: 'The key will not light a lamp. It needs oil, and I have a can in my pack.',
  lampLit: 'There she burns! The beam sweeps out over the water. Now the chest — the key is in my pack.',
  lampAlready: 'The lamp burns steady and bright. The ships can see us.',
  chestDark: 'Too dark to work the lock. Light the lamp first, and we will see what we are doing.',
  chestLocked: 'Locked tight, and forty years of salt in the works. The brass key should fit.',
  chestWrongItem: 'Oil will not open a lock. The brass key is the thing for this chest.',
  chestOpen: 'My letter, safe all these years. Read it, friend — then the night is done.',
  idle: 'The sea keeps its own time. The lamp, the telescope, the chest — one thing at a time.',
  selectKey: 'The brass key. Heavy, warm from my pocket. It opens something here — the chest, I think.',
  selectOil: 'The oil can. Still half full, praise the tide. The lamp is thirsty.',
  deselect: 'Back in the pack, then.',
};

const HINTS = {
  start: 'Hint: try the brass telescope first.',
  looked: 'Hint: the lamp is dark — use the oil can on it.',
  lampLit: 'Hint: the chest is locked — use the brass key on it.',
  done: 'Hint: the letter is read. The night is done.',
};

const LETTER =
  '\u201CWhoever reads this \u2014 the light was never the lamp. It was the keeping of it. ' +
  'Keep it now, and mind the ships.\u201D \u2014 Elias';
