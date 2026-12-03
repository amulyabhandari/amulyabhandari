/* All effects run locally. Content and navigation work without JavaScript. */
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  let introOpen = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = document.querySelector('.motion-toggle');
  const canvas = document.querySelector('.data-background');
  const context = canvas ? canvas.getContext('2d', {alpha: true}) : null;
  const alphabet = '01DATAISQLPYTHONETL{}';
  let manuallyPaused = false;
  let animationFrame = 0;
  let lastFrame = 0;
  let clock = 0;
  let width = 0;
  let height = 0;
  let streams = [];
  const decoding = new Map();
  const chunks = [];
  const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  let pointerFrame = 0;
  let lastTilt = null;
  const resetDepth = () => {
    if (lastTilt) {
      lastTilt.style.setProperty('--tilt-x', '0deg');
      lastTilt.style.setProperty('--tilt-y', '0deg');
      lastTilt = null;
    }
  };
  const reveal = (element) => { element.dataset.reveal = 'visible'; };
  const canAnimate = () => !manuallyPaused && !reducedMotion.matches && !document.hidden && !introOpen;

  const finishDecode = (chunk) => {
    chunk.element.classList.remove('is-decoding');
    chunk.overlay.textContent = chunk.original;
    decoding.delete(chunk);
  };
  const decode = (chunk) => {
    if (!canAnimate()) return;
    chunk.element.classList.add('is-decoding');
    decoding.set(chunk, clock);
  };

  // Keep the real heading text in place for accessibility and stable layout.
  // Only its decorative, aria-hidden overlay is scrambled.
  document.querySelectorAll('h1, h2:not(.intro-greeting), .eyebrow').forEach((heading) => {
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      if (walker.currentNode.textContent.trim()) nodes.push(walker.currentNode);
    }
    const headingChunks = nodes.map((node) => {
      const original = node.textContent;
      const element = document.createElement('span');
      element.className = 'decode-chunk';
      const real = document.createElement('span');
      real.className = 'decode-real';
      real.textContent = original;
      const overlay = document.createElement('span');
      overlay.className = 'decode-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.textContent = original;
      element.append(real, overlay);
      node.replaceWith(element);
      const chunk = {element, overlay, original};
      chunks.push(chunk);
      return chunk;
    });
    heading.addEventListener('pointerenter', () => headingChunks.forEach(decode));
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (!introOpen && entries.some((entry) => entry.isIntersecting)) {
          headingChunks.forEach(decode);
          observer.disconnect();
        }
      }, {threshold: 0.25});
      observer.observe(heading);
    }
  });

  // Stage the sections once; ordinary HTML stays visible when effects are unavailable.
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !introOpen) {
          reveal(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12, rootMargin: '0px 0px -16px 0px'});
    revealTargets.forEach((element, i) => {
      element.style.setProperty('--reveal-delay', `${i % 3 * 80}ms`);
      element.dataset.reveal = 'waiting';
      revealObserver.observe(element);
    });
  } else revealTargets.forEach(reveal);

  // A small amount of depth follows a mouse or trackpad. Touch keeps the full photo still.
  document.addEventListener('pointermove', (event) => {
    if (!canAnimate() || !finePointer.matches || pointerFrame) return;
    const x = event.clientX;
    const y = event.clientY;
    const target = event.target instanceof Element ? event.target : null;
    pointerFrame = window.requestAnimationFrame(() => {
      pointerFrame = 0;
      if (!canAnimate()) return;
      root.style.setProperty('--cursor-x', `${x}px`);
      root.style.setProperty('--cursor-y', `${y}px`);
      const depth = target && target.closest('[data-depth]');
      if (depth !== lastTilt) resetDepth();
      if (depth) {
        const rect = depth.getBoundingClientRect();
        const px = Math.max(-0.5, Math.min(0.5, (x - rect.left) / rect.width - 0.5));
        const py = Math.max(-0.5, Math.min(0.5, (y - rect.top) / rect.height - 0.5));
        depth.style.setProperty('--tilt-x', `${-py * 10}deg`);
        depth.style.setProperty('--tilt-y', `${px * 12}deg`);
        lastTilt = depth;
      }
      const spot = target && target.closest('[data-spotlight]');
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty('--spot-x', `${x - rect.left}px`);
        spot.style.setProperty('--spot-y', `${y - rect.top}px`);
      }
    });
  }, {passive: true});
  document.addEventListener('pointerleave', resetDepth);

  const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
  const updateScroll = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    root.style.setProperty('--scroll-progress', distance > 0 ? String(window.scrollY / distance) : '0');
    let active = null;
    navLinks.forEach((link) => {
      const section = document.querySelector(link.getAttribute('href'));
      if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.45) active = link;
    });
    navLinks.forEach((link) => {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => { scrollFrame = 0; updateScroll(); });
  }, {passive: true});
  window.addEventListener('resize', updateScroll, {passive: true});
  updateScroll();

  const resize = () => {
    if (!context) return;
    width = window.innerWidth;
    height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const count = Math.max(6, Math.floor(width / 66));
    streams = Array.from({length: count}, (_, i) => ({
      x: (i + 0.5) * width / count,
      offset: ((i * 193) % (height + 230)) - 150,
      speed: 0.016 + (i % 5) * 0.004,
      seed: i * 7,
      length: 7 + i % 5
    }));
    drawField();
  };
  const drawField = () => {
    if (!context) return;
    context.clearRect(0, 0, width, height);
    context.font = '13px ui-monospace, SFMono-Regular, Consolas, monospace';
    context.textAlign = 'center';
    for (const stream of streams) {
      const y = ((stream.offset + clock * stream.speed) % (height + 240) + height + 240) % (height + 240) - 110;
      for (let j = 0; j < stream.length; j++) {
        const char = alphabet[(stream.seed + j * 3 + Math.floor(clock / 420)) % alphabet.length];
        const opacity = (1 - j / stream.length) * 0.38;
        context.fillStyle = j === 0 ? `rgba(111,199,255,${opacity})` : `rgba(45,137,232,${opacity})`;
        context.fillText(char, stream.x, y - j * 20);
      }
    }
  };
  const tick = (now) => {
    if (!canAnimate()) { animationFrame = 0; return; }
    if (!lastFrame || now - lastFrame >= 50) {
      clock += lastFrame ? Math.min(now - lastFrame, 100) : 50;
      lastFrame = now;
      drawField();
      for (const [chunk, start] of decoding) {
        const progress = Math.min((clock - start) / 650, 1);
        if (progress >= 1) { finishDecode(chunk); continue; }
        const revealed = Math.floor(progress * chunk.original.length);
        chunk.overlay.textContent = Array.from(chunk.original, (char, i) => (
          i < revealed || /\s|[.,/&–—]/.test(char) ? char : alphabet[Math.floor(Math.random() * alphabet.length)]
        )).join('');
      }
    }
    animationFrame = window.requestAnimationFrame(tick);
  };
  const syncMotion = () => {
    const paused = manuallyPaused || reducedMotion.matches;
    root.dataset.motion = paused || document.hidden ? 'paused' : 'playing';
    if (toggle) {
      toggle.hidden = reducedMotion.matches;
      const label = manuallyPaused ? 'Play animation' : 'Pause animation';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    }
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    lastFrame = 0;
    if (canAnimate()) animationFrame = window.requestAnimationFrame(tick);
    else {
      chunks.forEach(finishDecode);
      resetDepth();
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      if (paused) revealTargets.forEach(reveal);
    }
  };
  if (toggle) toggle.addEventListener('click', () => {
    manuallyPaused = !manuallyPaused;
    syncMotion();
  });
  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  window.addEventListener('resize', resize, {passive: true});
  resize();
  syncMotion();

  document.querySelectorAll('img[data-photo]').forEach((img) => {
    const frame = img.closest('.photo-frame');
    if (!frame) return;
    const ready = () => frame.classList.remove('is-loading');
    img.addEventListener('load', ready);
    img.addEventListener('error', ready);
    if (!img.complete) frame.classList.add('is-loading');
  });
  const pageReady = () => { root.dataset.ready = 'true'; };
  if (document.readyState === 'complete') pageReady();
  else window.addEventListener('load', pageReady, {once: true});
  window.setTimeout(pageReady, 2500);

  // A short drum-to-Namaste sequence, with an unconditional 3.2-second exit.
  // Native dialog supplies focus trapping and an accessible dismissal control.
  const intro = document.querySelector('#welcome-intro');
  if (intro && typeof intro.showModal === 'function') {
    const sprite = intro.querySelector('.intro-sprite');
    const skip = intro.querySelector('.intro-skip');
    const seenKey = 'amulya-welcome-v2';
    let autoClose = 0;
    let frameTimers = [];
    let assetTimeout = 0;
    let sequenceStarted = false;
    let previousFocus = null;
    const closeIntro = () => { if (intro.open) intro.close(); };
    const finishIntro = () => {
      if (!introOpen) return;
      introOpen = false;
      delete root.dataset.intro;
      window.clearTimeout(autoClose);
      frameTimers.forEach((timer) => window.clearTimeout(timer));
      frameTimers = [];
      window.clearTimeout(assetTimeout);
      syncMotion();
      revealTargets.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) reveal(element);
      });
      chunks.forEach((chunk) => {
        const rect = chunk.element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) decode(chunk);
      });
      const focusTarget = previousFocus && previousFocus !== document.body && previousFocus.isConnected
        ? previousFocus : document.querySelector('#main');
      if (focusTarget) focusTarget.focus({preventScroll: true});
    };
    const showIntro = () => {
      if (intro.open) return;
      previousFocus = document.activeElement;
      sequenceStarted = false;
      intro.dataset.phase = 'drumming';
      sprite.style.left = '0%';
      sprite.style.top = '0%';
      introOpen = true;
      root.dataset.intro = 'open';
      try { intro.showModal(); }
      catch { introOpen = false; delete root.dataset.intro; return; }
      try { window.sessionStorage.setItem(seenKey, '1'); } catch { /* Storage is optional. */ }
      syncMotion();
      autoClose = window.setTimeout(closeIntro, 3200);
      const frame = (index) => {
        sprite.style.left = `${-(index % 3) * 100}%`;
        sprite.style.top = `${-Math.floor(index / 3) * 100}%`;
      };
      const beginSequence = () => {
        if (!intro.open || sequenceStarted) return;
        sequenceStarted = true;
        window.clearTimeout(assetTimeout);
        const steps = [[120,1],[260,2],[400,1],[540,2],[680,0],[820,1],[960,2],[1120,3],[1380,4],[1840,5]];
        frameTimers = steps.map(([delay,index]) => window.setTimeout(() => {
          if (!intro.open) return;
          frame(index);
          if (index >= 4) intro.dataset.phase = 'namaste';
        }, delay));
      };
      if (sprite.complete && sprite.naturalWidth > 0) beginSequence();
      else {
        sprite.addEventListener('load', beginSequence, {once: true});
        sprite.addEventListener('error', closeIntro, {once: true});
        // A missing or slow decorative asset must never hold up the website.
        assetTimeout = window.setTimeout(closeIntro, 900);
      }
    };
    skip.addEventListener('click', closeIntro);
    intro.addEventListener('cancel', (event) => { event.preventDefault(); closeIntro(); });
    intro.addEventListener('close', finishIntro);
    window.addEventListener('pageshow', (event) => { if (event.persisted) closeIntro(); });
    let seen = false;
    try { seen = window.sessionStorage.getItem(seenKey) === '1'; } catch { /* Keep the skip control available. */ }
    const isHomeEntry = !window.location.hash || ['#home', '#main'].includes(window.location.hash);
    if (!seen && isHomeEntry && !reducedMotion.matches) showIntro();
  }

})();
