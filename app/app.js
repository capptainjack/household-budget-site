/* app.js — router hash dan semua tampilan.
   Satu file, satu tugas: mengubah state menjadi halaman yang bisa dipakai,
   dan mengubah klik/form kembali menjadi perubahan state. */
var editingTxId = null;

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function showView(name) {
  var views = ["dashboard", "transaksi", "anggaran", "laporan", "goals", "kalkulator"];
  views.forEach(function (v) {
    var el = document.getElementById("view-" + v);
    if (el) el.hidden = (v !== name);
  });
  document.querySelectorAll(".mainnav a").forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("data-nav") === name);
  });
  window.scrollTo(0, 0);
}

function route() {
  var name = (window.location.hash || "#/dashboard").replace("#/", "");
  if (["dashboard", "transaksi", "anggaran", "laporan", "goals", "kalkulator"].indexOf(name) < 0) {
    name = "dashboard";
  }
  showView(name);
  renderAll();
}

/* ---------- Dasbor ---------- */
function renderDashboard() {
  var income = totalIncome(), expense = totalExpense();
  var left = income - expense;
  document.getElementById("days-left").textContent = daysLeft() + " hari";
  document.getElementById("stat-grid").innerHTML =
    statCard("Pemasukan", formatRp(income), "Gaji + usaha katering", "") +
    statCard("Pengeluaran", formatRp(expense), "35 transaksi tercatat", "warn") +
    statCard("Sisa", formatRp(left), "Pemasukan dikurangi pengeluaran", "good") +
    statCard("Ditabung", formatRp(state.savedThisMonth), "Bulan ini, ke 3 target", "good");

  var spent = spentByCategory();
  document.getElementById("donut").innerHTML = donutSVG(spent, expense);
  document.getElementById("donut-legend").innerHTML = state.categories.map(function (c) {
    var s = spent[c.id] || 0;
    return '<li><button type="button" data-cat="' + c.id + '"><span class="swatch" style="background:' +
      c.color + '"></span>' + c.name + ' — <strong>' + formatRp(s) + '</strong> (' + pct(s, expense) + '%)</button></li>';
  }).join("");
  document.querySelectorAll("#donut-legend button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.getElementById("tx-filter-cat").value = b.getAttribute("data-cat");
      window.location.hash = "#/transaksi";
    });
  });

  var urgent = state.categories.map(function (c) {
    return { cat: c, spent: spent[c.id] || 0, p: pct(spent[c.id] || 0, c.budget) };
  }).sort(function (a, b) { return b.p - a.p; }).slice(0, 3);
  document.getElementById("urgent-budgets").innerHTML = urgent.map(function (u) {
    var badge = u.p >= 100 ? '<span class="badge over">Melebihi anggaran</span>'
      : u.p >= 90 ? '<span class="badge near">Hampir habis</span>' : "";
    return '<div class="budget-row"><div class="budget-head"><strong>' + u.cat.name + '</strong>' +
      '<span>' + formatRp(u.spent) + ' dari ' + formatRp(u.cat.budget) + ' · ' + u.p + '%</span></div>' +
      barHTML(u.p, u.p >= 100 ? "over" : u.p >= 90 ? "near" : "") +
      '<p class="hint" style="margin:6px 0 0">' + badge + ' Sisa ' + formatRp(Math.max(0, u.cat.budget - u.spent)) + ' untuk 2 hari terakhir.</p></div>';
  }).join("");

  var recent = state.transactions.slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  }).slice(0, 5);
  document.getElementById("recent-list").innerHTML = recent.map(txRowHTML).join("");
}

function statCard(label, value, note, cls) {
  return '<div class="stat ' + cls + '"><small>' + label + '</small><strong>' + value +
    '</strong><span>' + note + '</span></div>';
}

/* ---------- Transaksi ---------- */
function txRowHTML(t) {
  var cat = t.category ? categoryById(t.category) : null;
  var sign = t.type === "income" ? "+" : "−";
  return '<div class="tx-item"><span class="tx-date">' + formatDate(t.date) + '</span>' +
    '<span class="tx-desc"><strong>' + esc(t.desc) + '</strong><small>' +
    (cat ? cat.name : "Pemasukan") + '</small></span>' +
    '<span class="tx-amount ' + (t.type === "income" ? "in" : "out") + '">' + sign + formatRp(t.amount) + '</span>' +
    '<span class="tx-actions"><button class="btn btn-small" type="button" data-edit="' + t.id + '">Ubah</button>' +
    '<button class="btn btn-small btn-danger" type="button" data-del="' + t.id + '">Hapus</button></span></div>';
}

