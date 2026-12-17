/* 그린바이오 과학 살롱 — interactions */
(function () {
  'use strict';

  var fmt = function (s) {
    if (!isFinite(s) || s < 0) s = 0;
    s = Math.floor(s);
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : String(r));
  };

  /* ---------- audio players ---------- */
  var players = Array.prototype.slice.call(document.querySelectorAll('[data-player]'));
  var audios = [];
  var musicCard = document.getElementById('musicCard');

  players.forEach(function (p) {
    var audio = p.querySelector('audio');
    var btn = p.querySelector('.player__btn');
    var seek = p.querySelector('.player__seek');
    var cur = p.querySelector('.player__cur');
    var dur = p.querySelector('.player__dur');
    if (!audio || !btn || !seek) return;

    p.classList.add('is-enhanced');
    audio.removeAttribute('controls');
    audios.push(audio);

    var baseLabel = btn.getAttribute('aria-label') || '재생';
    var declared = parseFloat(p.getAttribute('data-duration'));
    if (isFinite(declared) && declared > 0) {
      seek.max = declared;
      if (dur) dur.textContent = fmt(Math.round(declared));
    }

    var paint = function () {
      var max = parseFloat(seek.max) || 1;
      var value = parseFloat(seek.value) || 0;
      var pct = Math.max(0, Math.min(100, (value / max) * 100));
      seek.style.setProperty('--p', pct.toFixed(2) + '%');
    };

    var sync = function () {
      var c = audio.currentTime || 0;
      if (cur) cur.textContent = fmt(c);
      seek.value = c;
      paint();
    };

    btn.addEventListener('click', function () {
      if (audio.paused) {
        audios.forEach(function (a) { if (a !== audio) a.pause(); });
        var v = document.getElementById('shortVideo');
        if (v) v.pause();
        var playing = audio.play();
        if (playing && playing.catch) playing.catch(function () {});
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play', function () {
      p.classList.add('is-playing');
      btn.setAttribute('aria-label', baseLabel.replace('재생', '일시정지'));
      if (musicCard && p.closest('#musicCard')) musicCard.classList.add('is-playing');
      audios.forEach(function (a) { if (a !== audio) a.pause(); });
    });

    audio.addEventListener('pause', function () {
      p.classList.remove('is-playing');
      btn.setAttribute('aria-label', baseLabel);
      if (musicCard && p.closest('#musicCard')) musicCard.classList.remove('is-playing');
    });

    audio.addEventListener('ended', function () {
      p.classList.remove('is-playing');
      btn.setAttribute('aria-label', baseLabel);
      sync();
    });

    audio.addEventListener('timeupdate', sync);
    audio.addEventListener('loadedmetadata', sync);
    audio.addEventListener('durationchange', sync);

    seek.addEventListener('input', function () {
      var t = parseFloat(seek.value);
      if (isFinite(t)) {
        audio.currentTime = t;
        if (cur) cur.textContent = fmt(t);
        paint();
      }
    });

    sync();
  });

  /* ---------- video chapters ---------- */
  var video = document.getElementById('shortVideo');
  if (video) {
    video.addEventListener('play', function () {
      audios.forEach(function (a) { a.pause(); });
    });

    var blobFallback = false;

    var playFrom = function (t) {
      try { video.currentTime = t; } catch (e) {}
      var playing = video.play();
      if (playing && playing.catch) playing.catch(function () {});
    };

    var jumpTo = function (t) {
      var end = video.seekable.length ? video.seekable.end(video.seekable.length - 1) : 0;
      if (end >= t || blobFallback) { playFrom(t); return; }
      /* Some simple static servers do not answer HTTP Range requests, so the
         browser cannot seek. Fetch the clip once as a blob and seek inside it. */
      blobFallback = true;
      fetch(video.currentSrc || video.src)
        .then(function (r) {
          if (!r.ok) throw new Error('fetch failed');
          return r.blob();
        })
        .then(function (blob) {
          var url = URL.createObjectURL(blob);
          video.src = url;
          video.load();
          video.addEventListener('loadedmetadata', function () { playFrom(t); }, { once: true });
        })
        .catch(function () {
          blobFallback = false;
          playFrom(t);
        });
    };

    Array.prototype.forEach.call(document.querySelectorAll('.chapters button[data-time]'), function (b) {
      b.addEventListener('click', function () {
        var t = parseFloat(b.getAttribute('data-time'));
        if (!isFinite(t)) return;
        audios.forEach(function (a) { a.pause(); });
        jumpTo(t);
        video.focus({ preventScroll: true });
      });
    });
  }

  /* ---------- lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var frame = document.querySelector('[data-lightbox="toon"]');
  var lastFocus = null;

  var openLb = function (e) {
    if (!lb) return;
    if (e) e.preventDefault();
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add('is-locked');
    var close = lb.querySelector('.lightbox__close');
    if (close) close.focus();
  };
  var closeLb = function () {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  if (frame) frame.addEventListener('click', openLb);
  if (lb) {
    lb.addEventListener('click', function (e) {
      if (e.target === lb || (e.target.closest && e.target.closest('.lightbox__close'))) closeLb();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLb();
  });

  /* ---------- reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          ro.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- nav active state ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  if ('IntersectionObserver' in window && sections.length) {
    var no = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.getAttribute('id');
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    sections.forEach(function (s) { no.observe(s); });
  }

  /* ---------- progress ---------- */
  var bar = document.getElementById('progress');
  var onScroll = function () {
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (window.scrollY / h) * 100 : 0;
    bar.style.width = Math.max(0, Math.min(100, p)) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
