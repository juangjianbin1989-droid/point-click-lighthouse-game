/* scene.js — the painted coastal scene, one original SVG.
   buildScene() returns the whole picture as markup; updateScene(state)
   flips the few parts that change as the story moves: the ship on the
   horizon, the lamp-room beam, the hanging lamp's glow, the chest lid. */

function buildScene() {
  return `
<svg viewBox="0 0 1280 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#131a3d"/>
      <stop offset="0.45" stop-color="#4a2d63"/>
      <stop offset="0.75" stop-color="#b4503f"/>
      <stop offset="1" stop-color="#e8863c"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c96a3a"/>
      <stop offset="0.25" stop-color="#5d3a5e"/>
      <stop offset="1" stop-color="#1c2447"/>
    </linearGradient>
    <linearGradient id="tower" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#e8ddc4"/>
      <stop offset="0.5" stop-color="#f7efdb"/>
      <stop offset="1" stop-color="#c9b184"/>
    </linearGradient>
    <linearGradient id="towerSide" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f2e8cf"/>
      <stop offset="1" stop-color="#d8c9a4"/>
    </linearGradient>
    <linearGradient id="beam" x1="1" y1="0" x2="0" y2="0">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffd66e" stop-opacity="0.9"/>
      <stop offset="0.6" stop-color="#ffb347" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#ffb347" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffd9a0" stop-opacity="0.95"/>
      <stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a3f5c"/>
      <stop offset="1" stop-color="#1e2238"/>
    </linearGradient>
  </defs>

  <!-- Dusk sky -->
  <rect x="0" y="0" width="1280" height="230" fill="url(#sky)"/>
  <g fill="#ffffff">
    <circle class="twinkle" cx="60" cy="30" r="1.8"/><circle class="twinkle slow" cx="150" cy="60" r="1.4"/>
    <circle class="twinkle" cx="240" cy="22" r="2"/><circle class="twinkle slow" cx="330" cy="70" r="1.3"/>
    <circle class="twinkle" cx="430" cy="34" r="1.7"/><circle class="twinkle slow" cx="520" cy="18" r="1.2"/>
    <circle class="twinkle" cx="620" cy="52" r="1.8"/><circle class="twinkle slow" cx="700" cy="26" r="1.4"/>
    <circle class="twinkle" cx="790" cy="44" r="1.3"/><circle class="twinkle slow" cx="980" cy="30" r="1.8"/>
    <circle class="twinkle" cx="1060" cy="62" r="1.4"/><circle class="twinkle slow" cx="1150" cy="24" r="2"/>
    <circle class="twinkle" cx="1220" cy="58" r="1.3"/><circle class="twinkle slow" cx="880" cy="16" r="1.2"/>
  </g>
  <!-- Low sun sinking into the sea -->
  <circle cx="300" cy="206" r="58" fill="url(#sunGlow)"/>
  <circle cx="300" cy="206" r="30" fill="#ffcf7d"/>
  <circle cx="300" cy="206" r="24" fill="#ffe3ae"/>
  <!-- Clouds, brushed pink by the sunset -->
  <g fill="#e8a08a" opacity="0.55">
    <ellipse cx="180" cy="90" rx="90" ry="12"/><ellipse cx="230" cy="102" rx="70" ry="10"/>
    <ellipse cx="1050" cy="80" rx="110" ry="13"/><ellipse cx="1120" cy="94" rx="80" ry="10"/>
    <ellipse cx="620" cy="120" rx="80" ry="9"/>
  </g>
  <!-- Gulls heading home -->
  <g class="gull" stroke="#2a2f4d" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M500 60 q8 -8 16 0 q8 -8 16 0"/>
    <path d="M560 84 q6 -6 12 0 q6 -6 12 0"/>
    <path d="M450 96 q6 -6 12 0 q6 -6 12 0"/>
  </g>

  <!-- Sea -->
  <rect x="0" y="205" width="1280" height="155" fill="url(#sea)"/>
  <g stroke="#f0a35e" stroke-width="2" opacity="0.5" fill="none">
    <path d="M0 226 h1280 M0 246 h1280 M0 268 h1280" stroke-opacity="0.35"/>
  </g>
  <g fill="none" stroke="#ffd9a0" stroke-width="2" opacity="0.45">
    <path class="wave" d="M-80 232 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"/>
    <path class="wave slow" d="M-80 258 q20 -7 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"/>
  </g>
  <!-- Sun's road on the water -->
  <g fill="#ffcf7d" opacity="0.35">
    <rect x="270" y="212" width="60" height="4" rx="2"/><rect x="255" y="224" width="90" height="4" rx="2"/>
    <rect x="240" y="238" width="120" height="4" rx="2"/><rect x="228" y="254" width="144" height="4" rx="2"/>
  </g>

  <!-- The ship on the horizon: hidden until the telescope is used -->
  <g id="ship" opacity="0" style="transition: opacity 1.2s ease">
    <path d="M400 196 h96 l-10 16 h-76 Z" fill="#241f38"/>
    <rect x="438" y="168" width="5" height="30" fill="#241f38"/>
    <path d="M445 172 L474 196 L445 196 Z" fill="#f3e6c8"/>
    <path d="M440 176 L418 196 L440 196 Z" fill="#e8d5a8"/>
    <circle cx="452" cy="188" r="2" fill="#ffd66e"/>
  </g>

  <!-- Rocky headland -->
  <path d="M0 360 L0 320 L120 300 L260 318 L330 306 L420 322 L520 312 L640 326 L1280 312 L1280 360 Z" fill="url(#rock)"/>
  <path d="M0 340 L200 330 L420 342 L700 332 L1000 344 L1280 334 L1280 360 L0 360 Z" fill="#171b31"/>
  <g fill="#2c3152">
    <ellipse cx="90" cy="330" rx="46" ry="14"/><ellipse cx="240" cy="338" rx="60" ry="12"/>
    <ellipse cx="560" cy="336" rx="70" ry="12"/><ellipse cx="1150" cy="330" rx="80" ry="14"/>
  </g>

  <!-- Brass telescope on its tripod, on the cliff edge -->
  <g id="telescope-art">
    <path d="M120 336 L150 246 M182 336 L150 246 M150 336 L150 250" stroke="#4a2f16" stroke-width="6" stroke-linecap="round"/>
    <circle cx="150" cy="246" r="7" fill="#7a5410"/>
    <g transform="rotate(-38 150 240)">
      <rect x="118" y="230" width="72" height="18" rx="8" fill="#d9a441" stroke="#7a5410" stroke-width="2"/>
      <rect x="182" y="226" width="16" height="26" rx="4" fill="#9fd8e8" stroke="#7a5410" stroke-width="2"/>
      <rect x="112" y="232" width="10" height="14" rx="3" fill="#8a5a1e"/>
    </g>
  </g>

  <!-- Sea chest at the lighthouse door -->
  <g id="chest-art">
    <g id="chest-lid" style="transition: transform 0.8s ease; transform-box: fill-box; transform-origin: 0% 100%">
      <path d="M652 302 a36 24 0 0 1 72 0 Z" fill="#8a5a2b" stroke="#3d2410" stroke-width="2"/>
      <rect x="684" y="292" width="8" height="12" fill="#d9a441" stroke="#7a5410" stroke-width="1.5"/>
    </g>
    <path d="M652 302 h72 v30 a6 6 0 0 1 -6 6 h-60 a6 6 0 0 1 -6 -6 Z" fill="#6b4423" stroke="#3d2410" stroke-width="2"/>
    <rect x="684" y="302" width="8" height="12" rx="2" fill="#d9a441" stroke="#7a5410" stroke-width="1.5"/>
    <circle cx="688" cy="308" r="2.4" fill="#3d2410"/>
    <g id="chest-glow" opacity="0" style="transition: opacity 1s ease">
      <ellipse cx="688" cy="300" rx="26" ry="12" fill="#ffd66e" opacity="0.85"/>
      <rect x="668" y="286" width="40" height="14" rx="3" fill="#f7efdb" stroke="#d9a441" stroke-width="1.5" transform="rotate(-6 688 293)"/>
      <rect x="672" y="290" width="32" height="2" fill="#b8a888"/>
      <rect x="672" y="294" width="26" height="2" fill="#b8a888"/>
    </g>
  </g>

  <!-- Elias, the old keeper, by the door -->
  <g id="elias">
    <ellipse cx="778" cy="352" rx="26" ry="6" fill="#000" opacity="0.35"/>
    <!-- legs and boots -->
    <path d="M766 322 h10 v28 h-12 Z M784 322 h10 v28 h-12 Z" fill="#1a2036"/>
    <ellipse cx="770" cy="352" rx="8" ry="4" fill="#10142a"/><ellipse cx="790" cy="352" rx="8" ry="4" fill="#10142a"/>
    <!-- long navy coat -->
    <path d="M758 268 q20 -10 40 0 l6 58 q-26 8 -52 0 Z" fill="#232c4d" stroke="#141a33" stroke-width="2"/>
    <path d="M758 268 q20 -10 40 0 l2 12 q-22 8 -44 0 Z" fill="#2e3a63"/>
    <rect x="776" y="282" width="4" height="40" fill="#d9a441" opacity="0.8"/>
    <circle cx="778" cy="292" r="2" fill="#d9a441"/><circle cx="778" cy="306" r="2" fill="#d9a441"/>
    <!-- arms: one at his side, one resting on his cane -->
    <path d="M760 274 q-8 22 -2 44" stroke="#232c4d" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M796 274 q10 18 6 40" stroke="#232c4d" stroke-width="9" stroke-linecap="round" fill="none"/>
    <circle cx="759" cy="320" r="5" fill="#e8b98a"/>
    <circle cx="802" cy="316" r="5" fill="#e8b98a"/>
    <!-- cane -->
    <path d="M804 300 L812 352" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/>
    <circle cx="804" cy="298" r="5" fill="#d9a441"/>
    <!-- head, white beard, flat cap -->
    <circle cx="778" cy="254" r="14" fill="#e8b98a"/>
    <path d="M766 258 q2 16 12 16 q10 0 12 -16 q-4 10 -12 10 q-8 0 -12 -10" fill="#f2f2ea"/>
    <path d="M764 246 a14 14 0 0 1 28 0 l-2 2 h-24 Z" fill="#2c3550"/>
    <rect x="762" y="244" width="32" height="5" rx="2.5" fill="#232c4d"/>
    <circle cx="772" cy="254" r="1.8" fill="#1a2036"/><circle cx="784" cy="254" r="1.8" fill="#1a2036"/>
  </g>

  <!-- The lighthouse -->
  <g id="lighthouse">
    <!-- tower: cream with two red bands -->
    <path d="M852 108 L928 108 L946 360 L834 360 Z" fill="url(#towerSide)" stroke="#b8a888" stroke-width="2"/>
    <path d="M848 168 L932 168 L936 214 L844 214 Z" fill="#b8452e" opacity="0.92"/>
    <path d="M840 268 L940 268 L944 314 L836 314 Z" fill="#b8452e" opacity="0.92"/>
    <!-- gallery -->
    <rect x="838" y="100" width="104" height="10" rx="3" fill="#3a3f5c"/>
    <g stroke="#3a3f5c" stroke-width="3">
      <path d="M842 100 v-16 M858 100 v-16 M874 100 v-16 M890 100 v-16 M906 100 v-16 M922 100 v-16 M938 100 v-16"/>
      <path d="M840 84 h100"/>
    </g>
    <!-- lamp room -->
    <rect x="862" y="56" width="56" height="30" fill="#2c3550"/>
    <g id="tower-light">
      <rect x="866" y="60" width="48" height="22" fill="#ffd66e" opacity="0.25"/>
      <circle cx="890" cy="71" r="7" fill="#ffe9a8" opacity="0.5"/>
    </g>
    <path d="M862 60 h56 M866 82 h48" stroke="#d9a441" stroke-width="1.5" opacity="0.7"/>
    <!-- roof -->
    <path d="M856 56 L890 34 L924 56 Z" fill="#b8452e" stroke="#6e2413" stroke-width="2"/>
    <circle cx="890" cy="32" r="4" fill="#d9a441"/>
    <!-- the beam: only when the lamp is lit -->
    <g id="lamp-beam" opacity="0" style="transition: opacity 1s ease">
      <g class="beam-sweep">
        <polygon points="886,72 120,30 120,118" fill="url(#beam)"/>
        <ellipse cx="890" cy="71" rx="120" ry="46" fill="url(#lampGlow)"/>
      </g>
    </g>
    <!-- door -->
    <path d="M866 360 v-52 a14 14 0 0 1 28 0 v52 Z" fill="#4a2f16" stroke="#2c1c0a" stroke-width="2"/>
    <circle cx="890" cy="334" r="3" fill="#d9a441"/>
    <!-- hanging oil lamp on its post, left of the door -->
    <g id="hanging-lamp">
      <path d="M846 196 h-22" stroke="#4a2f16" stroke-width="5" stroke-linecap="round"/>
      <path d="M824 196 v14" stroke="#4a2f16" stroke-width="3"/>
      <ellipse id="lamp-halo" cx="824" cy="222" rx="34" ry="30" fill="url(#lampGlow)" opacity="0" style="transition: opacity 1s ease"/>
      <path d="M818 210 h12 l3 6 h-18 Z" fill="#8a5a1e"/>
      <rect x="816" y="216" width="16" height="20" rx="4" fill="#f7c948" stroke="#7a5410" stroke-width="2"/>
      <path id="lamp-flame" class="lamp-flame" d="M824 220 q4 -6 0 -10 q-4 4 0 10" fill="#ffdf6b" opacity="0"/>
      <rect x="812" y="236" width="24" height="4" rx="2" fill="#8a5a1e"/>
    </g>
  </g>

  <!-- Foreground rocks framing the scene -->
  <path d="M0 360 L0 344 L60 330 L130 344 L180 336 L150 360 Z" fill="#141829"/>
  <path d="M1120 360 L1160 334 L1240 342 L1280 332 L1280 360 Z" fill="#141829"/>
  <g fill="#3f6b4a" opacity="0.8">
    <path d="M40 348 q4 -12 8 0 q4 -12 8 0 Z"/><path d="M1180 350 q4 -12 8 0 q4 -12 8 0 Z"/>
  </g>
</svg>`;
}

/* Flip the scene's moving parts to match the game state. */
function updateScene(state) {
  const ship = document.getElementById('ship');
  const beam = document.getElementById('lamp-beam');
  const halo = document.getElementById('lamp-halo');
  const flame = document.getElementById('lamp-flame');
  const towerLight = document.getElementById('tower-light');
  const lid = document.getElementById('chest-lid');
  const chestGlow = document.getElementById('chest-glow');
  if (ship) ship.setAttribute('opacity', state.looked ? '1' : '0');
  if (beam) beam.setAttribute('opacity', state.lampLit ? '1' : '0');
  if (halo) halo.setAttribute('opacity', state.lampLit ? '1' : '0');
  if (flame) flame.setAttribute('opacity', state.lampLit ? '1' : '0');
  if (towerLight) towerLight.style.opacity = state.lampLit ? '1' : '0.4';
  if (lid) lid.style.transform = state.chestOpen ? 'rotate(-72deg)' : 'rotate(0deg)';
  if (chestGlow) chestGlow.setAttribute('opacity', state.chestOpen ? '1' : '0');
}
