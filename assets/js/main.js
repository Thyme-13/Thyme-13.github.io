(function () {
  "use strict";

  var root = document.documentElement;

  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  document.querySelectorAll(".highlight").forEach(function (block) {
    var pre = block.querySelector("pre");
    if (!pre) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "COPY";
    btn.setAttribute("aria-label", "复制代码");
    btn.addEventListener("click", function () {
      var text = pre.innerText;
      var done = function (label) {
        btn.textContent = label;
        setTimeout(function () {
          btn.textContent = "COPY";
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          done("COPIED");
        }, function () {
          done("FAILED");
        });
      } else {
        done("FAILED");
      }
    });
    block.appendChild(btn);
  });

  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll('.toc-body a[href^="#"]')
  );
  if (tocLinks.length) {
    var map = new Map();
    tocLinks.forEach(function (a) {
      var id = decodeURIComponent(a.getAttribute("href").slice(1));
      var el = document.getElementById(id);
      if (el) map.set(el, a);
    });
    var heads = Array.from(map.keys());
    var current = null;
    var update = function () {
      if (!heads.length) return;
      var active = heads[0];
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].getBoundingClientRect().top <= 120) active = heads[i];
      }
      if (active === current) return;
      if (current && map.get(current)) map.get(current).classList.remove("is-current");
      if (map.get(active)) map.get(active).classList.add("is-current");
      current = active;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
  }

  var numToggle = document.querySelector(".toc-num-toggle");
  if (numToggle) {
    numToggle.addEventListener("click", function () {
      var body = numToggle.closest(".toc").querySelector(".toc-body");
      var hidden = body.classList.toggle("no-num");
      numToggle.textContent = hidden ? "显示编号" : "隐藏编号";
      numToggle.setAttribute("aria-pressed", hidden ? "true" : "false");
    });
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var NS = "http://www.w3.org/2000/svg";
  function mk(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  var svg = mk("svg", {
    "class": "bg-goo",
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none",
    "aria-hidden": "true",
  });
  var defs = mk("defs", {});
  defs.innerHTML =
    '<filter id="goo" x="-30%" y="-30%" width="160%" height="160%">' +
    '<feGaussianBlur stdDeviation="6"/>' +
    "</filter>" +
    '<radialGradient id="gA"><stop offset="0%" class="c1"/><stop offset="100%" class="c1t"/></radialGradient>' +
    '<radialGradient id="gB"><stop offset="0%" class="c2"/><stop offset="100%" class="c2t"/></radialGradient>' +
    '<radialGradient id="gC"><stop offset="0%" class="c3"/><stop offset="100%" class="c3t"/></radialGradient>';
  svg.appendChild(defs);

  var gooG = mk("g", { filter: "url(#goo)" });
  var cfg = [
    { fill: "url(#gA)", rx: 28, ry: 22 },
    { fill: "url(#gB)", rx: 24, ry: 19 },
    { fill: "url(#gC)", rx: 20, ry: 16 },
  ];
  var states = cfg.map(function (c) {
    var e = mk("ellipse", { fill: c.fill, cx: "50", cy: "50", rx: c.rx, ry: c.ry });
    gooG.appendChild(e);
    return { e: e, x: 28 + Math.random() * 44, y: 22 + Math.random() * 56, vx: 0, vy: 0, rx: c.rx, ry: c.ry };
  });
  svg.appendChild(gooG);
  document.body.appendChild(svg);

  if (!reduce.matches) {
    var drift = function () {
      states.forEach(function (s) {
        // 流动为主：随机游走，让光斑自然靠近融合、远离分离
        s.vx += (Math.random() - 0.5) * 0.12;
        s.vy += (Math.random() - 0.5) * 0.12;
        s.vx *= 0.99;
        s.vy *= 0.99;
        var sp = Math.hypot(s.vx, s.vy);
        var max = 0.35;
        if (sp > max) {
          s.vx *= max / sp;
          s.vy *= max / sp;
        }
        if (s.x < -10) s.vx += 0.2;
        if (s.x > 110) s.vx -= 0.2;
        if (s.y < -10) s.vy += 0.2;
        if (s.y > 110) s.vy -= 0.2;
        s.x += s.vx;
        s.y += s.vy;
        s.e.setAttribute("cx", s.x.toFixed(2));
        s.e.setAttribute("cy", s.y.toFixed(2));
      });
      requestAnimationFrame(drift);
    };
    requestAnimationFrame(drift);
  }

  var nav = document.querySelector(".home-nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var typed = Array.prototype.slice.call(
    document.querySelectorAll("[data-type-text]")
  );
  if (typed.length && !reduce.matches) {
    var texts = typed.map(function (el) {
      return el.textContent;
    });
    typed.forEach(function (el) {
      el.textContent = "";
    });
    var seq = 0;
    var next = function () {
      if (seq >= typed.length) return;
      var el = typed[seq];
      var str = texts[seq];
      var n = 0;
      var step = function () {
        n += 1;
        el.textContent = str.slice(0, n);
        if (n < str.length) {
          var cjk = /[\u4e00-\u9fa5]/.test(str.charAt(n - 1));
          setTimeout(step, cjk ? 85 : 40);
        } else {
          seq += 1;
          setTimeout(next, 200);
        }
      };
      step();
    };
    next();
  }
})();
