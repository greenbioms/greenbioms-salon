/* 그린바이오 과학 살롱 — interactions (VOL.01 · 14편) */
(function () {
  'use strict';

  var fmt = function (s) {
    if (!isFinite(s) || s < 0) s = 0;
    s = Math.floor(s);
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : String(r));
  };

  var videos = Array.prototype.slice.call(document.querySelectorAll('video'));

  var pauseVideos = function (except) {
    videos.forEach(function (v) { if (v !== except) v.pause(); });
  };

  /* ---------- audio players ---------- */
  var players = Array.prototype.slice.call(document.querySelectorAll('[data-player]'));
  var audios = [];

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
      /* 전체 길이 문구는 HTML에 적힌 값을 그대로 둡니다(원본 길이와 반올림 기준이 달라지지 않도록). */
      if (dur && !dur.textContent.trim()) dur.textContent = fmt(Math.round(declared));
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
        pauseVideos(null);
        var playing = audio.play();
        if (playing && playing.catch) playing.catch(function () {});
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play', function () {
      p.classList.add('is-playing');
      btn.setAttribute('aria-label', baseLabel.replace('재생', '일시정지'));
      var card = p.closest('.music');
      if (card) card.classList.add('is-playing');
      audios.forEach(function (a) { if (a !== audio) a.pause(); });
      pauseVideos(null);
    });

    audio.addEventListener('pause', function () {
      p.classList.remove('is-playing');
      btn.setAttribute('aria-label', baseLabel);
      var card = p.closest('.music');
      if (card) card.classList.remove('is-playing');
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

  /* ---------- video chapters (편마다 독립) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-short]'), function (card) {
    var video = card.querySelector('video');
    if (!video) return;

    video.addEventListener('play', function () {
      audios.forEach(function (a) { a.pause(); });
      pauseVideos(video);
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
      /* Range 요청을 지원하지 않는 정적 서버를 위한 폴백: 한 번 blob으로 받아 그 안에서 이동 */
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

    Array.prototype.forEach.call(card.querySelectorAll('.chapters button[data-time]'), function (b) {
      b.addEventListener('click', function () {
        var t = parseFloat(b.getAttribute('data-time'));
        if (!isFinite(t)) return;
        audios.forEach(function (a) { a.pause(); });
        pauseVideos(video);
        jumpTo(t);
        video.focus({ preventScroll: true });
      });
    });
  });

  /* ---------- lightbox (작품마다) ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb ? lb.querySelector('img') : null;
  var lbCap = lb ? lb.querySelector('figcaption') : null;
  var lastFocus = null;

  var openLb = function (e) {
    if (!lb) return;
    e.preventDefault();
    var link = e.currentTarget;
    var src = link.getAttribute('href') || link.getAttribute('data-src');
    var inner = link.querySelector('img');
    var caption = link.getAttribute('data-caption');
    if (lbImg && src) lbImg.src = src;
    if (lbImg) {
      lbImg.alt = (inner && inner.alt) ? inner.alt : '4컷 만화 크게 보기';
    }
    if (lbCap && caption) lbCap.textContent = caption;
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

  Array.prototype.forEach.call(document.querySelectorAll('[data-lightbox]'), function (frame) {
    frame.addEventListener('click', openLb);
  });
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
