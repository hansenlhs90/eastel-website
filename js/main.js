/* Eastel website — main script (vanilla JS, no dependencies) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var cfg = window.EASTEL_CONFIG || {};
  var num = String(cfg.whatsappNumber || "").replace(/\D/g, "");

  function waUrl(text) {
    return "https://wa.me/" + num + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  // 1. WhatsApp links: rebuild from config so the number lives in one place.
  if (num) {
    document.querySelectorAll("a[data-wa]").forEach(function (a) {
      a.href = waUrl(a.getAttribute("data-wa"));
    });
    if (cfg.whatsappDisplay) {
      document.querySelectorAll("[data-wa-display]").forEach(function (el) {
        el.textContent = cfg.whatsappDisplay;
      });
    }
  }
  document.querySelectorAll("a[href^='https://wa.me/']").forEach(function (a) {
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });

  // 2. Opening the site straight from disk (file://): make folder links open index.html.
  if (location.protocol === "file:") {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (!/^(https?:|mailto:|tel:|#)/.test(h) && /\/(#.*)?$/.test(h)) {
        a.setAttribute("href", h.replace(/\/(#.*)?$/, "/index.html$1"));
      }
    });
  }

  // 3. Mobile menu.
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("mobile-nav");
  if (btn && menu) {
    var setOpen = function (open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
    };
    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        btn.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1000) setOpen(false);
    });
  }

  // 4. Header shadow on scroll.
  var header = document.querySelector(".site-header");
  if (header) {
    var floatBtn = document.querySelector(".wa-float");
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      if (floatBtn) floatBtn.classList.toggle("is-visible", window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 5. Mobile plan comparison: build a plan picker from the comparison table.
  document.querySelectorAll("[data-compare]").forEach(function (box) {
    var table = box.querySelector("table");
    var target = box.querySelector(".cmp-mobile");
    if (!table || !target) return;
    var heads = Array.prototype.map.call(table.tHead.rows[0].cells, function (c) { return c.textContent.trim(); });
    var rows = Array.prototype.map.call(table.tBodies[0].rows, function (r) {
      return { cells: Array.prototype.map.call(r.cells, function (c) { return c.textContent.trim(); }), wa: r.getAttribute("data-wa-text") };
    });
    var tabs = document.createElement("div");
    tabs.className = "cmp-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Choose a plan");
    var card = document.createElement("div");
    card.className = "cmp-card";
    card.setAttribute("role", "tabpanel");
    card.id = "cmp-panel";
    var start = Math.max(0, rows.findIndex(function (r) { return r.cells[0] === box.getAttribute("data-compare"); }));
    function show(i) {
      Array.prototype.forEach.call(tabs.children, function (b, j) {
        b.setAttribute("aria-selected", i === j ? "true" : "false");
        b.tabIndex = i === j ? 0 : -1;
      });
      var r = rows[i];
      var html = "<dl>";
      for (var k = 1; k < heads.length; k++) {
        html += "<div><dt>" + heads[k] + "</dt><dd>" + r.cells[k] + "</dd></div>";
      }
      html += "</dl>";
      card.innerHTML = html;
      var a = document.createElement("a");
      a.className = "btn btn--wa";
      a.href = waUrl(r.wa || "");
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "Get " + r.cells[0] + " on WhatsApp";
      card.appendChild(a);
    }
    rows.forEach(function (r, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-controls", "cmp-panel");
      b.textContent = r.cells[0];
      b.addEventListener("click", function () { show(i); });
      b.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (n) { var t = (i + n + rows.length) % rows.length; show(t); tabs.children[t].focus(); }
      });
      tabs.appendChild(b);
    });
    target.appendChild(tabs);
    target.appendChild(card);
    show(start);
  });

  // 6. Contact form -> opens WhatsApp with a pre-filled message (no backend needed).
  var form = document.getElementById("wa-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var plan = form.elements.plan.value;
      var msg = form.elements.message.value.trim();
      var text = "Hi, I'm " + (name || "interested in an Eastel SIM") + ".";
      if (plan) text += " I'm interested in the " + plan + ".";
      if (msg) text += " " + msg;
      var w = window.open(waUrl(text), "_blank", "noopener");
      if (!w) { var l = document.createElement("a"); l.href = waUrl(text); l.target = "_blank"; l.rel = "noopener"; document.body.appendChild(l); l.click(); l.remove(); }
    });
  }

  // 7. Footer year.
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
