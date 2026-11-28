/* charts.js — menggambar diagram dari angka yang sudah dihitung.
   Donat dibuat sebagai SVG murni (tanpa library), bar sebagai div. */
function donutSVG(spent, total) {
  var size = 190, radius = 78, cx = 95, cy = 95;
  var start = -Math.PI / 2;
  var parts = [];
  var cats = state.categories.filter(function (c) { return (spent[c.id] || 0) > 0; });
  cats.forEach(function (c) {
    var frac = (spent[c.id] || 0) / total;
    var end = start + frac * Math.PI * 2;
    var large = frac > 0.5 ? 1 : 0;
    var x1 = cx + radius * Math.cos(start), y1 = cy + radius * Math.sin(start);
    var x2 = cx + radius * Math.cos(end), y2 = cy + radius * Math.sin(end);
    parts.push('<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      ' A ' + radius + ' ' + radius + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
      ' Z" fill="' + c.color + '"><title>' + c.name + ': ' + formatRp(spent[c.id]) + '</title></path>');
    start = end;
  });
  var hole = '<circle cx="' + cx + '" cy="' + cy + '" r="46" fill="#fffdf8"/>';
  var label = '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#1e5c43">' +
    formatRp(total) + '</text><text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="12" fill="#6b7263">total belanja</text>';
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size +
    '" role="img" aria-label="Diagram donat pengeluaran">' + parts.join("") + hole + label + '</svg>';
}

function barHTML(percent, cls) {
  var safe = Math.max(0, Math.min(100, percent));
  return '<div class="bar-track"><div class="bar-fill ' + (cls || "") + '" style="width:' + safe + '%"></div></div>';
}

function categoryBarRow(name, amount, maxAmount, color) {
  var percent = maxAmount ? Math.round((amount / maxAmount) * 100) : 0;
  return '<div class="cat-bar"><div class="cat-head"><span><span class="swatch" style="background:' +
    color + '"></span>' + name + '</span><strong>' + formatRp(amount) + '</strong></div>' +
    '<div class="bar-track"><div class="bar-fill" style="width:' + percent + '%;background:' + color + '"></div></div></div>';
}
