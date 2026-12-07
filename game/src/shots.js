/* shots.js — screenshot states for the dossier.
   ?shot=start     title screen over the untouched scene
   ?shot=play      the open scene: intro dialogue, all hotspots live
   ?shot=telescope ship on the horizon, telescope dialogue showing
   ?shot=lamp     lamp lit, beam sweeping, lamp dialogue showing
   ?shot=ending   chest open, farewell letter, "The End" screen
   The game is fully playable without any of these; they only preset a
   state so a screenshot can show it. */

function applyShot(state) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) return null;
  if (shot === 'start') {
    return 'start';
  }
  if (shot === 'play') {
    return 'play';
  }
  if (shot === 'telescope') {
    state.looked = true;
    say(LINES.telescopeFirst);
    return 'telescope';
  }
  if (shot === 'lamp') {
    state.looked = true;
    state.lampLit = true;
    markUsed('oil');
    say(LINES.lampLit);
    return 'lamp';
  }
  if (shot === 'ending') {
    state.looked = true;
    state.lampLit = true;
    state.chestOpen = true;
    markUsed('oil');
    markUsed('key');
    say(LINES.chestOpen);
    return 'ending';
  }
  return null;
}
