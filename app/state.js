/* state.js — memuat & menyimpan data, dan semua perhitungan angka.
   Data tinggal di localStorage bila tersedia; tanpanya situs tetap
   berjalan dari data awal (SEED) dan perubahan hanya berlaku sesi itu. */
var STORE_KEY = "rtw-budget-v1";

function deepCopy(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    var raw = window.localStorage.getItem(STORE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.goals)) {
        return parsed;
      }
    }
  } catch (e) { /* localStorage tidak tersedia — pakai data awal */ }
  return deepCopy(SEED);
}

function saveState(state) {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    return false;
  }
}

function resetState() {
  try { window.localStorage.removeItem(STORE_KEY); } catch (e) {}
  return deepCopy(SEED);
}

var state = loadState();

function categoryById(id) {
  for (var i = 0; i < state.categories.length; i++) {
    if (state.categories[i].id === id) return state.categories[i];
  }
  return null;
}

function totalIncome() {
  return state.transactions.reduce(function (sum, t) {
    return t.type === "income" ? sum + t.amount : sum;
  }, 0);
}

function totalExpense() {
  return state.transactions.reduce(function (sum, t) {
    return t.type === "expense" ? sum + t.amount : sum;
  }, 0);
}

function spentByCategory() {
  var spent = {};
  state.categories.forEach(function (c) { spent[c.id] = 0; });
  state.transactions.forEach(function (t) {
    if (t.type === "expense" && t.category && spent[t.category] !== undefined) {
      spent[t.category] += t.amount;
    }
  });
  return spent;
}

function totalBudget() {
  return state.categories.reduce(function (sum, c) { return sum + c.budget; }, 0);
}

function remainingBudget() {
  return totalBudget() - totalExpense();
}

function daysLeft() {
  return Math.max(1, state.daysInMonth - state.today);
}

function formatRp(n) {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function formatDate(iso) {
  var parts = iso.split("-");
  var months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  return parseInt(parts[2], 10) + " " + months[parseInt(parts[1], 10) - 1];
}

function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

function newId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000);
}
