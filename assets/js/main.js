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
})();