function renderTransactions() {
  var q = document.getElementById("tx-search").value.trim().toLowerCase();
  var cat = document.getElementById("tx-filter-cat").value;
  var type = document.getElementById("tx-filter-type").value;
  var list = state.transactions.filter(function (t) {
    if (cat && t.category !== cat) return false;
    if (type && t.type !== type) return false;
    if (q && t.desc.toLowerCase().indexOf(q) < 0) return false;
    return true;
  }).sort(function (a, b) { return b.date.localeCompare(a.date); });
  document.getElementById("tx-count").textContent = list.length + " dari " +
    state.transactions.length + " transaksi ditampilkan · total pengeluaran yang tampil: " +
    formatRp(list.reduce(function (s, t) { return t.type === "expense" ? s + t.amount : s; }, 0));
  document.getElementById("tx-list").innerHTML = list.length ? list.map(txRowHTML).join("")
    : '<p class="empty">Tidak ada transaksi yang cocok. Ubah pencarian atau filter.</p>';
  document.querySelectorAll("#tx-list [data-edit]").forEach(function (b) {
    b.addEventListener("click", function () { startEditTx(b.getAttribute("data-edit")); });
  });
  document.querySelectorAll("#tx-list [data-del]").forEach(function (b) {
    b.addEventListener("click", function () { deleteTx(b.getAttribute("data-del")); });
  });
}

function startEditTx(id) {
  var t = state.transactions.find(function (x) { return x.id === id; });
  if (!t) return;
  editingTxId = id;
  document.getElementById("tx-form-title").textContent = "Ubah transaksi";
  document.getElementById("tx-date").value = t.date;
  document.getElementById("tx-desc").value = t.desc;
  document.getElementById("tx-category").value = t.category || "belanja";
  document.getElementById("tx-amount").value = t.amount;
  document.getElementById("tx-type").value = t.type;
  document.getElementById("tx-submit").textContent = "Simpan perubahan";
  document.getElementById("tx-cancel").hidden = false;
  document.getElementById("tx-form").scrollIntoView({ behavior: "smooth" });
}

function deleteTx(id) {
  var t = state.transactions.find(function (x) { return x.id === id; });
  if (!t) return;
  if (!window.confirm("Hapus transaksi “" + t.desc + "” (" + formatRp(t.amount) + ")?")) return;
  state.transactions = state.transactions.filter(function (x) { return x.id !== id; });
  saveState(state);
  renderAll();
}

function bindTxForm() {
  document.getElementById("tx-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var desc = document.getElementById("tx-desc").value.trim();
    var amount = parseInt(document.getElementById("tx-amount").value, 10);
    var type = document.getElementById("tx-type").value;
    var msg = document.getElementById("tx-msg");
    if (!desc || !amount || amount < 1000) {
      msg.textContent = "Isi deskripsi dan jumlah minimal Rp1.000.";
      return;
    }
    var data = {
      date: document.getElementById("tx-date").value || "2026-11-28",
      desc: desc,
      category: type === "income" ? null : document.getElementById("tx-category").value,
      amount: amount,
      type: type
    };
    if (editingTxId) {
      var t = state.transactions.find(function (x) { return x.id === editingTxId; });
      Object.assign(t, data);
      msg.textContent = "Transaksi “" + desc + "” sudah diubah.";
      editingTxId = null;
      document.getElementById("tx-form-title").textContent = "Tambah transaksi";
      document.getElementById("tx-submit").textContent = "Simpan transaksi";
      document.getElementById("tx-cancel").hidden = true;
    } else {
      data.id = newId("t");
      state.transactions.push(data);
      msg.textContent = "Transaksi “" + desc + "” (" + formatRp(amount) + ") sudah ditambahkan.";
    }
    saveState(state);
    e.target.reset();
    document.getElementById("tx-date").value = "2026-11-28";
    document.getElementById("tx-type").value = "expense";
    renderAll();
  });
  document.getElementById("tx-cancel").addEventListener("click", function () {
    editingTxId = null;
    document.getElementById("tx-form").reset();
    document.getElementById("tx-date").value = "2026-11-28";
    document.getElementById("tx-form-title").textContent = "Tambah transaksi";
    document.getElementById("tx-submit").textContent = "Simpan transaksi";
    this.hidden = true;
    document.getElementById("tx-msg").textContent = "";
  });
  ["tx-search", "tx-filter-cat", "tx-filter-type"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", renderTransactions);
  });
}

