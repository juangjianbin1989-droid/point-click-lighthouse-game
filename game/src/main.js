/* main.js — The Lighthouse Keeper's Last Night.
   State machine, hotspot rules, dialogue, keyboard play, tiny WebAudio
   chimes and the stage scaling. The scene itself lives in scene.js, the
   words in story.js, the pack in inventory.js. */

const state = {
  started: false,
  looked: false,
  lampLit: false,
  chestOpen: false,
};

const dialogueText = document.getElementById('dialogue-text');
const dialogueSpeaker = document.getElementById('dialogue-speaker');
const hintLine = document.getElementById('hint');
const titleScreen = document.getElementById('title-screen');
const endingScreen = document.getElementById('ending-screen');
const letterText = document.getElementById('letter-text');

/* --- Dialogue and hints --- */
function say(line, speaker) {
  dialogueText.textContent = line;
  dialogueSpeaker.textContent = speaker || 'Elias';
}

function refreshHint() {
  if (state.chestOpen) hintLine.textContent = HINTS.done;
  else if (state.lampLit) hintLine.textContent = HINTS.lampLit;
  else if (state.looked) hintLine.textContent = HINTS.looked;
  else hintLine.textContent = HINTS.start;
}

/* --- Tiny WebAudio chimes: no sound files, nothing fetched --- */
let audioContext = null;
function chime(notes, gap) {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    notes.forEach((frequency, i) => {
      const tone = audioContext.createOscillator();
      const gain = audioContext.createGain();
      tone.type = 'sine';
      tone.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now + i * gap);
      gain.gain.exponentialRampToValueAtTime(0.12, now + i * gap + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * gap + 0.35);
      tone.connect(gain).connect(audioContext.destination);
      tone.start(now + i * gap);
      tone.stop(now + i * gap + 0.4);
    });
  } catch (err) {
    /* Sound is garnish; a browser without audio still plays. */
  }
}
const blip = () => chime([660], 0);
const success = () => chime([523, 659, 784], 0.12);
const fanfare = () => chime([523, 659, 784, 1047], 0.14);

/* --- The three hotspots --- */
function useTelescope() {
  if (!state.looked) {
    state.looked = true;
    say(LINES.telescopeFirst);
    success();
  } else {
    say(LINES.telescopeAgain);
    blip();
  }
  updateScene(state);
  refreshHint();
}

function useLamp() {
  if (state.lampLit) {
    say(LINES.lampAlready);
    blip();
    return;
  }
  if (inventory.selected === 'oil') {
    state.lampLit = true;
    markUsed('oil');
    say(LINES.lampLit);
    success();
  } else if (inventory.selected === 'key') {
    say(LINES.lampWrongItem);
    blip();
  } else {
    say(LINES.lampDark);
    blip();
  }
  updateScene(state);
  refreshHint();
}

function useChest() {
  if (state.chestOpen) {
    say(LINES.chestOpen);
    blip();
    return;
  }
  if (!state.lampLit) {
    say(LINES.chestDark);
    blip();
    return;
  }
  if (inventory.selected === 'key') {
    state.chestOpen = true;
    markUsed('key');
    say(LINES.chestOpen);
    fanfare();
    updateScene(state);
    refreshHint();
    window.setTimeout(showEnding, 900);
  } else if (inventory.selected === 'oil') {
    say(LINES.chestWrongItem);
    blip();
  } else {
    say(LINES.chestLocked);
    blip();
  }
}

const HOTSPOTS = { telescope: useTelescope, lamp: useLamp, chest: useChest };

function useHotspot(name) {
  if (!state.started || state.chestOpen) return;
  HOTSPOTS[name]();
}

for (const button of document.querySelectorAll('.hotspot')) {
  button.addEventListener('click', () => useHotspot(button.dataset.hotspot));
}

/* Clicking the empty scene gets an idle line, so every click answers. */
document.getElementById('scene').addEventListener('click', () => {
  if (state.started && !state.chestOpen) say(LINES.idle);
});

/* --- Inventory clicks --- */
for (const button of document.querySelectorAll('.item')) {
  button.addEventListener('click', () => {
    if (!state.started || state.chestOpen) return;
    const line = selectItem(button.dataset.item);
    if (line) say(line);
    blip();
  });
}

/* --- Title, ending, restart --- */
function begin() {
  state.started = true;
  titleScreen.hidden = true;
  say(LINES.intro);
  blip();
}

function showEnding() {
  letterText.textContent = LETTER;
  endingScreen.hidden = false;
}

function restart() {
  state.started = false;
  state.looked = false;
  state.lampLit = false;
  state.chestOpen = false;
  resetInventory();
  updateScene(state);
  refreshHint();
  endingScreen.hidden = true;
  titleScreen.hidden = false;
  say(LINES.intro);
}

document.getElementById('begin').addEventListener('click', begin);
document.getElementById('play-again').addEventListener('click', restart);
document.getElementById('restart').addEventListener('click', restart);

/* --- Keyboard play: 1/2 select, Tab + Enter use, R restart --- */
const HOTSPOT_ORDER = ['telescope', 'lamp', 'chest'];
document.addEventListener('keydown', (event) => {
  if (event.key === '1' || event.key === '2') {
    if (!state.started || state.chestOpen) return;
    const line = selectItem(event.key === '1' ? 'key' : 'oil');
    if (line) say(line);
    return;
  }
  if (event.key === 'r' || event.key === 'R') {
    restart();
    return;
  }
  if (event.key === 'Enter' && !state.started && !titleScreen.hidden) {
    begin();
  }
});

/* --- Stage scaling: the 1280 x 480 frame fits any desktop window --- */
function fitStage() {
  const stage = document.getElementById('stage');
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 480, 1.6);
  stage.style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fitStage);
fitStage();

/* --- Boot: paint the scene, then apply any screenshot state --- */
document.getElementById('scene').innerHTML = buildScene();
updateScene(state);
renderInventory();
refreshHint();
const shot = applyShot(state);
if (shot === 'ending') {
  state.started = true;
  titleScreen.hidden = true;
  updateScene(state);
  refreshHint();
  showEnding();
} else if (shot && shot !== 'start') {
  state.started = true;
  titleScreen.hidden = true;
  updateScene(state);
  refreshHint();
}
