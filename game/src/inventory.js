/* inventory.js — the pack: two objects, one selected at a time.
   Selecting is a click (or keys 1 and 2); using is a click on a hotspot
   while an object is selected. */

const inventory = {
  selected: null, // 'key' | 'oil' | null
  used: { key: false, oil: false },
};

function inventoryButton(item) {
  return document.getElementById(item === 'key' ? 'item-key' : 'item-oil');
}

function renderInventory() {
  for (const item of ['key', 'oil']) {
    const button = inventoryButton(item);
    button.classList.toggle('selected', inventory.selected === item);
    button.classList.toggle('used', inventory.used[item]);
    button.setAttribute('aria-pressed', inventory.selected === item ? 'true' : 'false');
  }
}

/* Toggle-select an object; returns the line Elias says about it. */
function selectItem(item) {
  if (inventory.used[item]) return null;
  inventory.selected = inventory.selected === item ? null : item;
  renderInventory();
  if (inventory.selected === 'key') return LINES.selectKey;
  if (inventory.selected === 'oil') return LINES.selectOil;
  return LINES.deselect;
}

function markUsed(item) {
  inventory.used[item] = true;
  if (inventory.selected === item) inventory.selected = null;
  renderInventory();
}

function resetInventory() {
  inventory.selected = null;
  inventory.used = { key: false, oil: false };
  renderInventory();
}