/* ---------- Anggaran ---------- */
function renderBudgets() {
  var spent = spentByCategory();
  document.getElementById("budget-total").textContent =
    formatRp(totalBudget()) + " untuk 8 kategori";
  document.getElementById("budget-list").innerHTML = state.categories.map(function (c) {
    var s = spent[c.id] || 0, p = pct(s, c.budget);
    var badge = p >= 100 ? '<span class="badge over">Melebihi anggaran</span>'
      : p >= 90 ? '<span class="badge near">Hampir habis</span>'
      : p >= 70 ? '<span class="badge">Terpakai ' + p + '%</span>' : "";
    return '<div class="card budget-row"><div class="budget-head"><strong>' + c.name + '</strong>' +
      '<span>' + formatRp(s) + ' dari ' + formatRp(c.budget) + '</span></div>' +
      barHTML(p, p >= 100 ? "over" : p >= 90 ? "near" : "") +
      '<p class="hint" style="margin:6px 0 8px">' + badge + ' Sisa ' + formatRp(Math.max(0, c.budget - s)) + '.</p>' +
      '<div class="budget-edit"><label style="font-weight:400">Ubah anggaran <input type="number" min="0" step="50000" value="' +
      c.budget + '" data-budget="' + c.id + '" aria-label="Anggaran ' + c.name + '"></label>' +
      '<button class="btn btn-small" type="button" data-save-budget="' + c.id + '">Simpan</button></div></div>';
  }).join("");
  document.querySelectorAll("[data-save-budget]").forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.getAttribute("data-save-budget");
      var input = document.querySelector('[data-budget="' + id + '"]');
      var value = parseInt(input.value, 10);
      var c = categoryById(id);
      if (!c || isNaN(value) || value < 0) return;
      c.budget = value;
      saveState(state);
      renderAll();
    });
  });
}

/* ---------- Laporan ---------- */
function renderReport() {
  var spent = spentByCategory();
  var lastTotal = Object.keys(state.lastMonth).reduce(function (s, k) { return s + state.lastMonth[k]; }, 0);
  var expense = totalExpense();
  document.getElementById("month-compare").innerHTML = state.categories.map(function (c) {
    var now = spent[c.id] || 0, before = state.lastMonth[c.id] || 0;
    var diff = now - before;
    var diffText = diff === 0 ? "sama" : (diff > 0 ? "+" : "−") + formatRp(Math.abs(diff));
    return '<div class="compare-row"><span>' + c.name + '</span>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' +
      Math.min(100, Math.round((now / 2400000) * 100)) + '%;background:' + c.color + '"></div></div>' +
      '<span class="num">' + formatRp(now) + '<br><small style="color:#6b7263;font-weight:400">Okt ' +
      formatRp(before) + ' · ' + diffText + '</small></span></div>';
  }).join("") + '<p class="hint">Total November ' + formatRp(expense) + ' vs Oktober ' + formatRp(lastTotal) +
    ' — ' + (expense <= lastTotal ? "lebih hemat " + formatRp(lastTotal - expense) : "lebih boros " + formatRp(expense - lastTotal)) + '.</p>';

  var biggest = state.transactions.filter(function (t) { return t.type === "expense"; })
    .sort(function (a, b) { return b.amount - a.amount; }).slice(0, 5);
  document.getElementById("biggest-list").innerHTML = biggest.map(function (t) {
    var cat = t.category ? categoryById(t.category) : null;
    return '<li>' + esc(t.desc) + ' <small>(' + (cat ? cat.name : "") + ', ' + formatDate(t.date) +
      ')</small><span class="amt">' + formatRp(t.amount) + '</span></li>';
  }).join("");

  var maxSpent = Math.max.apply(null, state.categories.map(function (c) { return spent[c.id] || 0; }));
  document.getElementById("category-bars").innerHTML = state.categories.map(function (c) {
    return categoryBarRow(c.name, spent[c.id] || 0, maxSpent, c.color);
  }).join("");

  var worst = state.categories.map(function (c) {
    return { cat: c, p: pct(spent[c.id] || 0, c.budget) };
  }).sort(function (a, b) { return b.p - a.p; })[0];
  document.getElementById("report-tip").textContent =
    "Kategori paling tertekan bulan ini adalah " + worst.cat.name + " (" + worst.p +
    "% anggaran terpakai). Belanja harian hampir menyentuh batas, jadi dua hari terakhir belanja secukupnya saja dari stok yang ada. " +
    "Kabar baiknya: total pengeluaran November " + formatRp(lastTotal - expense) +
    " lebih rendah dari Oktober, dan target tabungan Rp2.500.000 bulan ini sudah tercapai.";
}

