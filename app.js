/* AI联合创新中心 · 合伙人沟通案例库 — 交互脚本
 * 纯原生 JS，无外部依赖；相对路径加载，适用于本地 file:// 与 GitHub Pages 子路径。
 */
(function () {
  'use strict';

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-view]'));
  var views = Array.prototype.slice.call(document.querySelectorAll('.view'));
  var casebook = document.getElementById('casebook');

  function showView(name, shouldScroll) {
    tabs.forEach(function (t) {
      var selected = t.dataset.view === name;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    views.forEach(function (v) {
      var active = v.id === 'view-' + name;
      v.classList.toggle('active', active);
      v.hidden = !active;
    });
    if (shouldScroll && casebook) {
      casebook.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { showView(t.dataset.view, false); });
  });

  // Keyboard navigation for view tabs (ARIA tablist)
  var tablist = document.querySelector('.tabs[role="tablist"]');
  if (tablist) {
    tablist.addEventListener('keydown', function (e) {
      var current = tabs.indexOf(document.activeElement);
      if (current === -1) return;
      var next = -1;
      if (e.key === 'ArrowRight') next = (current + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next !== -1) {
        e.preventDefault();
        showView(tabs[next].dataset.view, false);
        tabs[next].focus();
      }
    });
  }

  // Persona switcher (3 objects)
  var personaTabs = Array.prototype.slice.call(document.querySelectorAll('.pill[data-persona]'));
  var personaPanels = Array.prototype.slice.call(document.querySelectorAll('.persona'));
  function showPersona(id) {
    personaTabs.forEach(function (p) {
      var selected = p.dataset.persona === id;
      p.setAttribute('aria-selected', String(selected));
      p.tabIndex = selected ? 0 : -1;
    });
    personaPanels.forEach(function (c) {
      var active = c.id === 'p-' + id;
      c.classList.toggle('active', active);
      c.hidden = !active;
    });
  }
  personaTabs.forEach(function (p) {
    p.addEventListener('click', function () { showPersona(p.dataset.persona); });
    p.addEventListener('keydown', function (e) {
      var current = personaTabs.indexOf(p);
      var next = -1;
      if (e.key === 'ArrowRight') next = (current + 1) % personaTabs.length;
      else if (e.key === 'ArrowLeft') next = (current - 1 + personaTabs.length) % personaTabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = personaTabs.length - 1;
      if (next !== -1) {
        e.preventDefault();
        showPersona(personaTabs[next].dataset.persona);
        personaTabs[next].focus();
      }
    });
  });

  // Category filter + global search (combined)
  var filterTabs = Array.prototype.slice.call(document.querySelectorAll('.pill[data-filter]'));
  var scriptCards = Array.prototype.slice.call(document.querySelectorAll('#scriptGrid .script-card'));
  var qaItems = Array.prototype.slice.call(document.querySelectorAll('#qaList .qa'));
  var search = document.getElementById('globalSearch');
  var scriptCount = document.getElementById('scriptCount');
  var qaCount = document.getElementById('qaCount');
  var emptyState = document.getElementById('searchEmpty');
  var activeFilter = 'all';

  function applyFilters() {
    var q = search ? search.value.trim().toLowerCase() : '';
    var nScript = 0, nQa = 0;
    scriptCards.forEach(function (c) {
      var matchCat = activeFilter === 'all' || c.dataset.cat === activeFilter;
      var matchQuery = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
      var visible = matchCat && matchQuery;
      c.classList.toggle('hidden', !visible);
      if (visible) nScript++;
    });
    qaItems.forEach(function (c) {
      var matchQuery = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
      c.classList.toggle('hidden', !matchQuery);
      if (matchQuery) nQa++;
    });
    if (scriptCount) scriptCount.textContent = q ? (nScript ? '匹配 ' + nScript + ' 条' : '无匹配') : '';
    if (qaCount) qaCount.textContent = q ? (nQa ? '匹配 ' + nQa + ' 条' : '无匹配') : '';
    if (emptyState) emptyState.classList.toggle('hidden', !q || (nScript + nQa > 0));
  }

  filterTabs.forEach(function (f) {
    f.addEventListener('click', function () {
      activeFilter = f.dataset.filter;
      filterTabs.forEach(function (x) {
        var selected = x === f;
        x.setAttribute('aria-selected', String(selected));
        x.setAttribute('aria-pressed', String(selected));
      });
      applyFilters();
    });
  });

  if (search) {
    search.addEventListener('input', function () {
      // Reset category filter so all matches are visible when a query is entered
      if (search.value.trim()) {
        activeFilter = 'all';
        filterTabs.forEach(function (x) {
          var isAll = x.dataset.filter === 'all';
          x.setAttribute('aria-selected', String(isAll));
          x.setAttribute('aria-pressed', String(isAll));
        });
      }
      applyFilters();
      if (search.value.trim()) showView('scripts', false);
    });
  }

  // Copy buttons with clipboard API + file:// fallback
  var liveStatus = document.getElementById('liveStatus');
  function announce(msg) {
    if (liveStatus) liveStatus.textContent = msg;
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function flash(btn, ok) {
    btn.classList.toggle('copied', ok);
    btn.textContent = ok ? '已复制' : '复制失败';
    announce(ok ? '已复制到剪贴板' : '复制失败，请手动选中文字复制');
    setTimeout(function () {
      btn.classList.remove('copied');
      btn.textContent = '复制';
    }, 1600);
  }
  Array.prototype.slice.call(document.querySelectorAll('.copy-btn')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var host = btn.parentElement;
      if (!host) return;
      var clone = host.cloneNode(true);
      var inner = clone.querySelector('.copy-btn');
      if (inner) inner.remove();
      var text = clone.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () {
          flash(btn, true);
        }).catch(function () {
          flash(btn, fallbackCopy(text));
        });
      } else {
        flash(btn, fallbackCopy(text));
      }
    });
  });

  // Brand hero quick-entry buttons
  Array.prototype.slice.call(document.querySelectorAll('[data-jump]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      showView(btn.dataset.jump, true);
      var target = document.getElementById('view-' + btn.dataset.jump);
      if (target) {
        var heading = target.querySelector('h2');
        if (heading) {
          try {
            heading.setAttribute('tabindex', '-1');
            heading.focus({ preventScroll: true });
          } catch (err) {
            heading.focus();
          }
        }
      }
    });
  });

  // Initialize ARIA state
  if (tabs.length) showView('overview', false);
  if (personaTabs.length) showPersona('wang');
  applyFilters();
})();
