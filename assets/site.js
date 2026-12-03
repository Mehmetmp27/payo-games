/* PAYO GAMES - site interactions (gallery, mobile nav, footer year) */
(function () {
  "use strict";

  /* Current year in the footer */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Mobile navigation */
  var toggle = document.querySelector(".nav__toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Screenshot gallery */
  var frames = [
    {
      src: "assets/screenshots/01_subject_dossier.webp",
      alt: "Subject Dossier screen with four playable subjects: Scavenger, Hemomancer, Saboteur and High Roller",
      caption: "01 \u00b7 Subject dossier \u2014 four subjects, four ways to lose"
    },
    {
      src: "assets/screenshots/02_reel_machine.webp",
      alt: "The Deadman's Reel machine \u2014 a 3x5 drum of scrap plates with the pull lever on the right",
      caption: "02 \u00b7 The reel machine \u2014 build the drum, pull the lever"
    },
    {
      src: "assets/screenshots/03_black_market.webp",
      alt: "Black Market shop with contraband modules for sale and a smelter section",
      caption: "03 \u00b7 Black market \u2014 contraband modules and the smelter"
    }
  ];

  var gallery = document.getElementById("gallery");
  var image = document.getElementById("galleryImage");
  var counter = document.getElementById("galleryCounter");
  var caption = document.getElementById("galleryCaption");
  if (!gallery || !image) return;

  var tabs = Array.prototype.slice.call(gallery.querySelectorAll(".gallery__thumbs button"));
  var prev = gallery.querySelector(".gallery__nav--prev");
  var next = gallery.querySelector(".gallery__nav--next");
  var index = 1;

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function show(i) {
    index = (i + frames.length) % frames.length;
    var frame = frames[index];
    image.src = frame.src;
    image.alt = frame.alt;
    if (counter) counter.textContent = pad(index + 1) + " / " + pad(frames.length);
    if (caption) caption.textContent = frame.caption;
    tabs.forEach(function (tab, t) {
      tab.setAttribute("aria-selected", t === index ? "true" : "false");
    });
    frames.forEach(function (f) {
      var probe = new Image();
      probe.src = f.src;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      show(parseInt(tab.dataset.index, 10) || 0);
    });
  });
  if (prev) prev.addEventListener("click", function () { show(index - 1); });
  if (next) next.addEventListener("click", function () { show(index + 1); });

  gallery.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { show(index - 1); }
    if (e.key === "ArrowRight") { show(index + 1); }
  });
})();
