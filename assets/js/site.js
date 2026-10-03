// Progressive enhancements. Every page works without this script.
(function () {
  'use strict';

  // Reports page: filter the list by topic.
  var filters = document.querySelector('.filters');
  var list = document.getElementById('report-list');
  if (filters && list) {
    var rows = Array.prototype.slice.call(list.querySelectorAll('[data-tags]'));
    var chips = Array.prototype.slice.call(filters.querySelectorAll('.chip'));
    var status = filters.querySelector('.filter-status');

    chips.forEach(function (chip) {
      var tag = chip.getAttribute('data-filter');
      var n = tag === 'all' ? rows.length : rows.filter(function (r) { return hasTag(r, tag); }).length;
      var count = chip.querySelector('.chip-count');
      if (count) count.textContent = n;
      chip.addEventListener('click', function () { apply(tag, true); });
    });

    function hasTag(row, tag) {
      return row.getAttribute('data-tags').split('|').indexOf(tag) !== -1;
    }

    function apply(tag, updateUrl) {
      var shown = 0;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === tag)); });
      rows.forEach(function (r) {
        var show = tag === 'all' || hasTag(r, tag);
        r.hidden = !show;
        if (show) shown++;
      });
      if (status) {
        status.textContent = tag === 'all'
          ? 'Showing all ' + rows.length + ' reports.'
          : 'Showing ' + shown + ' of ' + rows.length + ' reports tagged ' + tag + '.';
      }
      if (updateUrl && window.history && history.replaceState) {
        var url = tag === 'all' ? location.pathname : location.pathname + '?topic=' + encodeURIComponent(tag);
        history.replaceState(null, '', url);
      }
    }

    var initial = new URLSearchParams(location.search).get('topic');
    var valid = chips.some(function (c) { return c.getAttribute('data-filter') === initial; });
    apply(valid ? initial : 'all', false);
    filters.hidden = false;
  }

  // Report pages: highlight the current section in the table of contents.
  var toc = document.querySelector('.toc');
  if (toc && 'IntersectionObserver' in window) {
    var links = Array.prototype.slice.call(toc.querySelectorAll('a[href^="#"]'));
    var targets = links
      .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
      .filter(Boolean);
    var visible = new Set();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
      });
      // Pick the first visible heading; if none, keep the last one scrolled past.
      var current = null;
      for (var i = 0; i < targets.length; i++) {
        if (visible.has(targets[i])) { current = targets[i]; break; }
        if (targets[i].getBoundingClientRect().top < 0) current = targets[i];
      }
      links.forEach(function (a) {
        if (current && a.getAttribute('href') === '#' + current.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '0px 0px -60% 0px' });
    targets.forEach(function (t) { observer.observe(t); });
  }

  // Figures: open maps and charts full size in a lightbox instead of navigating away.
  var zooms = document.querySelectorAll('a.zoom');
  if (zooms.length && typeof HTMLDialogElement === 'function') {
    var dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Full-size figure');
    dialog.innerHTML =
      '<div class="lightbox-inner">' +
      '<button type="button" class="lightbox-close">Close</button>' +
      '<img alt="">' +
      '<p class="lightbox-caption"></p>' +
      '</div>';
    document.body.appendChild(dialog);
    var big = dialog.querySelector('img');
    var caption = dialog.querySelector('.lightbox-caption');

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target === big || e.target.classList.contains('lightbox-inner') ||
          e.target.classList.contains('lightbox-close')) {
        dialog.close();
      }
    });
    dialog.addEventListener('close', function () { big.removeAttribute('src'); });

    Array.prototype.forEach.call(zooms, function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        var img = a.querySelector('img');
        var fig = a.closest('figure');
        var cap = fig && fig.querySelector('figcaption');
        big.src = a.getAttribute('href');
        big.alt = img ? img.alt : '';
        caption.textContent = cap ? cap.textContent : '';
        dialog.showModal();
      });
    });
  }
})();
