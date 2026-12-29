(function () {
  // The selected papers in About reuse the full list's ids; rename them so
  // #paper-key links land in the Publications section.
  document.querySelectorAll('#about [id]').forEach(function (el) {
    el.id = 'selected-' + el.id;
  });

  // ---- Topic filter for publications ----
  var chips = document.querySelectorAll('.topic-filter .chip');
  var count = document.getElementById('topic-count');
  var current = 'all';

  function apply(topic) {
    current = topic;
    chips.forEach(function (c) {
      c.classList.toggle('active', c.dataset.topic === topic);
    });
    var rows = document.querySelectorAll('#publications .publications li');
    var shown = 0;
    rows.forEach(function (li) {
      var row = li.querySelector('.row[data-topic]');
      if (!row) return;
      var match = topic === 'all' || row.dataset.topic === topic;
      li.classList.toggle('topic-hidden', !match);
      if (match) shown++;
    });
    // Hide year headings whose list has no visible papers.
    document.querySelectorAll('#publications .publications h2.bibliography').forEach(function (h) {
      var ol = h.nextElementSibling;
      if (!ol) return;
      var any = ol.querySelector('li:not(.topic-hidden)');
      h.classList.toggle('topic-hidden', !any);
      ol.classList.toggle('topic-hidden', !any);
    });
    if (count) {
      count.textContent = topic === 'all' ? '' : 'Showing ' + shown + ' of ' + rows.length + ' papers';
    }
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () { apply(c.dataset.topic); });
  });

  // Jumping to a paper that the current filter hides: reset the filter first.
  function revealHash() {
    if (!location.hash || current === 'all') return;
    var el = document.getElementById(location.hash.slice(1));
    if (el && el.closest('li.topic-hidden')) {
      apply('all');
      el.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', revealHash);

  // ---- Phone menu: close after choosing a section, drop focus highlight ----
  document.querySelectorAll('#navbarNav a.nav-link').forEach(function (a) {
    a.addEventListener('click', function () {
      a.blur();
      var menu = document.getElementById('navbarNav');
      var toggler = document.querySelector('.navbar-toggler');
      if (menu && menu.classList.contains('show') && toggler) toggler.click();
    });
  });

  // ---- Scroll-spy for the section links in the navbar ----
  var links = {};
  document.querySelectorAll('#navbarNav a[data-section]').forEach(function (a) {
    links[a.dataset.section] = a.parentElement;
  });
  var sections = Object.keys(links)
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  var visible = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
    var active = null;
    sections.forEach(function (s) { if (!active && visible[s.id]) active = s.id; });
    Object.keys(links).forEach(function (id) {
      links[id].classList.toggle('active', id === active);
    });
  }, { rootMargin: '-80px 0px -60% 0px' });
  sections.forEach(function (s) { io.observe(s); });
})();
