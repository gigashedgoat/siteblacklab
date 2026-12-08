/* BLACK LAB: monta o portfólio a partir de dados.js. */
(function () {
  'use strict';
  var D = window.BL || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var LOGO = 'assets/logo-icon.png';
  var PLAY = '<svg viewBox="0 0 24 24" width="12" height="12" fill="#fff"><path d="M7 4.5v15l13-7.5z"/></svg>';
  var SOUND_ON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var SOUND_OFF = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9l6 6M22 9l-6 6"/></svg>';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function waLink(text) { return 'https://wa.me/' + (D.whatsapp || '') + '?text=' + encodeURIComponent(text); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- textos e links ---------- */
  $('#heroTitle').textContent = (D.hero && D.hero.title) || '';
  $('#heroSub').textContent = (D.hero && D.hero.sub) || '';
  $$('.js-wa').forEach(function (a) { a.href = waLink(D.waText || ''); });
  if (D.instagram) $$('.js-ig').forEach(function (a) { a.href = 'https://instagram.com/' + D.instagram; a.textContent = '@' + D.instagram; a.hidden = false; });
  $('#year').textContent = new Date().getFullYear();

  /* ---------- intro ---------- */
  var intro = $('#intro');
  if (!document.documentElement.classList.contains('seen')) {
    var done = function () {
      if (intro.classList.contains('out')) return;
      intro.classList.add('out');
      try { sessionStorage.setItem('bl-intro', '1'); } catch (e) {}
    };
    var started = false;
    var start = function () {
      if (started) return;
      started = true;
      document.documentElement.classList.add('fonts-ok');
      setTimeout(done, 2600);
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
      setTimeout(start, 1200);
    } else { start(); }
    intro.addEventListener('click', done);
  }

  /* ---------- espaço reservado ---------- */
  function placeholder(i, extra) {
    var p = el('div', 'ph');
    p.style.setProperty('--sd', (i % 6) * 0.45 + 's');
    var img = el('img'); img.src = LOGO; img.alt = ''; p.appendChild(img);
    p.appendChild(el('span', null, 'Em breve'));
    if (extra) p.appendChild(el('p', null, extra));
    return p;
  }

  /* ---------- fileiras ---------- */
  var vids = D.videos || [];
  var styles = (D.styles || []).filter(function (s) { return vids.some(function (v) { return v.style === s.id; }); });
  var box = $('#fileiras');
  var rows = [];
  styles.forEach(function (s, si) {
    var sec = el('section', 'fileira' + (si === 0 ? ' destaque' : ''));
    sec.style.setProperty('--i', si);
    sec.setAttribute('aria-label', s.name);
    var head = el('div', 'f-head');
    if (si === 0) head.appendChild(el('p', 'f-label', '★ Mais procurado'));
    var t = el('div', 'f-title');
    t.appendChild(el('h2', null, s.name));
    t.appendChild(el('span', 'f-drag', 'Arraste →'));
    head.appendChild(t);
    if (s.pill) head.appendChild(el('span', 'f-pill', s.pill));
    if (s.desc) head.appendChild(el('p', 'f-desc', s.desc));
    sec.appendChild(head);

    var track = el('div', 'track');
    var cards = vids.filter(function (v) { return v.style === s.id; }).map(function (v, i) {
      var c = el('button', 'card'); c.type = 'button';
      var title = v.title || (s.name + ' ' + pad(i + 1));
      c.setAttribute('aria-label', 'Assistir ' + title);
      c._v = v; c._title = title; c._style = s;
      c.dataset.niches = (v.niches || []).join(' ');
      if (v.poster) {
        var img = el('img'); img.src = v.poster; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
        img.onerror = function () { img.replaceWith(placeholder(i)); };
        c.appendChild(img);
      } else if (v.src) {
        var fv = el('video'); fv.muted = true; fv.loop = true; fv.playsInline = true; fv.preload = 'none';
        fv.src = v.src.replace('midia/', 'midia/preview/');
        c.appendChild(fv);
      } else {
        c.appendChild(placeholder(i));
      }
      var pl = el('span', 'play'); pl.innerHTML = PLAY; c.appendChild(pl);
      c.addEventListener('click', function () { openPlayer(c); });
      track.appendChild(c);
      return c;
    });
    sec.appendChild(track);
    box.appendChild(sec);
    dragScroll(track);
    rows.push({ sec: sec, track: track, cards: cards, style: s });
  });

  /* ---------- preview autoplay ---------- */
  if (typeof IntersectionObserver !== 'undefined') {
    var cardObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var vd = e.target.querySelector('video');
        if (!vd) return;
        if (e.isIntersecting) { vd.play().catch(function () {}); }
        else { vd.pause(); }
      });
    }, { threshold: 0.4 });
    rows.forEach(function (r) {
      r.cards.forEach(function (c) { cardObs.observe(c); });
    });
  }

  /* ---------- arrastar com o mouse ---------- */
  function dragScroll(track) {
    var down = false, moved = false, sx = 0, sl = 0;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; sx = e.clientX; sl = track.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('dragging'); }
      if (moved) track.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return; down = false;
      if (moved) {
        track.classList.remove('dragging');
        track.addEventListener('click', function stop(ev) { ev.stopPropagation(); ev.preventDefault(); track.removeEventListener('click', stop, true); }, true);
      }
    });
  }

  /* ---------- menu de portfólio ---------- */
  var wrap = $('#drawerWrap'), menuBtn = $('#menuBtn'), list = $('#nicheList');
  rows.forEach(function (r) {
    var li = el('li'), b = el('button', null, r.style.name);
    b.type = 'button';
    if (r.style.pill) b.appendChild(el('small', null, r.style.pill));
    b.addEventListener('click', function () {
      closeDrawer();
      setTimeout(function () {
        var top = r.sec.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }, 320);
    });
    li.appendChild(b); list.appendChild(li);
  });

  function openDrawer() {
    wrap.hidden = false; wrap.classList.remove('closing');
    document.body.classList.add('locked'); menuBtn.setAttribute('aria-expanded', 'true');
    $('.drawer-x').focus();
  }
  function closeDrawer() {
    if (wrap.hidden) return;
    wrap.classList.add('closing');
    setTimeout(function () { wrap.hidden = true; wrap.classList.remove('closing'); }, 280);
    document.body.classList.remove('locked'); menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.focus();
  }
  menuBtn.addEventListener('click', openDrawer);
  $$('[data-close-drawer]').forEach(function (b) { b.addEventListener('click', closeDrawer); });

  /* ---------- player ---------- */
  var lb = $('#lb'), stage = $('#lbStage'), soundBtn = $('#lbSound');
  var items = [], idx = 0, muted = false, lastFocus = null;

  function openPlayer(card) {
    var r = rows.filter(function (x) { return x.cards.indexOf(card) > -1; })[0];
    var shown = r.cards.filter(function (c) { return !c.hidden; });
    items = shown; lastFocus = card;
    lb.hidden = false; document.body.classList.add('locked');
    show(shown.indexOf(card));
    $('#lbClose').focus();
  }
  function closePlayer() {
    stage.textContent = ''; lb.hidden = true; document.body.classList.remove('locked');
    if (lastFocus) lastFocus.focus();
  }
  function show(i) {
    idx = (i + items.length) % items.length;
    var c = items[idx], v = c._v, s = c._style;
    stage.textContent = '';
    $('#lbStyle').textContent = s.name;
    $('#lbLabel').textContent = s.name;
    $('#lbTitle').textContent = c._title;
    $('#lbPos').textContent = (idx + 1) + ' / ' + items.length;
    $('#lbDur').textContent = '';
    $('#lbWant').href = waLink('Vim pelo site da BLACK LAB e quero um criativo assim: ' + s.name + ' (' + c._title + ').');
    soundBtn.hidden = !v.src;
    if (v.src) {
      var vd = el('video'); vd.src = v.src; vd.loop = true; vd.playsInline = true; vd.autoplay = true; vd.muted = muted;
      if (v.poster) vd.poster = v.poster;
      vd.addEventListener('loadedmetadata', function () {
        var t = Math.round(vd.duration || 0); $('#lbDur').textContent = Math.floor(t / 60) + ':' + pad(t % 60);
      });
      vd.addEventListener('click', function () { vd.paused ? vd.play() : vd.pause(); });
      stage.appendChild(vd);
      var p = vd.play();
      if (p && p.catch) p.catch(function () { vd.muted = true; muted = true; syncSound(); vd.play().catch(function () {}); });
      syncSound();
    } else {
      var b = el('div', 'ph-box');
      b.appendChild(placeholder(idx, 'Este criativo entra no portfólio em breve.'));
      stage.appendChild(b);
    }
    $('#lbPrev').disabled = $('#lbNext').disabled = items.length < 2;
  }
  function syncSound() {
    var vd = $('video', stage), m = vd ? vd.muted : muted;
    soundBtn.innerHTML = m ? SOUND_OFF : SOUND_ON;
    soundBtn.setAttribute('aria-label', m ? 'Ativar som' : 'Tirar som');
  }
  soundBtn.addEventListener('click', function () {
    var vd = $('video', stage); if (!vd) return;
    vd.muted = !vd.muted; muted = vd.muted; syncSound();
  });
  $('#lbPrev').addEventListener('click', function () { show(idx - 1); });
  $('#lbNext').addEventListener('click', function () { show(idx + 1); });
  $('#lbClose').addEventListener('click', closePlayer);
  $('#lbShare').addEventListener('click', function () {
    var url = location.href.split('#')[0];
    var msg = function (t) { var e = el('div', 'toast', t); document.body.appendChild(e); setTimeout(function () { e.remove(); }, 1800); };
    if (navigator.share) { navigator.share({ title: 'BLACK LAB', url: url }).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { msg('Link copiado'); }, function () { msg(url); }); }
    else msg(url);
  });
  var tx = null;
  stage.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (tx == null) return;
    var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });

  /* ---------- lightbox provas ---------- */
  var provaLb = $('#provaLb'), provaLbImg = $('#provaLbImg');
  function openProva(src) { provaLbImg.src = src; provaLb.hidden = false; document.body.classList.add('locked'); }
  function closeProva() { provaLb.hidden = true; document.body.classList.remove('locked'); provaLbImg.src = ''; }
  if (provaLb) {
    $$('.prova-item').forEach(function (btn) {
      var txStart = 0, tyStart = 0;
      btn.addEventListener('touchstart', function (e) {
        txStart = e.touches[0].clientX; tyStart = e.touches[0].clientY;
      }, { passive: true });
      btn.addEventListener('touchend', function (e) {
        var dx = Math.abs(e.changedTouches[0].clientX - txStart);
        var dy = Math.abs(e.changedTouches[0].clientY - tyStart);
        if (dx < 10 && dy < 10) { e.preventDefault(); openProva(btn.dataset.src); }
      });
      btn.addEventListener('click', function () { openProva(btn.dataset.src); });
    });
    $('#provaLbClose').addEventListener('click', closeProva);
    $('#provaLbClose').addEventListener('touchend', function (e) { e.preventDefault(); closeProva(); });
    provaLb.addEventListener('click', function (e) { if (e.target === provaLb) closeProva(); });
  }

  /* ---------- teclado ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && provaLb && !provaLb.hidden) { provaLb.hidden = true; document.body.classList.remove('locked'); return; }
    var modal = !lb.hidden ? lb : (!wrap.hidden ? wrap : null);
    if (!modal) return;
    if (e.key === 'Escape') { modal === lb ? closePlayer() : closeDrawer(); return; }
    if (modal === lb && e.key === 'ArrowRight') show(idx + 1);
    if (modal === lb && e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'Tab') {
      var f = $$('button:not([hidden]):not([disabled]), a[href]', modal).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
})();
