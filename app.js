// Configure API endpoint - change this when deploying
const API_URL = "http://localhost:5000/api";

let cards = [];
let editingId = null;
let currentView = "list";

const viewList = document.getElementById("view-list");
const viewForm = document.getElementById("view-form");
const viewStats = document.getElementById("view-stats");

const tabList = document.getElementById("tab-list");
const tabForm = document.getElementById("tab-form");
const tabStats = document.getElementById("tab-stats");

const tbody = document.getElementById("cardsTbody");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("search");
const filterColor = document.getElementById("filterColor");
const newCardBtn = document.getElementById("newCardBtn");

const cardForm = document.getElementById("cardForm");
const formTitle = document.getElementById("formTitle");
const formError = document.getElementById("formError");

const cardIdInput = document.getElementById("cardId");
const nameInput = document.getElementById("name");
const setInput = document.getElementById("set");
const typeLineInput = document.getElementById("typeLine");
const manaValueInput = document.getElementById("manaValue");
const colorsInput = document.getElementById("colors");
const rarityInput = document.getElementById("rarity");
const quantityInput = document.getElementById("quantity");
const conditionInput = document.getElementById("condition");
const notesInput = document.getElementById("notes");

const cancelBtn = document.getElementById("cancelBtn");
const deleteBtn = document.getElementById("deleteBtn");

const statTotal = document.getElementById("statTotal");
const statAvgMv = document.getElementById("statAvgMv");
const statTopColor = document.getElementById("statTopColor");
const colorBars = document.getElementById("colorBars");
const rarityBreakdown = document.getElementById("rarityBreakdown");

// API Functions
async function fetchCards() {
  try {
    const response = await fetch(`${API_URL}/cards`);
    if (!response.ok) throw new Error('Failed to fetch cards');
    cards = await response.json();
    renderList();
  } catch (error) {
    console.error('Error fetching cards:', error);
    alert('Failed to load cards from server');
  }
}

async function createCard(cardData) {
  try {
    const response = await fetch(`${API_URL}/cards`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cardData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create card');
    }
    const newCard = await response.json();
    cards.unshift(newCard);
    renderList();
    return newCard;
  } catch (error) {
    console.error('Error creating card:', error);
    throw error;
  }
}

