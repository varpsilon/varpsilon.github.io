/* Small, dependency-free behaviour layer.
   Nothing here is required for the page to read correctly without JS. */
(function () {
  "use strict";

  /* ---------- mobile biography expand ---------- */
  var more = document.querySelector(".intro .more");
  var intro = document.querySelector(".intro");
  if (more && intro) {
    var expandBio = function () {
      intro.setAttribute("data-expanded", "true");
      more.setAttribute("aria-expanded", "true");
    };
    more.addEventListener("click", function (e) {
      e.preventDefault();
      expandBio();
    });
    more.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        expandBio();
      }
    });
  }

  /* ---------- hide the sticky mobile header while scrolling down ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var last = window.scrollY;
    var onScroll = function () {
      var y = window.scrollY;
      var goingDown = y > last && y > 220;
      header.dataset.hidden = goingDown ? "true" : "false";
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- contents rail: highlight the section in view ---------- */
  var toc = document.querySelector(".toc");
  if (toc) {
    var links = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
    var targets = links
      .map(function (a) {
        var el = document.getElementById(a.getAttribute("href").slice(1));
        return el ? { link: a, el: el } : null;
      })
      .filter(Boolean);

    if (targets.length) {
      var setActive = function () {
        var line = window.innerHeight * 0.28;
        var active = null;
        targets.forEach(function (t) {
          if (t.el.getBoundingClientRect().top <= line) active = t;
        });
        var atBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (atBottom) active = targets[targets.length - 1];
        links.forEach(function (a) {
          if (active && a === active.link) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      };
      var ticking = false;
      var onScroll = function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          setActive();
          ticking = false;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      setActive();
    }
  }

  /* ---------- current year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

})();
