/* Queima de Estoque - ACESSORIOS (vale para os 2 catalogos: com e sem preco).
 * Fonte: export da loja de 07/12/2026 (variacoes com "Compare At" > preco e estoque positivo).
 * Por SKU: [preco da queima, preco normal ("de")]. O SKU da cor/variacao escolhida vem do
 * findSkuEntry() do app.js (skuVariants do data.js). Para atualizar: trocar a lista abaixo.
 */
(function () {
  var PRICES = {
    '134110102': [105, 150], // Kit Enrolador - Roxo Metálico
    '410200000003': [21, 30], // Porta Pernadas e Chicotes - Branco
    '410200000004': [21, 30], // Porta Pernadas e Chicotes - Rosa
    '410200000001': [21, 30], // Porta Pernadas e Chicotes - Areia
    'PA10216': [4.41, 6.3], // Porta Elastricot - Amarelo
    'PA10219': [4.41, 6.3], // Porta Elastricot - Branco
    'PA10217': [4.41, 6.3], // Porta Elastricot - Rosa
    'PE70160814': [4.41, 6.3], // Porta Elastricot - Translúcido
    'PA10215': [4.41, 6.3], // Porta Elastricot - Verde
    'PA10213': [4.41, 6.3], // Porta Elastricot - Vermelho
    'PA11432': [7.7, 11], // Nano Pipe Borracha - Amarelo
    'PA11434': [7.7, 11], // Nano Pipe Borracha - Branco
    'PA11435': [7.7, 11], // Nano Pipe Borracha - Cinza
    'PA11437': [7.7, 11], // Nano Pipe Borracha - Rosa
    'PA11438': [7.7, 11], // Nano Pipe Borracha - Roxo
    'PA11654': [7.7, 11], // Nano Pipe Borracha - Verde
    'PA10078': [4.34, 6.2], // Miçangas de Vidro (Pacote com 500) - Camaleão
    'PA10081': [4.34, 6.2], // Miçangas de Vidro (Pacote com 500) - Marrom
    'PA10082': [4.34, 6.2], // Miçangas de Vidro (Pacote com 500) - Rosa
    'PA10083': [4.34, 6.2], // Miçangas de Vidro (Pacote com 500) - Verde
    'PA10128': [3.08, 4.39], // Kit Snap + Cobre Nó (G) 20 unidades de cada - Azul Bic
    'PA10130': [3.08, 4.39], // Kit Snap + Cobre Nó (G) 20 unidades de cada - Cinza
    'PA10132': [3.08, 4.39], // Kit Snap + Cobre Nó (G) 20 unidades de cada - Marrom
    'PA10134': [3.08, 4.39], // Kit Snap + Cobre Nó (G) 20 unidades de cada - Rosa
    'PA11687': [55.92, 79.89], // Suporte de Vara Premium - 1.20 m / Suporte de Vara Completo / Branco
    'PA11697': [60.59, 86.55], // Suporte de Vara Premium - 1.35 m / Suporte de Vara Completo / Branco
    'PA11707': [65.27, 93.24], // Suporte de Vara Premium - 1.50 m / Suporte de Vara Completo / Branco
    'PA11677': [49.7, 71], // Suporte de Vara Premium - 1.00 m / Suporte de Vara Completo / Branco
    'PA11667': [9.83, 14.04], // Copo para Suporte de Vara Premium - Branco
    'PA11657': [8.74, 12.48], // Ferradura para Suporte de Vara Premium - Branco
    'PA10323': [3.5, 5], // Copo Organizador / Para Carretel de Chicotes - Laranja
    'PA10321': [3.5, 5], // Copo Organizador / Para Carretel de Chicotes - Rosa
    'PA10322': [3.5, 5], // Copo Organizador / Para Carretel de Chicotes - Roxo
    'PA10383': [15.4, 22], // Suporte para Molinetes - Azul
    'PA10481': [2.45, 3.5], // Agulha de Tarrafa - 15cm / Branco
    'PA10482': [2.7, 3.85], // Agulha de Tarrafa - 20cm / Branco
    'PP1003004': [13.23, 18.9], // Porta Pernada Compacto - 30cm / Cinza
    'PP1003013': [13.23, 18.9], // Porta Pernada Compacto - 30cm / Violeta
    'PP1005004': [20.23, 28.9], // Porta Pernada Compacto - 50cm / Cinza
    'PP1005013': [20.23, 28.9], // Porta Pernada Compacto - 50cm / Violeta
    'PA12564': [20.3, 29], // Kit Suporte Para Carretilha e Molinete Individual - Azul
    'PA12565': [20.3, 29], // Kit Suporte Para Carretilha e Molinete Individual - Amarelo
    'PA12567': [20.3, 29], // Kit Suporte Para Carretilha e Molinete Individual - Branco
    'PA12568': [20.3, 29], // Kit Suporte Para Carretilha e Molinete Individual - Cinza
    'PA12569': [20.3, 29], // Kit Suporte Para Carretilha e Molinete Individual - Laranja
    'PA12570': [20.3, 29], // Kit Suporte Para Carretilha e Molinete Individual - Rosa
    'PA12573': [20.3, 29], // Kit Suporte Para Carretilha e Molinete Individual - Verde
    'PA12572': [20.3, 29], // Kit Suporte Para Carretilha e Molinete Individual - Vermelho
    'PA0017': [1.4, 1.99], // Elastricot - Extra Fino 100m
    '13410104': [105, 150], // Kit Enrolador - Laranja Metálico
    'PA10238': [1.05, 1.5], // Carretel para Chicotes - Rosa
    'PA10381': [1.05, 1.5], // Carretel para Chicotes - Vermelho
    'PA11297': [1.05, 1.5], // Carretel para Chicotes - Cristal
    'PA11653': [1.05, 1.5], // Carretel para Chicotes - Verde
    'PA10325': [3.5, 5], // Copo para Carretel G - Azul
    'PA10385': [10.29, 14.7], // Iscador Duplo - Branco
  };

  function clean(sku) { return String(sku || '').replace(/^'/, '').trim(); }
  function row(sku) { return PRICES[clean(sku)] || null; }
  function eligible(p) {
    return !!(p && p.skuVariants && p.skuVariants.some(function (v) { return row(v.sku); }));
  }
  function pct(r) { return Math.round((1 - r[0] / r[1]) * 100); }
  function maxPct(p) {
    var m = 0;
    (p.skuVariants || []).forEach(function (v) { var r = row(v.sku); if (r) m = Math.max(m, pct(r)); });
    return m;
  }
  function brl(n) {
    return 'R$ ' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  function showPrices() { return !!(window.CONFIG && window.CONFIG.showPrices); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
  // a opcao (cor ou variacao) tem alguma combinacao em queima?
  function optionInQueima(p, label) {
    var n = norm(label);
    return (p.skuVariants || []).some(function (v) {
      return row(v.sku) && (v.opts || []).some(function (o) { return norm(o) === n; });
    });
  }

  var CSS = '' +
    '.qa-ribbon{position:absolute;left:10px;bottom:10px;z-index:3;padding:4px 10px;border-radius:999px;background:#e8590c;color:#fff;font-size:11.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;box-shadow:0 4px 12px rgba(0,0,0,.3)}' +
    '.qa-box{margin:18px 0;padding:14px 16px;border:1px solid rgba(232,89,12,.6);border-radius:14px;background:rgba(232,89,12,.09)}' +
    '.qa-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 4px}' +
    '.qa-title{margin:0;font-size:15px;font-weight:800;letter-spacing:.02em}' +
    '.qa-tag{padding:2px 8px;border-radius:999px;background:#e8590c;color:#fff;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.04em}' +
    '.qa-sub{margin:0;font-size:13px;opacity:.85}' +
    '.qa-sub b{font-weight:800}' +
    '.qa-old{font-size:.6em;font-weight:600;opacity:.6;text-decoration:line-through;margin-right:8px}' +
    '.qa-off{display:inline-block;margin-left:8px;padding:2px 8px;border-radius:8px;background:#e8590c;color:#fff;font-size:.45em;font-weight:800;vertical-align:middle}' +
    '.swatch-btn.qa-mark,.var-btn.qa-mark{position:relative}' +
    '.qa-dot{position:absolute;top:-3px;right:-3px;z-index:2;width:11px;height:11px;border-radius:50%;background:#e8590c;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.35);pointer-events:none}' +
    '.qa-legend{display:flex;align-items:center;gap:6px;margin:6px 0 0;font-size:12px;opacity:.8}' +
    '.qa-legend i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#e8590c}';
  function injectCss() {
    if (document.getElementById('qa-css')) return;
    var s = document.createElement('style'); s.id = 'qa-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  window.QUEIMA_ACC = {
    row: row,
    eligible: eligible,
    ribbon: function (p) {
      if (!eligible(p)) return '';
      injectCss();
      var m = maxPct(p);
      return '<span class="qa-ribbon">' + (showPrices() && m > 0 ? 'Queima -' + m + '%' : 'Queima de Estoque') + '</span>';
    },
    afterDetail: function (p) {
      if (!eligible(p) || typeof findSkuEntry !== 'function') return;
      injectCss();
      var colors = document.getElementById('section-colors');
      var vars = document.getElementById('section-vars');
      var priceEl = document.getElementById('detail-price-display');

      // bolinha laranja nas cores/variacoes que tem queima (span: o ::after do botao ja e o tooltip do tema)
      function mark(b) {
        b.classList.add('qa-mark');
        if (!b.querySelector('.qa-dot')) { var d = document.createElement('span'); d.className = 'qa-dot'; d.setAttribute('aria-hidden', 'true'); b.appendChild(d); }
      }
      var marked = 0;
      if (colors) colors.querySelectorAll('.swatch-btn').forEach(function (b) {
        if (optionInQueima(p, b.dataset.colorName)) { mark(b); marked++; }
      });
      if (vars) vars.querySelectorAll('.var-btn').forEach(function (b, i) {
        if (p.vars[i] && optionInQueima(p, p.vars[i][0])) { mark(b); marked++; }
      });

      var box = document.createElement('div');
      box.className = 'info-section qa-box';
      box.id = 'queima-acc-box';
      var host = document.querySelector('.selecao-add-row');
      if (host && host.parentNode) host.parentNode.insertBefore(box, host);
      else if (vars || colors) (vars || colors).after(box);
      else return;

      var legend = marked ? '<p class="qa-legend"><i></i>Bolinha laranja = cor/opção na queima de estoque.</p>' : '';

      function refresh() {
        var off = window.BN_ACC && window.BN_ACC.offName && window.BN_ACC.offName(p);
        var i = state.selectedVariation[p.id];
        var varLabel = p.vars && p.vars[i] ? p.vars[i][0] : '';
        var entry = off ? null : findSkuEntry(p, state.selectedColor[p.id] || '', varLabel);
        var r = entry && row(entry.sku);
        var normal = (p.vars && p.vars[i] && p.vars[i][1]) || p.price || '';
        if (priceEl) {
          if (r) priceEl.innerHTML = '<span class="qa-old">' + brl(r[1]) + '</span>' + brl(r[0]) + '<span class="qa-off">-' + pct(r) + '%</span>';
          else priceEl.textContent = normal;
        }
        var what = colors && vars ? 'cor/opção' : colors ? 'cor' : 'opção';
        if (r) {
          box.style.display = '';
          box.innerHTML = '<div class="qa-head"><h2 class="qa-title">Queima de Estoque</h2>' +
            (showPrices() ? '<span class="qa-tag">-' + pct(r) + '%</span>' : '') + '</div>' +
            (showPrices()
              ? '<p class="qa-sub">Esta ' + what + ' sai de <s>' + brl(r[1]) + '</s> por <b>' + brl(r[0]) + '</b> enquanto durar o estoque.</p>'
              : '<p class="qa-sub">Esta ' + what + ' está na queima de estoque, com preço especial enquanto durar o estoque.</p>') + legend;
        } else {
          box.innerHTML = '<div class="qa-head"><h2 class="qa-title">Queima de Estoque</h2></div>' +
            '<p class="qa-sub">Esta ' + what + ' não está na queima. Escolha uma ' + what + ' com a bolinha laranja para ver a oferta.</p>' + legend;
        }
      }
      [colors, vars].forEach(function (s) { if (s) s.addEventListener('click', function () { setTimeout(refresh, 0); }); });
      document.addEventListener('click', function h(e) {
        if (!document.body.contains(box)) { document.removeEventListener('click', h); return; }
        if (e.target.closest && e.target.closest('.bn-offpattern-chip')) setTimeout(refresh, 0);
      });
      refresh();
    }
  };
})();
