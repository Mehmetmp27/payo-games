/* PAYO GAMES - site interactions (galleries, mobile nav, footer year) */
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

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  /* Shared gallery driver: every gallery on the page passes its own frames. */
  function initGallery(root, imageId, counterId, captionId, frames, startIndex) {
    var image = document.getElementById(imageId);
    var counter = document.getElementById(counterId);
    var caption = document.getElementById(captionId);
    if (!root || !image || !frames.length) return;

    var tabs = Array.prototype.slice.call(root.querySelectorAll(".gallery__thumbs button"));
    var prev = root.querySelector(".gallery__nav--prev");
    var next = root.querySelector(".gallery__nav--next");

    var index = Math.min(Math.max(startIndex, 0), frames.length - 1);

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
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        show(parseInt(tab.dataset.index, 10) || 0);
      });
    });
    if (prev) prev.addEventListener("click", function () { show(index - 1); });
    if (next) next.addEventListener("click", function () { show(index + 1); });

    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { show(index - 1); }
      if (e.key === "ArrowRight") { show(index + 1); }
    });

    show(index);
  }

  /* TECH WORKSHOP SIMULATOR 3D - store gallery */
  var techWorkshop = [
    {
      src: "assets/techworkshop/01_workshop_overview.webp",
      alt: "The workshop \u2014 a repair bench with tools, shelves of parts and the shop computer",
      caption: "01 \u00b7 The workshop \u2014 bench, tools, parts and the shop computer"
    },
    {
      src: "assets/techworkshop/02_device_open_screws.webp",
      alt: "A device opened on the bench with its screws laid out",
      caption: "02 \u00b7 Open the case \u2014 every screw matters"
    },
    {
      src: "assets/techworkshop/03_parts_shelf.webp",
      alt: "The parts shelf with replacement components",
      caption: "03 \u00b7 Parts shelf \u2014 pull the right component"
    },
    {
      src: "assets/techworkshop/04_shop_computer.webp",
      alt: "The shop computer showing the work order",
      caption: "04 \u00b7 Shop computer \u2014 read the work order"
    },
    {
      src: "assets/techworkshop/05_customer_delivery.webp",
      alt: "Handing the repaired device to the customer at the counter",
      caption: "05 \u00b7 Delivery \u2014 hand it over and get paid"
    }
  ];
  initGallery(document.getElementById("gallery-tw"), "twImage", "twCounter", "twCaption", techWorkshop, 0);

  /* SECTOR 09 - flagship gallery */
  var sector09 = [
    {
      src: "assets/sector09/shot_title.webp",
      alt: "SECTOR 09 title screen \u2014 a split-face subject behind the quarantine gate window",
      caption: "01 \u00b7 Title screen \u2014 the gate does not open for everyone"
    },
    {
      src: "assets/sector09/shot_portrait.webp",
      alt: "Shift 7 portrait scan of a subject at the gate",
      caption: "02 \u00b7 Shift 7 \u2014 everything you approved is at the door"
    },
    {
      src: "assets/sector09/shot_manual.webp",
      alt: "The protocol manual with the standing rules for the night",
      caption: "03 \u00b7 Protocol manual \u2014 one new standing rule every night"
    },
    {
      src: "assets/sector09/shot_alarm.webp",
      alt: "Mimic alarm \u2014 the pulse and heat traces diverge on the pad",
      caption: "04 \u00b7 Mimic alarm \u2014 pulse and heat no longer agree"
    },
    {
      src: "assets/sector09/shot_title_tr.webp",
      alt: "Turkish title screen for SECTOR 09",
      caption: "05 \u00b7 T\u00fcrk\u00e7e \u2014 the same gate, in Turkish"
    },
    {
      src: "assets/sector09/header_460x215.webp",
      alt: "SECTOR 09 key art",
      caption: "06 \u00b7 Key art \u2014 night shift gate operator"
    }
  ];
  initGallery(document.getElementById("gallery"), "galleryImage", "galleryCounter", "galleryCaption", sector09, 0);

  /* DEADMAN'S REEL - starts on the reel machine */
  var deadmansReel = [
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
  initGallery(document.getElementById("gallery-reel"), "reelImage", "reelCounter", "reelCaption", deadmansReel, 1);
})();
