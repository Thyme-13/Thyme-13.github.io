(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------- 语言 ---------------- */
  /* 固定界面文案由 CSS 的 .i18n-zh/.i18n-en 切换，脚本同步 title/meta/无障碍属性 */
  function isEn() { return root.dataset.lang === "en"; }
  function t(zh, en) { return isEn() ? en : zh; }
  function applyLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang === "en" ? "en" : "zh-CN";
    var en = lang === "en";
    var titleEl = document.querySelector("title");
    if (titleEl && titleEl.dataset.i18nZh) {
      titleEl.textContent = en ? titleEl.dataset.i18nEn : titleEl.dataset.i18nZh;
    }
    document.querySelectorAll("[data-i18n-content-zh]").forEach(function (el) {
      el.setAttribute("content", en ? el.dataset.i18nContentEn : el.dataset.i18nContentZh);
    });
    document.querySelectorAll("[data-i18n-aria-zh]").forEach(function (el) {
      el.setAttribute("aria-label", en ? el.dataset.i18nAriaEn : el.dataset.i18nAriaZh);
    });
    document.querySelectorAll("[data-i18n-title-zh]").forEach(function (el) {
      el.setAttribute("title", en ? el.dataset.i18nTitleEn : el.dataset.i18nTitleZh);
    });
    document.querySelectorAll("[data-i18n-placeholder-zh]").forEach(function (el) {
      el.setAttribute("placeholder", en ? el.dataset.i18nPlaceholderEn : el.dataset.i18nPlaceholderZh);
    });
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }
  /* 每次进入站点默认中文；SPA 站内跳转期间保留当前会话的语言选择，刷新后回到中文 */
  try { localStorage.removeItem("lang"); } catch (e) {}
  applyLang("zh");

  /* ---------------- 主题 / 语言切换：柔和过渡 ---------------- */
  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }
  var langSwitchTimer = null;
  var langSwitchEndTimer = null;
  var targetLang = root.dataset.lang === "en" ? "en" : "zh";
  function switchLang(next) {
    targetLang = next;
    if (langSwitchTimer) clearTimeout(langSwitchTimer);
    if (langSwitchEndTimer) clearTimeout(langSwitchEndTimer);
    if (reduce.matches) {
      root.classList.remove("lang-out", "lang-in");
      applyLang(next);
      return;
    }
    // 先柔和淡出当前语言，再切换 DOM 文案并淡入新语言，避免整页重影
    root.classList.remove("lang-in");
    root.classList.add("lang-out");
    langSwitchTimer = setTimeout(function () {
      langSwitchTimer = null;
      applyLang(targetLang);
      root.classList.remove("lang-out");
      root.classList.add("lang-in");
      langSwitchEndTimer = setTimeout(function () {
        root.classList.remove("lang-in");
        langSwitchEndTimer = null;
      }, 280);
    }, 110);
  }

  var themeVtToken = 0;
  var themeFallbackTimer = null;
  function switchTheme(next, btn, e) {
    remember("theme", next);
    var apply = function () { root.dataset.theme = next; };
    if (typeof document.startViewTransition !== "function" || reduce.matches) {
      root.classList.add("theme-anim");
      apply();
      if (themeFallbackTimer) clearTimeout(themeFallbackTimer);
      themeFallbackTimer = setTimeout(function () {
        root.classList.remove("theme-anim");
      }, 460);
      return;
    }
    var rect = btn && btn.getBoundingClientRect ? btn.getBoundingClientRect() : null;
    var pointer = e && e.detail > 0 && typeof e.clientX === "number";
    var x = pointer ? e.clientX : (rect ? rect.left + rect.width / 2 : window.innerWidth - 48);
    var y = pointer ? e.clientY : (rect ? rect.top + rect.height / 2 : 44);
    var radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    var token = ++themeVtToken;
    var vt;
    try {
      vt = document.startViewTransition(apply);
    } catch (err) {
      root.classList.add("theme-anim");
      apply();
      themeFallbackTimer = setTimeout(function () {
        root.classList.remove("theme-anim");
      }, 460);
      return;
    }
    vt.ready.then(function () {
      if (token !== themeVtToken) return;
      try {
        root.animate(
          {
            clipPath: [
              "circle(0px at " + x + "px " + y + "px)",
              "circle(" + radius + "px at " + x + "px " + y + "px)",
            ],
          },
          {
            duration: 560,
            easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      } catch (err) {}
    }).catch(function () {});
  }

  /* ---------------- 文章宽度（窄 / 标准 / 宽） ---------------- */
  var READ_WIDTHS = ["narrow", "normal", "wide"];
  function applyReadWidth(w, persist) {
    if (READ_WIDTHS.indexOf(w) < 0) w = "normal";
    root.dataset.readWidth = w;
    document.querySelectorAll(".width-ctl button").forEach(function (b) {
      var on = b.dataset.readWidth === w;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (persist) remember("readWidth", w);
  }

  /* ---------------- 全局交互（事件委托，跨页面常驻） ---------------- */
  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var widthBtn = target.closest(".width-ctl button");
    if (widthBtn) {
      applyReadWidth(widthBtn.dataset.readWidth, true);
      return;
    }
    var langBtn = target.closest(".lang-toggle");
    if (langBtn) {
      switchLang(targetLang === "en" ? "zh" : "en");
      return;
    }
    var themeBtn = target.closest(".theme-toggle");
    if (themeBtn) {
      switchTheme(root.dataset.theme === "dark" ? "light" : "dark", themeBtn, e);
    }
  });

  /* ---------------- 流动光斑背景（整站常驻，不随页面切换重建） ---------------- */
  var NS = "http://www.w3.org/2000/svg";
  function mk(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  (function initGoo() {
    if (document.querySelector(".bg-goo")) return;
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
  })();

  /* ---------------- 页面级清理：切页前撤销旧监听与计时器 ---------------- */
  var pageCleanups = [];
  var pageTimers = [];

  function on(target, type, fn, opts) {
    target.addEventListener(type, fn, opts);
    pageCleanups.push(function () {
      target.removeEventListener(type, fn, opts);
    });
  }
  function later(fn, ms) {
    var id = setTimeout(fn, ms);
    pageTimers.push(id);
    return id;
  }
  function teardownPage() {
    pageCleanups.forEach(function (f) {
      try { f(); } catch (e) {}
    });
    pageCleanups = [];
    pageTimers.forEach(function (id) { clearTimeout(id); });
    pageTimers = [];
  }

  /* ---------------- 页面组件初始化（首屏与每次现场渲染后都会执行） ---------------- */
  function initCopyButtons() {
    document.querySelectorAll(".highlight").forEach(function (block) {
      if (block.querySelector(".copy-btn")) return;
      var pre = block.querySelector("pre");
      if (!pre) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "COPY";
      btn.setAttribute("data-i18n-aria-zh", "复制代码");
      btn.setAttribute("data-i18n-aria-en", "Copy code");
      btn.setAttribute("aria-label", t("复制代码", "Copy code"));
      btn.addEventListener("click", function () {
        var text = pre.innerText;
        var done = function (label) {
          btn.textContent = label;
          setTimeout(function () { btn.textContent = "COPY"; }, 1600);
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
  }

  function initToc() {
    var tocLinks = Array.prototype.slice.call(
      document.querySelectorAll('.toc-body a[href^="#"]')
    );
    if (tocLinks.length) {
      var map = new Map();
      tocLinks.forEach(function (a) {
        var raw = a.getAttribute("href").slice(1);
        var id;
        try { id = decodeURIComponent(raw); } catch (e) { id = raw; }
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
      on(window, "scroll", update, { passive: true });
      on(window, "resize", update, { passive: true });
    }

    var numToggle = document.querySelector(".toc-num-toggle");
    if (numToggle) {
      var toc = numToggle.closest(".toc");
      var numBody = toc ? toc.querySelector(".toc-body") : null;
      if (numBody) {
        var syncNumLabel = function () {
          var hidden = numBody.classList.contains("no-num");
          var en = root.dataset.lang === "en";
          numToggle.textContent = en
            ? (hidden ? numToggle.dataset.labelShowEn : numToggle.dataset.labelHideEn)
            : (hidden ? numToggle.dataset.labelShowZh : numToggle.dataset.labelHideZh);
          numToggle.setAttribute("aria-pressed", hidden ? "true" : "false");
        };
        numToggle.addEventListener("click", function () {
          numBody.classList.toggle("no-num");
          syncNumLabel();
        });
        on(document, "langchange", syncNumLabel);
        syncNumLabel();
      }
    }
  }

  /* 欢迎页命令行：只按关键字（标题/简介/标签/正文）与标签名检索 */
  function initHomeSearch(tdir) {
    var input = tdir.querySelector(".tdir-input");
    var tree = tdir.querySelector(".tdir-tree");
    var results = tdir.querySelector(".tdir-results");
    var dataEl = document.getElementById("tdir-index");
    if (!input || !tree || !results || !dataEl) return;
    var data;
    try { data = JSON.parse(dataEl.textContent); } catch (e) { return; }
    function lower(v) { return String(v == null ? "" : v).toLowerCase(); }
    var posts = (data.posts || []).map(function (p) {
      var g = Array.isArray(p.g) ? p.g : [];
      return {
        u: p.u,
        t: p.t || "",
        te: p.te || p.t || "",
        g: g,
        hay: lower([p.t, p.te, p.d, p.de, p.c, g.join(" ")].join(" \n")),
      };
    });
    var tags = (data.tags || []).map(function (g) {
      return { u: g.u, n: g.n || "", c: g.c || 0, hay: lower(g.n) };
    });

    function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
    function appendHighlighted(parent, text, tokens) {
      if (!tokens.length) { parent.textContent = text; return; }
      var re = new RegExp("(" + tokens.map(escapeRe).join("|") + ")", "gi");
      var last = 0, m;
      while ((m = re.exec(text))) {
        if (m.index > last) parent.appendChild(document.createTextNode(text.slice(last, m.index)));
        var mark = document.createElement("mark");
        mark.textContent = m[0];
        parent.appendChild(mark);
        last = m.index + m[0].length;
        if (!m[0].length) re.lastIndex++;
      }
      if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
    }

    function addRow(list, kind, title, meta, href, index, tokens) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "tdir-res";
      a.href = href;
      a.style.setProperty("--ri", index);
      var k = document.createElement("span");
      k.className = "tdir-res-kind";
      k.textContent = kind;
      var main = document.createElement("span");
      main.className = "tdir-res-main";
      var ttl = document.createElement("span");
      ttl.className = "tdir-res-title";
      appendHighlighted(ttl, title, tokens);
      var mt = document.createElement("span");
      mt.className = "tdir-res-meta";
      mt.textContent = meta;
      main.appendChild(ttl);
      main.appendChild(mt);
      a.appendChild(k);
      a.appendChild(main);
      li.appendChild(a);
      list.appendChild(li);
    }

    function render() {
      var raw = input.value.trim();
      var tokens = lower(raw).split(/\s+/).filter(Boolean);
      if (!tokens.length) {
        results.hidden = true;
        results.textContent = "";
        tree.hidden = false;
        tdir.classList.remove("is-searching");
        return;
      }
      tdir.classList.add("is-searching");
      tree.hidden = true;
      results.hidden = false;
      results.textContent = "";

      var tagHits = tags.filter(function (g) {
        return tokens.every(function (tk) { return g.hay.indexOf(tk) !== -1; });
      });
      var postHits = posts.filter(function (p) {
        return tokens.every(function (tk) { return p.hay.indexOf(tk) !== -1; });
      });
      var total = tagHits.length + postHits.length;

      var head = document.createElement("p");
      head.className = "tdir-res-head";
      head.setAttribute("aria-live", "polite");
      var cmd = document.createElement("b");
      cmd.textContent = 'grep "' + raw + '" ~/thyme';
      head.appendChild(cmd);
      head.appendChild(document.createTextNode(
        " · " + (isEn() ? total + (total === 1 ? " match" : " matches") : total + " 条结果")
      ));
      var caret = document.createElement("em");
      caret.setAttribute("aria-hidden", "true");
      head.appendChild(caret);
      results.appendChild(head);

      if (!total) {
        var empty = document.createElement("p");
        empty.className = "tdir-res-empty";
        empty.textContent = t("没有匹配的文章或标签。", "No matching posts or tags.");
        results.appendChild(empty);
        return;
      }

      var ul = document.createElement("ul");
      ul.className = "tdir-res-list";
      var idx = 0;
      var en = isEn();
      tagHits.forEach(function (g) {
        addRow(ul, "tag", "#" + g.n, t(g.c + " 篇", g.c + (g.c === 1 ? " post" : " posts")), g.u, idx++, tokens);
      });
      postHits.forEach(function (p) {
        var meta = p.g.length ? p.g.map(function (x) { return "#" + x; }).join(" ") : p.u;
        addRow(ul, "post", en ? (p.te || p.t) : p.t, meta, p.u, idx++, tokens);
      });
      results.appendChild(ul);
    }

    input.addEventListener("input", render);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        input.value = "";
        render();
      } else if (e.key === "Enter") {
        var first = results.querySelector("a.tdir-res");
        if (first) {
          e.preventDefault();
          first.click();
        }
      } else if (e.key === "ArrowDown") {
        var target = results.querySelector("a.tdir-res");
        if (target) {
          e.preventDefault();
          target.focus();
        }
      }
    });
    on(document, "langchange", function () {
      if (input.value.trim()) render();
    });
  }

  /* 首页：初始留白，滚轮下滑后在留白区逐行渲染目录树 */
  function initHome() {
    var tdir = document.querySelector(".tdir");
    var main = document.getElementById("welcome-main");
    if (!tdir || !main) return;
    var rows = tdir.querySelectorAll(".tdir-head, .tdir-row, .tdir-child");
    for (var i = 0; i < rows.length; i++) rows[i].style.setProperty("--i", i);
    initHomeSearch(tdir);
    var started = false;
    var offs = [];
    function listen(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      offs.push(function () { target.removeEventListener(type, fn, opts); });
    }
    function clear() {
      offs.forEach(function (f) { f(); });
      offs = [];
    }
    pageCleanups.push(clear);
    var touchY = 0;
    function reveal() {
      if (started) return;
      started = true;
      clear();
      tdir.classList.remove("is-armed");
      tdir.classList.add("is-live");
      main.classList.add("is-revealed");
    }
    function onWheel(e) {
      if (e.deltaY > 0) {
        if (e.cancelable) e.preventDefault();
        reveal();
      }
    }
    function onKey(e) {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        reveal();
      }
    }
    function onTouchStart(e) {
      if (e.touches && e.touches.length) touchY = e.touches[0].clientY;
    }
    function onTouchMove(e) {
      if (e.touches && e.touches.length && touchY - e.touches[0].clientY > 24) reveal();
    }
    tdir.classList.add("is-armed");
    listen(window, "wheel", onWheel, { passive: false });
    listen(window, "keydown", onKey);
    listen(window, "touchstart", onTouchStart, { passive: true });
    listen(window, "touchmove", onTouchMove, { passive: true });
  }

  /* ---------------- Mermaid 图表：按需加载、跟随明暗主题 ---------------- */
  var mermaidScriptPromise = null;
  var mermaidRenderToken = 0;
  var mermaidSeq = 0;

  function loadMermaid() {
    if (window.mermaid) return Promise.resolve(window.mermaid);
    if (mermaidScriptPromise) return mermaidScriptPromise;
    mermaidScriptPromise = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = "/js/mermaid.min.js";
      script.async = true;
      script.onload = function () {
        if (window.mermaid) resolve(window.mermaid);
        else { mermaidScriptPromise = null; reject(new Error("mermaid unavailable")); }
      };
      script.onerror = function () {
        mermaidScriptPromise = null;
        reject(new Error("mermaid load failed"));
      };
      document.head.appendChild(script);
    });
    return mermaidScriptPromise;
  }

  function mermaidConfig() {
    var cs = getComputedStyle(root);
    var v = function (name) { return cs.getPropertyValue(name).trim(); };
    var paper = v("--paper");
    var ink = v("--ink");
    var inkSoft = v("--ink-soft");
    var line = v("--line-strong");
    var accent = v("--accent");
    var accentSoft = v("--accent-soft");
    var card = v("--card") || paper;
    return {
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      fontFamily: '"Inter", "LXGW WenKai", "PingFang SC", "Microsoft YaHei", sans-serif',
      themeVariables: {
        background: paper,
        mainBkg: accentSoft,
        primaryColor: accentSoft,
        primaryTextColor: ink,
        primaryBorderColor: accent,
        secondaryColor: card,
        secondaryTextColor: ink,
        secondaryBorderColor: line,
        tertiaryColor: paper,
        tertiaryTextColor: inkSoft,
        tertiaryBorderColor: line,
        lineColor: accent,
        textColor: ink,
        nodeTextColor: ink,
        edgeLabelBackground: paper,
        clusterBkg: card,
        clusterBorder: line,
        titleColor: ink,
        fontSize: "14px"
      },
      flowchart: {
        htmlLabels: true,
        curve: "basis",
        useMaxWidth: true,
        padding: 14,
        nodeSpacing: 42,
        rankSpacing: 46
      }
    };
  }

  function mermaidFallback(holder) {
    var src = holder.getAttribute("data-src") || "";
    holder.classList.remove("is-loading", "is-rendered");
    holder.classList.add("is-error");
    holder.textContent = "";
    var pre = document.createElement("pre");
    var code = document.createElement("code");
    code.className = "language-mermaid";
    code.textContent = src;
    pre.appendChild(code);
    holder.appendChild(pre);
  }

  function renderMermaidDiagrams() {
    var holders = Array.prototype.slice.call(document.querySelectorAll(".mermaid-diagram"));
    if (!holders.length) return;
    var token = ++mermaidRenderToken;
    loadMermaid().then(function (mermaid) {
      if (token !== mermaidRenderToken) return;
      try { mermaid.initialize(mermaidConfig()); } catch (e) {}
      var chain = Promise.resolve();
      holders.forEach(function (holder) {
        var src = holder.getAttribute("data-src") || "";
        if (!src) return;
        chain = chain.then(function () {
          if (token !== mermaidRenderToken) return;
          holder.classList.add("is-loading");
          var id = "mmd-" + (++mermaidSeq);
          return mermaid.render(id, src).then(function (result) {
            if (token !== mermaidRenderToken) return;
            holder.innerHTML = result.svg;
            holder.classList.remove("is-loading", "is-error");
            holder.classList.add("is-rendered");
            if (result.bindFunctions) {
              try { result.bindFunctions(holder); } catch (e) {}
            }
          }).catch(function () {
            if (token !== mermaidRenderToken) return;
            mermaidFallback(holder);
          });
        });
      });
    }).catch(function () {
      if (token !== mermaidRenderToken) return;
      holders.forEach(mermaidFallback);
    });
  }

  function initMermaid() {
    var codes = document.querySelectorAll(
      "#main code.language-mermaid, #main code[data-lang=\"mermaid\"]"
    );
    if (!codes.length) return;
    Array.prototype.forEach.call(codes, function (code) {
      var pre = code.parentNode;
      if (!pre || pre.tagName !== "PRE") return;
      var block = pre;
      if (pre.parentElement && pre.parentElement.classList && pre.parentElement.classList.contains("highlight")) {
        block = pre.parentElement;
      }
      var src = code.textContent.trim();
      if (!src) return;
      var holder = document.createElement("div");
      holder.className = "mermaid-diagram is-loading";
      holder.setAttribute("data-src", src);
      holder.setAttribute("role", "img");
      holder.setAttribute("aria-label", t("流程图", "Diagram"));
      var loading = document.createElement("div");
      loading.className = "mermaid-loading";
      loading.innerHTML = '<span class="i18n-zh">渲染图表…</span><span class="i18n-en">Rendering diagram…</span>';
      holder.appendChild(loading);
      block.replaceWith(holder);
    });
    renderMermaidDiagrams();
  }

  function initPage() {
    initCopyButtons();
    initToc();
    initHome();
    initMermaid();
    applyReadWidth(root.dataset.readWidth || "normal", false);
  }

  /* ---------------- 站内跳转：现场渲染（无刷新路由） ---------------- */
  var cache = new Map();
  var pending = new Map();
  var CACHE_MAX = 30;
  var navToken = 0;
  var enterTimer = null;
  var progressTimers = [];
  var renderedPath = location.pathname + location.search;

  function cacheSet(key, doc) {
    if (cache.has(key)) cache.delete(key);
    cache.set(key, doc);
    while (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value);
  }

  function fetchDoc(url) {
    var key = url.href.split("#")[0];
    if (cache.has(key)) return Promise.resolve(cache.get(key));
    if (pending.has(key)) return pending.get(key);
    var p = fetch(key, { credentials: "same-origin" })
      .then(function (res) {
        var ct = res.headers.get("content-type") || "";
        if (!res.ok && res.status !== 404) throw new Error("HTTP " + res.status);
        if (ct && ct.indexOf("text/html") === -1) throw new Error("Not HTML");
        return res.text();
      })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        cacheSet(key, doc);
        pending.delete(key);
        return doc;
      }, function (err) {
        pending.delete(key);
        throw err;
      });
    pending.set(key, p);
    return p;
  }

  function prefetch(url) {
    var key = url.href.split("#")[0];
    if (cache.has(key) || pending.has(key)) return;
    fetchDoc(url).catch(function () {});
  }

  function internalUrl(a) {
    if (!a || !a.href) return null;
    if (a.target && a.target !== "_self") return null;
    if (a.hasAttribute("download")) return null;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#") return null;
    var url;
    try { url = new URL(a.href, location.href); } catch (e) { return null; }
    if (url.origin !== location.origin) return null;
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    // 非 HTML 资源（RSS、图片等）交回浏览器
    if (/\.[a-z0-9]{1,8}$/i.test(url.pathname) && !/\.html?$/i.test(url.pathname)) return null;
    return url;
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var url = internalUrl(a);
    if (!url) return;
    if (url.pathname === location.pathname && url.search === location.search) {
      if (url.hash) return; // 同页锚点交给浏览器原生滚动
      e.preventDefault();
      jumpScroll(0);
      return;
    }
    e.preventDefault();
    navigate(url, {});
  });

  document.addEventListener("pointerover", function (e) {
    if (e.pointerType === "touch") return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var url = internalUrl(a);
    if (!url) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    prefetch(url);
  }, { passive: true });

  /* 顶部进度条 */
  var bar = null;
  function getBar() {
    if (bar && bar.isConnected) return bar;
    bar = document.createElement("div");
    bar.className = "route-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    return bar;
  }
  function progressStart() {
    var el = getBar();
    progressTimers.forEach(function (id) { clearTimeout(id); });
    progressTimers = [];
    el.classList.remove("is-done");
    el.style.transition = "none";
    el.style.width = "0";
    el.classList.add("is-loading");
    void el.offsetWidth;
    el.style.transition = "";
    el.style.width = "70%";
  }
  function progressDone() {
    var el = getBar();
    el.style.width = "100%";
    el.classList.add("is-done");
    progressTimers.push(setTimeout(function () {
      el.classList.remove("is-loading", "is-done");
      el.style.width = "0";
    }, 280));
  }

  function jumpScroll(y) {
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    root.style.scrollBehavior = prev;
  }

  function syncHead(doc) {
    var sels = [
      "title",
      'meta[name="description"]',
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[property="og:type"]',
      'meta[property="og:url"]',
      'link[rel="canonical"]',
    ];
    sels.forEach(function (sel) {
      var nu = doc.head.querySelector(sel);
      if (!nu) return;
      var copy = document.importNode(nu, true);
      var cur = document.head.querySelector(sel);
      if (cur) cur.replaceWith(copy);
      else document.head.appendChild(copy);
    });
  }

  function swapBody(doc) {
    var newBody = doc.body;
    var frag = document.createDocumentFragment();
    var externalScripts = [];

    function collect(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (n) {
        if (n.nodeType === 1) {
          if (n.tagName === "SCRIPT") {
            var src = n.getAttribute("src") || "";
            if (src && !/\/js\/main[.-]/.test(src) && src.indexOf("livereload") === -1) {
              externalScripts.push(n);
            }
            return;
          }
          if (n.classList && (n.classList.contains("bg-goo") || n.classList.contains("route-progress"))) return;
        }
        frag.appendChild(document.importNode(n, true));
      });
    }
    collect(newBody);

    // 保留站点常驻节点（主脚本、背景光斑、进度条）
    var keptScript = null;
    var keptGoo = null;
    Array.prototype.slice.call(document.body.children).forEach(function (el) {
      if (el.tagName === "SCRIPT") {
        if (!keptScript) keptScript = el;
        else el.remove();
        return;
      }
      if (el.classList.contains("bg-goo")) {
        if (!keptGoo) keptGoo = el;
        else el.remove();
        return;
      }
      if (el.classList.contains("route-progress")) return;
      el.remove();
    });

    var anchor = keptScript || keptGoo || null;
    document.body.insertBefore(frag, anchor);

    // 评论等内嵌脚本由 DOMParser 导入后处于惰性状态，重新创建以触发执行（JSON 数据脚本保持原样）
    document.querySelectorAll("#main script").forEach(function (old) {
      var type = (old.getAttribute("type") || "").trim().toLowerCase();
      if (type && type !== "text/javascript" && type !== "application/javascript" && type !== "module") return;
      var src = old.getAttribute("src") || "";
      if (src && /\/js\/main[.-]/.test(src)) return;
      var fresh = document.createElement("script");
      for (var i = 0; i < old.attributes.length; i++) {
        fresh.setAttribute(old.attributes[i].name, old.attributes[i].value);
      }
      fresh.textContent = old.textContent;
      if (old.parentNode) old.parentNode.replaceChild(fresh, old);
    });
    externalScripts.forEach(function (old) {
      var fresh = document.createElement("script");
      for (var i = 0; i < old.attributes.length; i++) {
        fresh.setAttribute(old.attributes[i].name, old.attributes[i].value);
      }
      fresh.textContent = old.textContent;
      document.body.appendChild(fresh);
    });
  }

  /* 进入时给主要内容块打上错峰渲染序号 */
  function markRise() {
    var main = document.getElementById("main");
    if (!main) return;
    var blocks = main.querySelectorAll(
      ".post-tree, .post-head, .post-body, .post-pager, .comments, .page-tree, .page-head, .block, .rs-sticky-bar, .rs-board, .welcome-board"
    );
    if (!blocks.length) {
      main.setAttribute("data-rise", "");
      main.style.setProperty("--ri", 0);
      return;
    }
    for (var i = 0; i < blocks.length; i++) {
      blocks[i].setAttribute("data-rise", "");
      blocks[i].style.setProperty("--ri", i);
    }
  }

  function renderErrorFallback(url, isPop) {
    document.body.classList.remove("is-leaving", "is-entering");
    if (isPop) window.location.reload();
    else window.location.href = url.href;
  }

  function navigate(url, opts) {
    opts = opts || {};
    var isPop = !!opts.pop;
    var myToken = ++navToken;

    if (!isPop) {
      try {
        history.replaceState({ spa: true, scrollY: window.scrollY }, "", location.href);
      } catch (e) {}
    }

    if (!reduce.matches) {
      if (enterTimer) clearTimeout(enterTimer);
      document.body.classList.remove("is-entering");
      document.body.classList.add("is-leaving");
    }
    progressStart();

    var minDelay = (!isPop && !reduce.matches) ? 130 : 0;
    var fetched = fetchDoc(url);
    var waited = new Promise(function (resolve) { setTimeout(resolve, minDelay); });

    Promise.all([fetched, waited]).then(function (arr) {
      if (myToken !== navToken) return;
      var doc = arr[0];
      if (!doc || !doc.body) throw new Error("Empty document");

      var targetUrl = new URL(url.href);
      if (!isPop) {
        try { history.pushState({ spa: true, scrollY: 0 }, "", targetUrl.href); } catch (e) {}
      }

      syncHead(doc);
      teardownPage();
      swapBody(doc);
      applyLang(root.dataset.lang === "en" ? "en" : "zh");
      renderedPath = targetUrl.pathname + targetUrl.search;

      var y = 0;
      if (isPop && typeof opts.scrollY === "number") y = opts.scrollY;
      if (targetUrl.hash) {
        var id = targetUrl.hash.slice(1);
        try { id = decodeURIComponent(id); } catch (e) {}
        var targetEl = document.getElementById(id);
        if (targetEl) y = Math.max(0, targetEl.getBoundingClientRect().top + window.pageYOffset - 88);
      }
      jumpScroll(y);
      initPage();

      if (!reduce.matches) {
        document.body.classList.remove("is-leaving");
        markRise();
        document.body.classList.add("is-entering");
        enterTimer = setTimeout(function () {
          document.body.classList.remove("is-entering");
        }, 1200);
      } else {
        document.body.classList.remove("is-leaving", "is-entering");
      }
      progressDone();
    }).catch(function () {
      if (myToken !== navToken) return;
      progressDone();
      renderErrorFallback(url, isPop);
    });
  }

  window.addEventListener("popstate", function (e) {
    var samePath = location.pathname + location.search === renderedPath;
    if (samePath) return; // 仅 hash 变化，交给浏览器
    var st = e.state || {};
    navigate(new URL(location.href), {
      pop: true,
      scrollY: typeof st.scrollY === "number" ? st.scrollY : 0,
    });
  });

  if ("scrollRestoration" in history) {
    try { history.scrollRestoration = "manual"; } catch (e) {}
  }
  try {
    history.replaceState({ spa: true, scrollY: window.scrollY }, "", location.href);
  } catch (e) {}

  // 明暗主题变化后重绘 Mermaid 图表
  var mermaidThemeTimer = null;
  try {
    new MutationObserver(function () {
      if (!document.querySelector(".mermaid-diagram")) return;
      if (mermaidThemeTimer) clearTimeout(mermaidThemeTimer);
      mermaidThemeTimer = setTimeout(function () {
        mermaidThemeTimer = null;
        renderMermaidDiagrams();
      }, 90);
    }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  } catch (e) {}

  initPage();
})();