/* ---------- Target tabungan ---------- */
function renderGoals() {
  document.getElementById("goal-list").innerHTML = state.goals.map(function (g) {
    var p = pct(g.saved, g.target);
    var done = g.saved >= g.target;
    return '<div class="goal-card"><h3>' + esc(g.name) + '</h3><p>' + esc(g.note) + '</p>' +
      '<p><span class="pct">' + p + '%</span><br>' + formatRp(g.saved) + ' dari ' + formatRp(g.target) +
      (done ? ' · <span class="badge">Tercapai!</span>' : ' · kurang ' + formatRp(g.target - g.saved)) + '</p>' +
      barHTML(p, "") +
      '<div class="form-actions"><button class="btn btn-small" type="button" data-add-save="' + g.id + '"' +
      (done ? " disabled" : "") + '>+ Rp100.000</button>' +
      '<button class="btn btn-small btn-danger" type="button" data-del-goal="' + g.id + '">Hapus</button></div></div>';
  }).join("");
  document.querySelectorAll("[data-add-save]").forEach(function (b) {
    b.addEventListener("click", function () {
      var g = state.goals.find(function (x) { return x.id === b.getAttribute("data-add-save"); });
      if (!g) return;
      g.saved = Math.min(g.target, g.saved + 100000);
      saveState(state);
      renderAll();
    });
  });
  document.querySelectorAll("[data-del-goal]").forEach(function (b) {
    b.addEventListener("click", function () {
      var g = state.goals.find(function (x) { return x.id === b.getAttribute("data-del-goal"); });
      if (!g) return;
      if (!window.confirm("Hapus target “" + g.name + "”?")) return;
      state.goals = state.goals.filter(function (x) { return x.id !== g.id; });
      saveState(state);
      renderAll();
    });
  });
}

function bindGoalForm() {
  document.getElementById("goal-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("goal-name").value.trim();
    var target = parseInt(document.getElementById("goal-target").value, 10);
    var saved = parseInt(document.getElementById("goal-saved").value, 10) || 0;
    var msg = document.getElementById("goal-msg");
    if (!name || !target || target < 100000) {
      msg.textContent = "Isi nama target dan target minimal Rp100.000.";
      return;
    }
    state.goals.push({ id: newId("g"), name: name, note: "Target baru keluarga.", target: target, saved: Math.min(saved, target) });
    saveState(state);
    e.target.reset();
    document.getElementById("goal-saved").value = "0";
    msg.textContent = "Target “" + name + "” sudah ditambahkan.";
    renderAll();
  });
}

/* ---------- Kalkulator ---------- */
function renderCalculator() {
  var budgetInput = document.getElementById("calc-budget");
  var daysInput = document.getElementById("calc-days");
  if (!budgetInput.value) budgetInput.value = remainingBudget();
  var budget = parseInt(budgetInput.value, 10) || 0;
  var days = Math.max(1, parseInt(daysInput.value, 10) || 1);
  var perDay = Math.floor(budget / days);
  document.getElementById("daily-allowance").textContent = formatRp(perDay) + " / hari";
  document.getElementById("daily-detail").textContent =
    "Dari sisa anggaran " + formatRp(budget) + " dibagi " + days + " hari tersisa di November. " +
    "Sisa anggaran belanja saat ini " + formatRp(remainingBudget()) + " dari total " + formatRp(totalBudget()) + ".";

  var income = totalIncome();
  var needs = Math.round(income * 0.5), wants = Math.round(income * 0.3), save = Math.round(income * 0.2);
  document.getElementById("rule-list").innerHTML =
    "<li><strong>50% kebutuhan — " + formatRp(needs) + ":</strong> belanja, tagihan, transport, pendidikan.</li>" +
    "<li><strong>30% keinginan — " + formatRp(wants) + ":</strong> makan di luar, hiburan, jajan.</li>" +
    "<li><strong>20% tabungan — " + formatRp(save) + ":</strong> dana darurat dan target keluarga.</li>";
  var realSave = state.savedThisMonth;
  document.getElementById("rule-note").textContent =
    "Bulan ini keluarga menyisihkan " + formatRp(realSave) + " (" + pct(realSave, income) +
    "% pemasukan) — tepat di jalur 20%.";
}

function bindCalculator() {
  ["calc-budget", "calc-days"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", renderCalculator);
  });
}

/* ---------- Init ---------- */
function fillCategorySelects() {
  var opts = state.categories.map(function (c) {
    return '<option value="' + c.id + '">' + c.name + '</option>';
  }).join("");
  document.getElementById("tx-category").innerHTML = opts;
  document.getElementById("tx-filter-cat").innerHTML = '<option value="">Semua kategori</option>' + opts;
}

function renderAll() {
  renderDashboard();
  renderTransactions();
  renderBudgets();
  renderReport();
  renderGoals();
  renderCalculator();
}

fillCategorySelects();
bindTxForm();
bindGoalForm();
bindCalculator();
window.addEventListener("hashchange", route);
route();
