(function () {
  var root = document.getElementById('flow');
  if (!root) return;
  var host = document.getElementById('flow-v');
  var playBtn = document.getElementById('flow-play');
  var data = JSON.parse(document.getElementById('flow-data').textContent);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // ---- build the cards ----
  var html = '<div class="flow-rail" aria-hidden="true"><span class="flow-rail-label">feeds the next pass</span></div>' +
             '<div class="flow-token" aria-hidden="true"></div>';
  data.steps.forEach(function (s, i) {
    var ps = data.papers.filter(function (p) { return p.step === s.id; });
    html += '<section class="flow-card' + (s.loop === false ? ' flow-card-aside' : '') + '" data-id="' + s.id + '" role="listitem" tabindex="0">' +
      '<div class="flow-main">' +
        '<header><h3>Step ' + (i + 1) + ' · ' + esc(s.title) + '</h3><em>' + esc(s.sub) + '</em></header>' +
        '<p class="flow-blurb">' + esc(s.blurb) + '</p>' +
        (ps.length ? '<ul class="flow-papers">' + ps.map(function (p) {
          var title = esc(p.label) + (p.first ? '<span class="flow-star" title="first-author publication">*</span>' : '');
          return '<li><div class="flow-ptitle">' + (p.link === false ? '<span>' + title + '</span>' : '<a href="/#' + p.key + '">' + title + '</a>') +
                 '<span class="flow-venue">' + esc(p.venue) + '</span></div><p>' + esc(p.desc) + '</p></li>';
        }).join('') + '</ul>' : '') +
      '</div>' +
      '<aside class="flow-rq"><span>RQ' + (i + 1) + '</span>' + esc(s.rq) + '</aside>' +
    '</section>';
  });
  host.innerHTML = html;

  var cards = [].slice.call(host.querySelectorAll('.flow-card'));
  var token = host.querySelector('.flow-token');
  var rail = host.querySelector('.flow-rail');
  var loopCards = cards.filter(function (c) { return !c.classList.contains('flow-card-aside'); });

  function centerY(card) { return card.offsetTop + Math.min(card.offsetHeight / 2, 46); }

  function layoutRail() {
    var first = centerY(loopCards[0]), last = centerY(loopCards[loopCards.length - 1]);
    rail.style.top = first + 'px';
    rail.style.height = (last - first) + 'px';
  }

  var current = null;
  function select(card, instant) {
    current = card;
    cards.forEach(function (c) { c.classList.toggle('active', c === card); });
    token.style.transition = (instant || reduce) ? 'none' : 'transform 0.8s ease-in-out';
    token.style.transform = 'translateY(' + centerY(card) + 'px)';
  }

  cards.forEach(function (c) {
    c.addEventListener('click', function (e) { if (e.target.closest('a')) return; pause(); select(c); });
    c.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === c) { e.preventDefault(); pause(); select(c); } });
  });

  // ---- autoplay: down the steps, then back up the rail to the top ----
  var timer = null, idx = 0, playing = false;
  function tick() { idx = (idx + 1) % loopCards.length; select(loopCards[idx]); }
  function play() { playing = true; playBtn.textContent = 'Pause'; playBtn.setAttribute('aria-pressed', 'true'); clearInterval(timer); timer = setInterval(tick, 2800); }
  function pause() { playing = false; playBtn.textContent = 'Play'; playBtn.setAttribute('aria-pressed', 'false'); clearInterval(timer); }
  playBtn.addEventListener('click', function () {
    if (playing) { pause(); return; }
    var at = loopCards.indexOf(current); idx = at < 0 ? 0 : at; play();
  });

  window.addEventListener('resize', function () { layoutRail(); if (current) select(current, true); });
  layoutRail(); select(loopCards[0], true);
  if ('ResizeObserver' in window) {
    var last = 0;
    new ResizeObserver(function () { if (host.offsetHeight === last) return; last = host.offsetHeight; layoutRail(); if (current) select(current, true); }).observe(host);
  }
  if (reduce) { pause(); } else { play(); }
  // fonts can change heights after load
  window.addEventListener('load', function () { layoutRail(); select(current, true); });
})();