async function updateCardOnServer(id, cardData) {
  try {
    const response = await fetch(`${API_URL}/cards/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cardData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update card');
    }
    const updatedCard = await response.json();
    const idx = cards.findIndex(c => c.id === id);
    if (idx !== -1) {
      cards[idx] = updatedCard;
    }
    renderList();
    return updatedCard;
  } catch (error) {
    console.error('Error updating card:', error);
    throw error;
  }
}

async function deleteCardFromServer(id) {
  try {
    const response = await fetch(`${API_URL}/cards/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete card');
    cards = cards.filter(c => c.id !== id);
    renderList();
  } catch (error) {
    console.error('Error deleting card:', error);
    throw error;
  }
}

async function fetchStats() {
  try {
    const response = await fetch(`${API_URL}/stats`);
    if (!response.ok) throw new Error('Failed to fetch stats');
    const stats = await response.json();
    displayStats(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    alert('Failed to load statistics from server');
  }
}

function setActiveTab(tabEl) {
  [tabList, tabForm, tabStats].forEach(t => t.classList.remove("active"));
  tabEl.classList.add("active");
}

function showView(name) {
  currentView = name;

  viewList.classList.add("hidden");
  viewForm.classList.add("hidden");
  viewStats.classList.add("hidden");

  if (name === "list") {
    setActiveTab(tabList);
    viewList.classList.remove("hidden");
    fetchCards();
  } else if (name === "form") {
    setActiveTab(tabForm);
    viewForm.classList.remove("hidden");
  } else {
    setActiveTab(tabStats);
    viewStats.classList.remove("hidden");
    fetchStats();
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function colorLabel(c) {
  const map = { W: "W", U: "U", B: "B", R: "R", G: "G", C: "C", M: "M" };
  return map[c] || c;
}

function validateForm(data) {
  if (!data.name.trim()) return "Card Name is required.";
  if (!data.set.trim()) return "Set Code is required.";
  if (!data.typeLine.trim()) return "Type Line is required.";
  if (!data.colors) return "Colors is required.";
  if (!data.rarity) return "Rarity is required.";
  if (!data.condition) return "Condition is required.";

  if (!Number.isInteger(data.manaValue) || data.manaValue < 0 || data.manaValue > 20) {
    return "Mana Value must be an integer from 0 to 20.";
  }
  if (!Number.isInteger(data.quantity) || data.quantity < 1 || data.quantity > 99) {
    return "Quantity must be an integer from 1 to 99.";
  }

  return null;
}

function showError(msg) {
  formError.textContent = msg;
  formError.classList.remove("hidden");
}

function clearError() {
  formError.textContent = "";
  formError.classList.add("hidden");
}

function getFilteredCards() {
  const q = searchInput.value.trim().toLowerCase();
  const color = filterColor.value;

  return cards.filter(c => {
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.set.toLowerCase().includes(q) ||
      c.typeLine.toLowerCase().includes(q) ||
      c.rarity.toLowerCase().includes(q) ||
      c.colors.toLowerCase().includes(q);

    const matchesColor =
      !color ||
      (color === "M" ? c.colors === "M" : c.colors === color);

    return matchesSearch && matchesColor;
  });
}

function renderList() {
  const filtered = getFilteredCards();

  tbody.innerHTML = "";
  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  for (const c of filtered) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td><strong>${escapeHtml(c.name)}</strong></td>
      <td>${escapeHtml(c.set)}</td>
      <td>${escapeHtml(c.typeLine)}</td>
      <td class="center">${escapeHtml(c.manaValue)}</td>
      <td class="center">${escapeHtml(c.quantity)}</td>
      <td>${escapeHtml(colorLabel(c.colors))}</td>
      <td class="right">
        <button type="button" data-action="edit" data-id="${c.id}">Edit</button>
        <button type="button" class="danger" data-action="delete" data-id="${c.id}">Delete</button>
      </td>
    `;

    tbody.appendChild(tr);
  }
}

function resetForm() {
  editingId = null;
  cardIdInput.value = "";
  formTitle.textContent = "Add Card";
  deleteBtn.classList.add("hidden");
  cardForm.reset();
  clearError();
}

function loadFormForEdit(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;

  editingId = id;
  cardIdInput.value = id;
  formTitle.textContent = "Edit Card";
  deleteBtn.classList.remove("hidden");
  clearError();

  nameInput.value = card.name;
  setInput.value = card.set;
  typeLineInput.value = card.typeLine;
  manaValueInput.value = card.manaValue;
  colorsInput.value = card.colors;
  rarityInput.value = card.rarity;
  quantityInput.value = card.quantity;
  conditionInput.value = card.condition;
  notesInput.value = card.notes || "";
}

function displayStats(stats) {
  statTotal.textContent = String(stats.total);
  statAvgMv.textContent = stats.avgManaCost.toFixed(2);

  const colorCounts = stats.colorDistribution;

  let top = "—";
  let topCount = -1;
  for (const [k, v] of Object.entries(colorCounts)) {
    if (v > topCount) {
      topCount = v;
      top = k;
    }
  }
  statTopColor.textContent = stats.total === 0 ? "—" : `${top} (${topCount})`;

  colorBars.innerHTML = "";
  const max = Math.max(1, ...Object.values(colorCounts));
  for (const key of ["W","U","B","R","G","C","M"]) {
    const count = colorCounts[key] || 0;
    const pct = (count / max) * 100;

    const row = document.createElement("div");
    row.className = "barRow";
    row.innerHTML = `
      <div class="muted">${key}</div>
      <div class="barTrack"><div class="barFill" style="width:${pct}%;"></div></div>
      <div class="muted right">${count}</div>
    `;
    colorBars.appendChild(row);
  }

  const rarities = stats.rarityDistribution;
  rarityBreakdown.innerHTML = "";
  for (const r of Object.keys(rarities)) {
    const pill = document.createElement("div");
    pill.className = "pill";
    pill.textContent = `${r}: ${rarities[r]}`;
    rarityBreakdown.appendChild(pill);
  }
}

// Event Listeners
tabList.addEventListener("click", () => showView("list"));
tabForm.addEventListener("click", () => { resetForm(); showView("form"); });
tabStats.addEventListener("click", () => showView("stats"));

newCardBtn.addEventListener("click", () => {
  resetForm();
  showView("form");
});

searchInput.addEventListener("input", () => renderList());
filterColor.addEventListener("change", () => renderList());

tbody.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const action = btn.dataset.action;
  const id = Number(btn.dataset.id);
  if (!id) return;

  if (action === "edit") {
    loadFormForEdit(id);
    showView("form");
  }

  if (action === "delete") {
    const card = cards.find(c => c.id === id);
    const name = card ? card.name : "this card";
    const ok = confirm(`Delete "${name}"? This cannot be undone.`);
    if (ok) {
      try {
        await deleteCardFromServer(id);
      } catch (error) {
        alert('Failed to delete card');
      }
    }
  }
});

cancelBtn.addEventListener("click", () => {
  resetForm();
  showView("list");
});

deleteBtn.addEventListener("click", async () => {
  if (!editingId) return;
  const card = cards.find(c => c.id === editingId);
  const name = card ? card.name : "this card";
  const ok = confirm(`Delete "${name}"? This cannot be undone.`);
  if (!ok) return;

  try {
    await deleteCardFromServer(editingId);
    resetForm();
    showView("list");
  } catch (error) {
    alert('Failed to delete card');
  }
});

cardForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearError();

  const data = {
    name: nameInput.value,
    set: setInput.value,
    typeLine: typeLineInput.value,
    manaValue: Number(manaValueInput.value),
    colors: colorsInput.value,
    rarity: rarityInput.value,
    quantity: Number(quantityInput.value),
    condition: conditionInput.value,
    notes: notesInput.value.trim(),
  };

  const err = validateForm(data);
  if (err) {
    showError(err);
    return;
  }

  try {
    if (editingId) {
      await updateCardOnServer(editingId, data);
    } else {
      await createCard(data);
    }

    resetForm();
    showView("list");
  } catch (error) {
    showError(error.message || 'Failed to save card');
  }
});

// Initialize app by loading cards
fetchCards();
showView("list");
