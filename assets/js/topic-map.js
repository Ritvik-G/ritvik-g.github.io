(function () {
  var svg = document.getElementById('topic-map-svg');
  var dataEl = document.getElementById('topic-map-data');
  var caption = document.getElementById('topic-map-caption');
  if (!svg || !dataEl) return;
  var data = JSON.parse(dataEl.textContent);
  var NS = 'http://www.w3.org/2000/svg';
  var W = 960, H = 840, CX = W / 2, CY = H / 2;
  var DEFAULT_CAPTION = caption.textContent;

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function pol(cx, cy, r, deg) {
    var a = deg * Math.PI / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  }

  var edges = el('g', { class: 'tm-edges' }, svg);
  var nodes = el('g', { class: 'tm-nodes' }, svg);

  // Hub
  var hub = el('g', { class: 'tm-hub' }, nodes);
  el('circle', { cx: CX, cy: CY, r: 58 }, hub);
  var words = data.hub.split(' ');
  var half = Math.ceil(words.length / 2);
  [words.slice(0, half).join(' '), words.slice(half).join(' ')].forEach(function (line, i) {
    var t = el('text', { x: CX, y: CY + (i ? 9 : -5), 'text-anchor': 'middle' }, hub);
    t.textContent = line;
  });

  // Topics on a ring, starting at the top, going clockwise.
  var topics = data.topics, n = topics.length, RING = 215;
  var byTopic = {};
  topics.forEach(function (t, i) {
    var ang = -90 + i * (360 / n);
    t.angle = ang;
    t.pos = pol(CX, CY, RING, ang);
    byTopic[t.id] = t;
    t.papers = [];
  });
  data.papers.forEach(function (p) { byTopic[p.topic].papers.push(p); });

  var groups = {}; // topic id -> array of elements to dim/undim together

  topics.forEach(function (t, i) {
    var g = el('g', { class: 'tm-topic tm-t' + (i % 6), 'data-topic': t.id, tabindex: 0, role: 'link',
      'aria-label': t.label + ': ' + t.papers.length + ' papers. Filter publications.' }, nodes);
    groups[t.id] = [g];

    // hub-topic edge (solid for the core question, dashed for supporting threads)
    var he = el('line', { x1: CX, y1: CY, x2: t.pos.x, y2: t.pos.y,
      class: 'tm-edge tm-t' + (i % 6) + (t.core ? '' : ' tm-support') }, edges);
    groups[t.id].push(he);

    // papers fan outward from the topic
    var k = t.papers.length;
    var span = Math.min(k * 30, 170);
    t.papers.forEach(function (p, j) {
      var off = k === 1 ? 0 : -span / 2 + j * (span / (k - 1));
      var r = 115 + (k > 4 && j % 2 ? 45 : 0);
      var pp = pol(t.pos.x, t.pos.y, r, t.angle + off);
      pp.x = Math.max(14, Math.min(W - 14, pp.x));
      pp.y = Math.max(14, Math.min(H - 14, pp.y));
      var pe = el('line', { x1: t.pos.x, y1: t.pos.y, x2: pp.x, y2: pp.y, class: 'tm-edge tm-pedge tm-t' + (i % 6) }, edges);
      var a = el('a', { href: '#' + p.key, class: 'tm-paper tm-t' + (i % 6), 'data-topic': t.id, 'data-key': p.key }, nodes);
      el('circle', { cx: pp.x, cy: pp.y, r: 18, class: 'tm-hit' }, a);
      el('circle', { cx: pp.x, cy: pp.y, r: p.first ? 8 : 6, class: 'tm-dot' }, a);
      var right = pp.x >= CX;
      var lbl = el('text', { x: pp.x + (right ? 13 : -13), y: pp.y + 4, 'text-anchor': right ? 'start' : 'end' }, a);
      lbl.textContent = p.label;
      var tt = el('title', {}, a); tt.textContent = p.label;
      a.addEventListener('mouseenter', function () { focusTopic(t.id); caption.textContent = p.label + (p.first ? ' · first author' : '') + ' — ' + t.label; });
      a.addEventListener('click', function (e) {
        if (!window.matchMedia('(max-width: 640px)').matches) return;
        e.preventDefault();
        focusTopic(t.id);
        caption.textContent = p.label + ' — ' + t.label + '. ';
        var go = document.createElement('a');
        go.href = '#' + p.key; go.textContent = 'Go to paper →';
        caption.appendChild(go);
      });
      a.addEventListener('mouseleave', clearFocus);
      a.addEventListener('focus', function () { focusTopic(t.id); caption.textContent = p.label + (p.first ? ' · first author' : '') + ' — ' + t.label; });
      a.addEventListener('blur', clearFocus);
      groups[t.id].push(pe, a);
    });

    // topic node drawn after its edges so it sits on top
    el('circle', { cx: t.pos.x, cy: t.pos.y, r: 42 }, g);
    var tw = (t.short || t.label).split(' ');
    var lines = tw.length === 2 ? tw : [tw.join(' ')];
    lines.forEach(function (line, li) {
      var tx = el('text', { x: t.pos.x, y: t.pos.y + (lines.length === 1 ? 4 : li * 12 - 2), 'text-anchor': 'middle' }, g);
      tx.textContent = line;
    });
    var cnt = el('text', { x: t.pos.x, y: t.pos.y + 58, 'text-anchor': 'middle', class: 'tm-count' }, g);
    cnt.textContent = t.papers.length + (t.papers.length === 1 ? ' paper' : ' papers');

    function go() {
      var chip = document.querySelector('.topic-filter .chip[data-topic="' + t.id + '"]');
      if (chip) chip.click();
      var pub = document.getElementById('publications');
      if (pub) pub.scrollIntoView({ behavior: 'smooth' });
    }
    g.addEventListener('click', go);
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    g.addEventListener('mouseenter', function () { focusTopic(t.id); caption.textContent = t.label + ' — ' + t.papers.length + ' papers. Click to filter the list.'; });
    g.addEventListener('mouseleave', clearFocus);
    g.addEventListener('focus', function () { focusTopic(t.id); });
    g.addEventListener('blur', clearFocus);
  });

  svg.addEventListener('click', function (e) {
    if (e.target === svg) { svg.classList.remove('tm-dim'); Object.keys(groups).forEach(function (k) { groups[k].forEach(function (x) { x.classList.remove('tm-on'); }); }); caption.textContent = DEFAULT_CAPTION; }
  });

  // Keep the hub drawn above edges but below topic nodes.
  svg.insertBefore(edges, nodes);

  function focusTopic(id) {
    svg.classList.add('tm-dim');
    Object.keys(groups).forEach(function (k) {
      groups[k].forEach(function (e) { e.classList.toggle('tm-on', k === id); });
    });
  }
  function clearFocus() {
    // On touch screens the caption carries the "Go to paper" link, so keep it until the next tap.
    if (window.matchMedia('(max-width: 640px)').matches) return;
    svg.classList.remove('tm-dim');
    Object.keys(groups).forEach(function (k) { groups[k].forEach(function (e) { e.classList.remove('tm-on'); }); });
    caption.textContent = DEFAULT_CAPTION;
  }
})();
