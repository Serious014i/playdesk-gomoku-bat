(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const SQUEAKS = ["eep!", "nice!", "flappy!", "hi!", "5 in a row!", "ooh!"];

  function el(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function buildBatSvg(kind) {
    const svg = el("svg", { class: "bat-svg", viewBox: "0 0 120 84" });
    el("path", { class: "wing wl", d: "M50 38 C38 22 22 18 6 24 C12 30 12 36 8 42 C16 40 20 44 20 50 C27 45 32 47 34 53 C39 47 45 46 50 48 Z" }, svg);
    el("path", { class: "wing wr", d: "M70 38 C82 22 98 18 114 24 C108 30 108 36 112 42 C104 40 100 44 100 50 C93 45 88 47 86 53 C81 47 75 46 70 48 Z" }, svg);
    el("path", { class: "ear", d: "M47 26 L44 10 L55 22 Z" }, svg);
    el("path", { class: "ear", d: "M73 26 L76 10 L65 22 Z" }, svg);
    el("path", { class: "ear-in", d: "M47.5 23 L46 14 L52 21 Z" }, svg);
    el("path", { class: "ear-in", d: "M72.5 23 L74 14 L68 21 Z" }, svg);
    el("ellipse", { class: "body", cx: 60, cy: 42, rx: 17, ry: 19 }, svg);
    el("ellipse", { class: "belly", cx: 60, cy: 49, rx: 9, ry: 9 }, svg);

    const eyes = el("g", { class: "open-eyes" }, svg);
    el("circle", { class: "eye", cx: 53, cy: 37, r: 6 }, eyes);
    el("circle", { class: "eye", cx: 67, cy: 37, r: 6 }, eyes);
    const pupils = el("g", { class: "pupils" }, eyes);
    el("circle", { class: "pupil", cx: 54, cy: 38, r: 3.4 }, pupils);
    el("circle", { class: "pupil", cx: 68, cy: 38, r: 3.4 }, pupils);
    el("circle", { class: "glint", cx: 55.3, cy: 36.4, r: 1.3 }, pupils);
    el("circle", { class: "glint", cx: 69.3, cy: 36.4, r: 1.3 }, pupils);
    const lids = el("g", { class: "lids" }, eyes);
    el("rect", { class: "lid-fill", x: 46, y: 30, width: 14, height: 0 }, lids);
    el("rect", { class: "lid-fill", x: 60, y: 30, width: 14, height: 0 }, lids);
    if (kind === "girl") {
      el("path", { class: "lash", d: "M47.5 33 l-3 -2.4 M48.6 31.4 l-2 -3 M72.5 33 l3 -2.4 M71.4 31.4 l2 -3" }, eyes);
    }

    el("ellipse", { class: "blush", cx: 48, cy: 45, rx: 3.2, ry: 2 }, svg);
    el("ellipse", { class: "blush", cx: 72, cy: 45, rx: 3.2, ry: 2 }, svg);
    el("path", { class: "smile", d: "M56 46 Q60 49.5 64 46" }, svg);
    el("path", { class: "fang", d: "M57 47.2 L58.2 50.5 L59.3 47.6 Z" }, svg);
    el("path", { class: "fang", d: "M60.7 47.6 L61.8 50.5 L63 47.2 Z" }, svg);

    if (kind === "boy") {
      const tie = el("g", { class: "tie" }, svg);
      el("path", { d: "M54 55.5 L59 58 L54 60.5 Z" }, tie);
      el("path", { d: "M66 55.5 L61 58 L66 60.5 Z" }, tie);
      el("circle", { cx: 60, cy: 58, r: 1.8 }, tie);
    } else {
      const bow = el("g", { class: "bow" }, svg);
      el("path", { d: "M72 15 L66 10 L66 20 Z" }, bow);
      el("path", { d: "M72 15 L78 10 L78 20 Z" }, bow);
      el("circle", { cx: 72, cy: 15, r: 2 }, bow);
    }
    return svg;
  }

  function createBatCompanion(layerEl) {
    let enabled = true;
    let isDay = false;
    const bats = [];

    function spawn(kind, startX, startY) {
      const pos = document.createElement("div");
      pos.className = "bat-pos " + kind;
      const tilt = document.createElement("div");
      tilt.className = "bat-tilt";
      const trick = document.createElement("div");
      trick.className = "bat-trick";
      const svg = buildBatSvg(kind);
      const say = document.createElement("span");
      say.className = "bat-say";
      const hit = document.createElement("span");
      hit.className = "bat-hit";
      hit.title = "Click for trick · Drag me anywhere!";

      trick.appendChild(svg);
      tilt.appendChild(trick);
      pos.appendChild(tilt);
      pos.appendChild(say);
      pos.appendChild(hit);
      layerEl.appendChild(pos);

      const b = {
        kind: kind,
        pos: pos,
        tilt: tilt,
        trick: trick,
        svg: svg,
        say: say,
        x: startX,
        y: startY,
        tx: startX,
        ty: startY,
        vx: 0,
        vy: 0,
        dragging: false,
        sayTimer: null,
        nextWanderAt: Date.now() + 1800 + Math.random() * 2500,
      };

      function speak(text) {
        b.say.textContent = text;
        b.say.classList.add("show");
        if (b.sayTimer) window.clearTimeout(b.sayTimer);
        b.sayTimer = window.setTimeout(function () {
          b.say.classList.remove("show");
        }, 1600);
      }

      function doTrick(name) {
        b.trick.classList.remove("loop", "spin");
        void b.trick.offsetWidth;
        b.trick.classList.add(name || (Math.random() > 0.5 ? "loop" : "spin"));
        window.setTimeout(function () {
          b.trick.classList.remove("loop", "spin");
        }, 1100);
      }

      b.speak = speak;
      b.doTrick = doTrick;

      // Drag or click interaction
      let downX = 0;
      let downY = 0;
      let moved = false;

      hit.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        e.stopPropagation();
        b.dragging = true;
        pos.classList.add("dragging");
        downX = e.clientX;
        downY = e.clientY;
        moved = false;
        hit.setPointerCapture(e.pointerId);
      });

      hit.addEventListener("pointermove", function (e) {
        if (!b.dragging) return;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) moved = true;
        b.x = e.clientX - 34;
        b.y = e.clientY - 34;
        b.tx = b.x;
        b.ty = b.y;
      });

      hit.addEventListener("pointerup", function (e) {
        if (!b.dragging) return;
        b.dragging = false;
        pos.classList.remove("dragging");
        try { hit.releasePointerCapture(e.pointerId); } catch (_) {}
        if (!moved) {
          speak(SQUEAKS[Math.floor(Math.random() * SQUEAKS.length)]);
          doTrick();
          if (window.GomokuAudio && window.GomokuAudio.playHint) window.GomokuAudio.playHint();
        }
      });

      // Occasional eye blink
      window.setInterval(function () {
        if (!enabled || isDay) return;
        b.svg.classList.add("blink");
        window.setTimeout(function () { b.svg.classList.remove("blink"); }, 360);
      }, 4800 + Math.round(Math.random() * 2400));

      bats.push(b);
    }

    function pickEdgeTarget(b) {
      const w = Math.max(300, window.innerWidth - 80);
      const h = Math.max(220, window.innerHeight - 90);
      // Prefer flying gracefully near top/edges so they never block the center of the board
      const zones = [
        [24 + Math.random() * (w * 0.25), 54 + Math.random() * 80],
        [w * 0.62 + Math.random() * (w * 0.34), 54 + Math.random() * 90],
        [18 + Math.random() * 60, h * 0.45 + Math.random() * (h * 0.4)],
      ];
      const pick = zones[Math.floor(Math.random() * zones.length)];
      b.tx = Math.max(8, Math.min(w, pick[0]));
      b.ty = Math.max(44, Math.min(h, pick[1]));
      b.nextWanderAt = Date.now() + 3400 + Math.random() * 3800;
    }

    spawn("boy", 36, 62);
    spawn("girl", Math.max(120, window.innerWidth - 130), 68);

    function step() {
      const visible = enabled && !isDay;
      layerEl.style.display = visible ? "block" : "none";
      if (visible) {
        const now = Date.now();
        for (let i = 0; i < bats.length; i++) {
          const b = bats[i];
          if (!b.dragging) {
            if (now >= b.nextWanderAt) pickEdgeTarget(b);
            const dx = b.tx - b.x;
            const dy = b.ty - b.y;
            b.vx = b.vx * 0.92 + dx * 0.0045;
            b.vy = b.vy * 0.92 + dy * 0.0045;
            const speed = Math.hypot(b.vx, b.vy);
            if (speed > 3.2) {
              b.vx = (b.vx / speed) * 3.2;
              b.vy = (b.vy / speed) * 3.2;
            }
            b.x += b.vx;
            b.y += b.vy;
            const tiltDeg = Math.max(-18, Math.min(18, b.vx * 5));
            b.tilt.style.transform = "rotate(" + tiltDeg.toFixed(1) + "deg)";
          }
          b.pos.style.transform = "translate3d(" + Math.round(b.x) + "px," + Math.round(b.y) + "px,0)";
        }
      }
      window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);

    return {
      isEnabled: function () { return enabled; },
      toggle: function () {
        enabled = !enabled;
        return enabled;
      },
      setDayMode: function (day) {
        isDay = Boolean(day);
      },
      reactToMove: function () {
        if (!enabled || isDay || bats.length === 0) return;
        if (Math.random() < 0.25) {
          const b = bats[Math.floor(Math.random() * bats.length)];
          pickEdgeTarget(b);
        }
      },
      celebrateWin: function () {
        if (!enabled || isDay) return;
        bats.forEach(function (b, idx) {
          b.doTrick(idx === 0 ? "loop" : "spin");
          b.speak(idx === 0 ? "gg!" : "yay!");
        });
      },
    };
  }

  window.GomokuBats = {
    create: createBatCompanion,
  };
})();
