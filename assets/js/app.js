/* =========================================================================
   Світлана Ткачук — логіка сайту
   Мова, галерея, фільтри, перегляд робіт на весь екран.
   Цей файл редагувати не потрібно: усі тексти в data/content.js,
   усі картини в data/works.js
   ========================================================================= */

(function () {
  "use strict";

  var WORKS   = window.WORKS   || [];
  var SERIES  = window.SERIES  || [{ key: "all", label: { uk: "Усі роботи", en: "All works" } }];
  var CONTENT = window.CONTENT || { uk: {}, en: {} };
  var CONTACTS = window.CONTACTS || {};
  var EXHIBITIONS = window.EXHIBITIONS || [];
  var PRESS   = window.PRESS   || [];

  var lang = pickLang();
  var activeSeries = "all";
  var visible = [];      // роботи, які показані зараз (після фільтра)
  var lbIndex = 0;

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Мова ---------- */

  function pickLang() {
    var saved = null;
    try { saved = localStorage.getItem("st-lang"); } catch (e) {}
    if (saved === "uk" || saved === "en") return saved;
    var nav = (navigator.language || "uk").toLowerCase();
    return nav.indexOf("uk") === 0 || nav.indexOf("ru") === 0 ? "uk" : (nav.indexOf("en") === 0 ? "en" : "uk");
  }

  function t(key) {
    var dict = CONTENT[lang] || {};
    return key in dict ? dict[key] : (CONTENT.uk[key] || "");
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem("st-lang", next); } catch (e) {}
    applyLang();
    renderFilters();
    renderGallery();
    renderTimeline();
    renderPress();
    renderContacts();
    if ($(".lightbox").classList.contains("is-open")) showInLightbox(lbIndex);
  }

  function applyLang() {
    document.documentElement.lang = t("meta.lang") || lang;
    document.title = t("meta.title");

    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));

    $$("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    // переклад атрибутів: data-i18n-aria="ключ", data-i18n-alt="ключ"
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    $$(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    var switcher = $(".lang");
    if (switcher) switcher.setAttribute("aria-label", t("ui.langSwitch"));
  }

  /* ---------- Дрібні помічники ---------- */

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function localized(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] || value.uk || value.en || "";
  }

  function countLabel(n) {
    var form;
    if (lang === "uk") {
      var mod10 = n % 10, mod100 = n % 100;
      if (mod10 === 1 && mod100 !== 11) form = "works.count1";
      else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) form = "works.count2";
      else form = "works.count5";
    } else {
      form = n === 1 ? "works.count1" : "works.count2";
    }
    return n + " " + t(form);
  }

  /* Заглушка замість фото — щоб верстка була живою до появи справжніх картин */
  function placeholder(label, ratio) {
    var box = document.createElement("div");
    box.className = "ph";
    if (ratio) box.style.aspectRatio = String(ratio);
    var span = document.createElement("span");
    span.textContent = label || "";
    box.appendChild(span);
    return box;
  }

  /* Фото з підстраховкою: якщо файл не знайдено — стає заглушкою */
  function media(src, alt, ratio, phLabel) {
    if (!src) return placeholder(phLabel, ratio);
    var img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    if (ratio) img.style.aspectRatio = String(ratio);
    img.addEventListener("error", function () {
      var ph = placeholder(phLabel, ratio);
      if (img.parentNode) img.parentNode.replaceChild(ph, img);
    });
    return img;
  }

  /* ---------- Перший екран та портрет ---------- */

  /* Горизонтальному фото віддаємо більше ширини — клас "is-wide"
     на блоці, який задає ширину. Фото ніде не обрізається. */
  function markWide(img, target) {
    if (!target || !img || img.tagName !== "IMG") return;
    var check = function () {
      if (img.naturalWidth && img.naturalHeight) {
        target.classList.toggle("is-wide", img.naturalWidth > img.naturalHeight);
      }
    };
    if (img.complete) check();
    else img.addEventListener("load", check);
  }

  function renderFeatured() {
    var slot = $("#heroMedia");
    if (slot) {
      slot.innerHTML = "";
      var el = media(window.HERO_IMAGE, t("hero.caption"), null, "I");
      el.removeAttribute("loading");        // головне фото — без відкладеного завантаження
      slot.appendChild(el);
      markWide(el, $(".hero-grid"));
    }
    var p = $("#portraitMedia");
    if (p) {
      p.innerHTML = "";
      var portrait = media(window.PORTRAIT_IMAGE, t("about.portraitCaption"), null, "S. T.");
      p.appendChild(portrait);
      markWide(portrait, $(".about-portrait"));
    }
  }

  /* ---------- Фільтри серій ---------- */

  function renderFilters() {
    var wrap = $("#filters");
    if (!wrap) return;

    var used = SERIES.filter(function (s) {
      return s.key === "all" || WORKS.some(function (w) { return w.series === s.key; });
    });

    wrap.innerHTML = "";
    if (used.length > 1) {
      used.forEach(function (s) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = s.key === "all" ? t("works.filterAll") : localized(s.label);
        b.setAttribute("aria-pressed", String(s.key === activeSeries));
        b.addEventListener("click", function () {
          activeSeries = s.key;
          renderFilters();
          renderGallery();
        });
        wrap.appendChild(b);
      });
    }

    var tally = document.createElement("span");
    tally.className = "tally";
    tally.textContent = countLabel(filtered().length);
    wrap.appendChild(tally);
  }

  function filtered() {
    return activeSeries === "all"
      ? WORKS.slice()
      : WORKS.filter(function (w) { return w.series === activeSeries; });
  }

  /* ---------- Галерея ---------- */

  function renderGallery() {
    var grid = $("#gallery");
    if (!grid) return;

    visible = filtered();
    grid.innerHTML = "";

    if (!visible.length) {
      var empty = document.createElement("p");
      empty.className = "gallery-empty";
      empty.textContent = t("works.empty");
      grid.appendChild(empty);
      return;
    }

    visible.forEach(function (w, i) {
      var title = localized(w.title);
      var num = pad2(i + 1);

      var card = document.createElement("button");
      card.type = "button";
      card.className = "work reveal";
      card.setAttribute("aria-label", title + " — " + t("ui.zoom"));

      var mediaBox = document.createElement("div");
      mediaBox.className = "work-media";
      mediaBox.appendChild(media(w.image, title, w.ratio, num));

      var zoom = document.createElement("span");
      zoom.className = "work-zoom";
      zoom.textContent = t("ui.zoom");
      mediaBox.appendChild(zoom);

      var info = document.createElement("div");
      info.className = "work-info";

      var numEl = document.createElement("span");
      numEl.className = "work-num";
      numEl.textContent = num;

      var textCol = document.createElement("div");

      var h = document.createElement("h3");
      h.className = "work-title";
      h.textContent = title;
      textCol.appendChild(h);

      var meta = document.createElement("p");
      meta.className = "work-meta";
      metaInto(meta, w);
      textCol.appendChild(meta);

      if (w.status) {
        var st = document.createElement("span");
        st.className = "work-status" + (w.status === "available" ? " is-available" : "");
        st.textContent = t("work." + w.status);
        textCol.appendChild(st);
      }

      info.appendChild(numEl);
      info.appendChild(textCol);
      card.appendChild(mediaBox);
      card.appendChild(info);

      card.addEventListener("click", function () { openLightbox(i); });
      grid.appendChild(card);
    });

    observeReveals();
  }

  /* Розміри пишуться один раз у сантиметрах — англійською підпис міняємо самі */
  function sizeText(size) {
    if (!size) return "";
    return lang === "en" ? String(size).replace(/\s*см/, " cm") : String(size);
  }

  /* Рік · техніка · розмір — з тонкими розділювачами */
  function metaInto(node, w) {
    node.innerHTML = "";
    var parts = [w.year, localized(w.medium), sizeText(w.size)].filter(function (p) {
      return p !== undefined && p !== null && String(p).trim() !== "";
    });
    parts.forEach(function (p, i) {
      if (i) {
        var sep = document.createElement("i");
        sep.textContent = "·";
        node.appendChild(sep);
      }
      node.appendChild(document.createTextNode(String(p)));
    });
  }

  /* ---------- Перегляд роботи на весь екран ---------- */

  var lastFocused = null;

  function openLightbox(i) {
    lastFocused = document.activeElement;
    showInLightbox(i);
    var lb = $(".lightbox");
    lb.classList.add("is-open");
    lb.removeAttribute("aria-hidden");
    document.body.style.overflow = "hidden";
    $(".lb-close").focus();
  }

  function closeLightbox() {
    var lb = $(".lightbox");
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function step(delta) {
    if (!visible.length) return;
    showInLightbox((lbIndex + delta + visible.length) % visible.length);
  }

  function showInLightbox(i) {
    lbIndex = i;
    var w = visible[i];
    if (!w) return;

    var title = localized(w.title);

    var stage = $("#lbStage");
    $$("#lbStage img, #lbStage .ph").forEach(function (n) { n.remove(); });
    var el = media(w.image, title, null, pad2(i + 1));
    el.removeAttribute("loading");
    stage.insertBefore(el, $(".lb-prev"));

    $("#lbTitle").textContent = title;
    metaInto($("#lbMeta"), w);
    $("#lbCount").textContent = pad2(i + 1) + " / " + pad2(visible.length);

    var desc = $("#lbDesc");
    var text = localized(w.description);
    desc.textContent = text;
    desc.hidden = !text;

    var ask = $("#lbAsk");
    if (CONTACTS.email) {
      ask.hidden = false;
      ask.textContent = t("work.inquire");
      ask.href = "mailto:" + CONTACTS.email +
                 "?subject=" + encodeURIComponent(title + (w.year ? ", " + w.year : ""));
    } else {
      ask.hidden = true;
    }

    var single = visible.length < 2;
    $(".lb-prev").hidden = single;
    $(".lb-next").hidden = single;
  }

  /* ---------- Виставки та публікації ---------- */

  /* Обидва списки — з data/content.js: window.EXHIBITIONS і window.PRESS.
     Порожній список = розділ ховається цілком. */

  function renderTimeline() {
    var list = $("#timeline");
    if (!list) return;

    list.innerHTML = "";
    EXHIBITIONS.forEach(function (e) {
      var li = document.createElement("li");
      li.className = "tl-item" + (e.kind === "solo" ? " is-solo" : "");

      var year = document.createElement("span");
      year.className = "tl-year";
      year.textContent = e.year || "";
      li.appendChild(year);

      var body = document.createElement("div");
      body.className = "tl-body";

      var head = document.createElement("h4");
      head.className = "tl-title";
      var titleText = localized(e.title);
      if (e.url) {
        var a = document.createElement("a");
        a.href = e.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = titleText;
        head.appendChild(a);
      } else {
        head.textContent = titleText;
      }
      body.appendChild(head);

      var line = [localized(e.place), localized(e.date)].filter(Boolean).join(" · ");
      if (line) {
        var meta = document.createElement("p");
        meta.className = "tl-meta";
        meta.textContent = line;
        body.appendChild(meta);
      }

      var note = localized(e.note);
      if (note) {
        var p = document.createElement("p");
        p.className = "tl-note";
        p.textContent = note;
        body.appendChild(p);
      }

      li.appendChild(body);
      list.appendChild(li);
    });
  }

  function renderPress() {
    var list = $("#pressList");
    if (!list) return;

    list.innerHTML = "";
    PRESS.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "press-item";

      var a = document.createElement("a");
      a.className = "press-link";
      a.href = item.url || "#";
      if (item.url) { a.target = "_blank"; a.rel = "noopener"; }

      var outlet = document.createElement("span");
      outlet.className = "press-outlet";
      outlet.textContent = item.outlet || "";

      var title = document.createElement("span");
      title.className = "press-title";
      title.textContent = localized(item.title);

      var date = document.createElement("span");
      date.className = "press-date";
      date.textContent = localized(item.date);

      a.appendChild(outlet);
      a.appendChild(title);
      a.appendChild(date);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  /* Немає даних — немає й розділу разом з пунктом меню */
  function togglePressSection() {
    var section = $("#press");
    if (!section) return;
    var empty = !EXHIBITIONS.length && !PRESS.length;
    section.hidden = empty;
    var link = $('.nav-links a[href="#press"]');
    if (link) link.hidden = empty;
    var exWrap = $("#timeline");
    var prWrap = $("#pressList");
    if (exWrap && exWrap.parentNode) exWrap.parentNode.hidden = !EXHIBITIONS.length;
    if (prWrap && prWrap.parentNode) prWrap.parentNode.hidden = !PRESS.length;
  }

  /* ---------- Контакти ---------- */

  function renderContacts() {
    fill("#cPhone", CONTACTS.phone, CONTACTS.phoneHref ? "tel:" + CONTACTS.phoneHref : null);
    fill("#cEmail", CONTACTS.email, CONTACTS.email ? "mailto:" + CONTACTS.email : null);
    fill("#cSocial", CONTACTS.instagram, CONTACTS.instagramUrl);
  }

  function fill(sel, text, href) {
    var dd = $(sel);
    if (!dd) return;
    var row = dd.closest(".contact-row");
    if (!text) { if (row) row.hidden = true; return; }
    if (row) row.hidden = false;

    dd.innerHTML = "";
    if (href) {
      var a = document.createElement("a");
      a.href = href;
      a.textContent = text;
      if (href.indexOf("http") === 0) { a.target = "_blank"; a.rel = "noopener"; }
      dd.appendChild(a);
    } else {
      dd.textContent = text;
    }
  }

  /* ---------- Поява при прокручуванні ---------- */

  var io = null;

  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var siblings = Array.prototype.slice.call(el.parentNode.children).indexOf(el);
          el.style.transitionDelay = Math.min(siblings % 3, 2) * 90 + "ms";
          el.classList.add("is-in");
          io.unobserve(el);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: .06 });
    }
    $$(".reveal:not(.is-in)").forEach(function (el) { io.observe(el); });
  }

  /* ---------- Запуск ---------- */

  function init() {
    // перемикач мови
    $$(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.dataset.lang !== lang) setLang(b.dataset.lang);
      });
    });

    // перегляд робіт
    $(".lb-close").addEventListener("click", closeLightbox);
    $(".lb-prev").addEventListener("click", function () { step(-1); });
    $(".lb-next").addEventListener("click", function () { step(1); });
    $(".lightbox").addEventListener("click", function (e) {
      if (e.target === e.currentTarget || e.target.id === "lbStage") closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!$(".lightbox").classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });

    // тінь під верхньою панеллю після прокрутки
    var bar = $(".topbar");
    var onScroll = function () { bar.classList.toggle("is-stuck", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    applyLang();
    renderFeatured();
    renderFilters();
    renderGallery();
    renderTimeline();
    renderPress();
    togglePressSection();
    renderContacts();
    observeReveals();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
