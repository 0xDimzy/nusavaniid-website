/* ============================================================
   PRIME SPORT — logika situs (tanpa framework)
   Memasang header, footer, dialog, carousel hero, daftar layanan,
   mosaik portfolio, filter, FAQ, tabel ukuran, dan form WhatsApp.
   ============================================================ */
(function () {
  "use strict";

  var S = window.SITE;
  var D = window.DATA;
  var body = document.body;
  var BASE = body.getAttribute("data-base") || "";
  var PAGE = body.getAttribute("data-page") || "home";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(n, digits) {
    return Number(n).toLocaleString("id-ID", { maximumFractionDigits: digits || 0 });
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  var ICONS = {
    arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    chevL: '<path d="M15 5l-7 7 7 7"/>',
    chevR: '<path d="M9 5l7 7-7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 4v16M4 12h16"/>',
    menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  function img(item, extra) {
    return '<img src="' + esc(BASE + item.photo) + '" alt="' + esc(item.alt || item.title || "") + '" ' + (extra || 'loading="lazy" decoding="async"') + ">";
  }
  function waLink(text) {
    return "https://wa.me/" + S.phone + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  function telLink() { return "tel:+" + S.phone; }

  /* ---------- header & footer ---------- */
  function renderHeader() {
    var h = $("#site-header");
    if (!h) return;
    h.className = "site-header";
    var items = [
      ["home", "Beranda", BASE + "#atas"],
      ["layanan", "Layanan", BASE + "#layanan"],
      ["portfolio", "Portfolio", BASE + "portfolio/"],
      ["proses", "Cara kerja", BASE + "#proses"],
      ["kontak", "Kontak", BASE + "#kontak"]
    ];
    var links = items.map(function (it) {
      return '<a href="' + it[2] + '"' + (it[0] === PAGE ? ' aria-current="page"' : "") + ">" + esc(it[1]) + "</a>";
    }).join("");
    h.innerHTML =
      '<div class="shell header-in">' +
      '<a class="logo" href="' + BASE + '#atas" aria-label="PRIME SPORT — beranda"><img class="logo-mark" src="' + BASE + 'assets/mark.svg" alt="" width="34" height="34"><span class="logo-word">PRIME <em>SPORT</em></span></a>' +
      '<nav class="nav" id="nav" aria-label="Navigasi utama">' + links + "</nav>" +
      '<div class="header-actions"><a class="btn btn--primary header-cta" href="' + BASE + '#kontak">Minta penawaran</a>' +
      '<button class="menu-btn" id="menu-btn" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="nav">' + icon("menu") + "</button></div></div>";

    var btn = $("#menu-btn");

    function setMenu(open) {
      body.classList.toggle("nav-open", open);
      document.documentElement.classList.toggle("nav-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      btn.innerHTML = icon(open ? "close" : "menu");
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setMenu(!body.classList.contains("nav-open"));
    });
    $all("#nav a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("click", function (e) {
      if (!body.classList.contains("nav-open")) return;
      if (!e.target.closest(".site-header")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && body.classList.contains("nav-open")) setMenu(false);
    });
  }

  function renderFooter() {
    var f = $("#site-footer");
    if (!f) return;
    f.className = "site-footer";
    f.innerHTML =
      '<div class="shell"><div class="foot-top">' +
      '<div class="foot-brand"><a class="logo" href="' + BASE + '#atas"><img class="logo-mark" src="' + BASE + 'assets/mark.svg" alt="" width="34" height="34"><span class="logo-word">PRIME <em>SPORT</em></span></a>' +
      "<p>Kontraktor lapangan olahraga dari Gondang, Tulungagung. Membangun, mengecat, dan merawat lapangan agar tetap terpakai.</p></div>" +
      '<div><div class="foot-h">Jelajahi</div><div class="foot-links">' +
      '<a href="' + BASE + '#layanan">Layanan</a><a href="' + BASE + '#portfolio">Jenis fasilitas</a><a href="' + BASE + 'portfolio/">Portfolio</a><a href="' + BASE + '#kontak">Kontak</a></div></div>' +
      '<div><div class="foot-h">Lingkup</div><div class="foot-links">' +
      '<a href="' + BASE + '#layanan">Pembangunan lapangan</a><a href="' + BASE + '#layanan">Pengecatan permukaan</a><a href="' + BASE + '#layanan">Renovasi &amp; perawatan</a><a href="' + BASE + '#layanan">Pagar &amp; area pendukung</a></div></div>' +
      '<div><div class="foot-h">Kontak</div><div class="foot-links">' +
      '<a href="' + waLink() + '" target="_blank" rel="noopener">' + esc(S.phoneDisplay) + "</a>" +
      '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" +
      '<a href="https://www.instagram.com/' + esc(S.instagram) + '/" target="_blank" rel="noopener">@' + esc(S.instagram) + "</a></div></div>" +
      "</div>" +
      '<div class="foot-bottom"><span>© ' + new Date().getFullYear() + " PRIME SPORT</span><span>Pembangunan &amp; perawatan fasilitas olahraga</span>" +
      '<button type="button" class="link-btn" data-open="dlg-privacy">Kebijakan privasi</button></div></div>' +
      '<div class="wordmark" aria-hidden="true">PRIME SPORT</div>';
  }

  function dialogShell(id, narrow, inner) {
    return (
      '<dialog class="modal' + (narrow ? " modal--narrow" : "") + '" id="' + id + '" aria-labelledby="' + id + '-t">' +
      '<div class="modal-box">' + inner +
      '<button class="modal-close" type="button" data-close aria-label="Tutup">' + icon("close") + "</button></div></dialog>"
    );
  }

  function renderOverlays() {
    var o = $("#site-overlays");
    if (!o) return;

    var bar =
      '<div class="mobile-bar">' +
      '<a class="wa" href="' + waLink(S.greeting) + '" target="_blank" rel="noopener">' + icon("chat") + "WhatsApp</a>" +
      '<a class="call" href="' + telLink() + '">' + icon("phone") + "Telepon</a></div>";

    var priv = dialogShell(
      "dlg-privacy", true,
      '<div class="modal-body"><span class="modal-kicker">Informasi Anda</span><h2 id="dlg-privacy-t">Privasi Anda, kami jaga.</h2>' +
      '<div class="modal-block"><p>Formulir di situs ini hanya menyusun draf pesan di perangkat Anda. Isinya tidak dikirim ke server kami dan hilang saat halaman dimuat ulang.</p></div>' +
      '<div class="modal-block"><p>Pesan baru terkirim setelah Anda menekan Kirim di WhatsApp; sejak itu kebijakan privasi WhatsApp yang berlaku.</p></div>' +
      '<div class="modal-block"><p>Tautan email, Instagram, dan Google Maps membuka layanan pihak ketiga dengan kebijakannya masing-masing.</p></div>' +
      '<div class="modal-block"><p>Situs ini tidak membuat pemesanan, kontrak, pembayaran, atau langganan pemasaran secara otomatis.</p></div></div>'
    );

    var svc = dialogShell(
      "dlg-service", false,
      '<div class="modal-media" id="svc-media"></div>' +
      '<div class="modal-body"><span class="modal-kicker">Detail layanan</span><h2 id="dlg-service-t"></h2>' +
      '<div class="modal-block"><h3>Lingkup yang dapat dibahas</h3><p id="svc-scope"></p></div>' +
      '<div class="modal-block"><h3>Fokus peninjauan</h3><p id="svc-focus"></p></div>' +
      '<a class="btn btn--solid-dark" id="svc-cta" href="' + BASE + '#kontak">Tanyakan layanan ini ' + icon("arrow") + "</a></div>"
    );

    o.innerHTML = bar + priv + svc;
  }

  /* ---------- dialog ---------- */
  function openDlg(dlg) {
    if (!dlg) return;
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    body.classList.add("modal-open");
  }
  function closeDlg(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
    body.classList.remove("modal-open");
  }
  function initDialogs() {
    document.addEventListener("click", function (e) {
      var opener = e.target.closest("[data-open]");
      if (opener) {
        e.preventDefault();
        openDlg(document.getElementById(opener.getAttribute("data-open")));
        return;
      }
      var closer = e.target.closest("[data-close]");
      if (closer) { closeDlg(closer.closest("dialog")); return; }
      if (e.target.tagName === "DIALOG") closeDlg(e.target);
    });
    $all("dialog.modal").forEach(function (d) {
      d.addEventListener("close", function () {
        if (!$("dialog.modal[open]")) body.classList.remove("modal-open");
      });
    });
    var cta = $("#svc-cta");
    if (cta) cta.addEventListener("click", function () { closeDlg($("#dlg-service")); });
  }

  /* ---------- konten ---------- */
  function renderServices() {
    var el = $("#svc-list");
    if (!el) return;
    el.innerHTML = D.services.map(function (s, i) {
      return (
        '<button type="button" class="svc" data-service="' + i + '" aria-label="Lihat detail: ' + esc(s.title) + '">' +
        '<span class="svc-no">' + pad(i + 1) + "</span>" +
        '<span><span class="svc-tag">' + esc(s.tag) + '</span><span class="svc-title">' + esc(s.title) + '</span><span class="svc-desc">' + esc(s.desc) + "</span></span>" +
        '<span class="svc-img">' + img(s) + "</span>" +
        '<span class="svc-arrow">' + icon("arrow") + "</span></button>"
      );
    }).join("");
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-service]");
      if (!b) return;
      var s = D.services[Number(b.getAttribute("data-service"))];
      $("#svc-media").innerHTML = img(s, 'decoding="async"');
      $("#dlg-service-t").textContent = s.title;
      $("#svc-scope").textContent = s.scope;
      $("#svc-focus").textContent = s.focus;
      openDlg($("#dlg-service"));
    });
  }

  function renderMosaic() {
    var el = $("#mosaic");
    if (!el) return;
    el.innerHTML = D.facilities.map(function (f) {
      return (
        '<a class="tile" href="' + BASE + "portfolio/?type=" + f.type + '">' + img(f) +
        '<span class="tile-cap"><span class="tile-type">' + esc(f.tag) + '</span><span class="tile-name">' + esc(f.title) + "</span></span></a>"
      );
    }).join("");
  }

  function renderPortfolio() {
    var grid = $("#gallery");
    var bar = $("#filters");
    if (!grid || !bar) return;
    var empty = $("#fac-empty");
    var types = [["semua", "Semua"]].concat(D.facilities.map(function (f) { return [f.type, f.tag]; }));

    function current() {
      var t = new URLSearchParams(location.search).get("type");
      return t || "semua";
    }
    function draw() {
      var cur = current();
      bar.innerHTML =
        types.map(function (t) {
          return '<button type="button" class="tab" data-type="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '">' + esc(t[1]) + "</button>";
        }).join("") + '<span class="filters-count" aria-live="polite"></span>';
      var list = D.facilities.filter(function (f) { return cur === "semua" || f.type === cur; });
      grid.innerHTML = list.map(function (f) {
        return (
          "<figure>" + img(f) +
          '<figcaption><span class="g-type">' + esc(f.tag) + '</span><span class="g-name">' + esc(f.title) + '</span><span class="g-desc">' + esc(f.desc) + "</span></figcaption></figure>"
        );
      }).join("");
      $(".filters-count", bar).textContent = list.length + " jenis fasilitas";
      if (empty) empty.classList.toggle("hidden", list.length > 0);
    }
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-type]");
      if (!b) return;
      var t = b.getAttribute("data-type");
      history.pushState({}, "", location.pathname + (t === "semua" ? "" : "?type=" + t));
      draw();
    });
    window.addEventListener("popstate", draw);
    draw();
  }

  function renderSimple() {
    var f = $("#features");
    if (f) f.innerHTML = D.features.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");

    var st = $("#steps");
    if (st) {
      st.innerHTML = D.steps.map(function (s, i) {
        return '<li class="step"><span class="step-no">' + pad(i + 1) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.desc) + "</p></li>";
      }).join("");
    }

    var sz = $("#sizes-body");
    if (sz) {
      sz.innerHTML = D.sizes.map(function (s) {
        return (
          '<div class="spec-row"><div class="spec-name">' + esc(s.name) + "<small>" + esc(s.note) + "</small></div>" +
          '<div class="spec-num">' + fmt(s.l, 2) + " × " + fmt(s.w, 2) + ' m</div><div class="spec-area">≈ ' + fmt(s.l * s.w) + " m²</div></div>"
        );
      }).join("");
    }

    var fq = $("#faq-list");
    if (fq) {
      fq.innerHTML = D.faq.map(function (q) {
        return "<details><summary>" + esc(q.q) + icon("plus") + "</summary><p>" + esc(q.a) + "</p></details>";
      }).join("");
    }

    var info = $("#info-grid");
    if (info) {
      info.innerHTML =
        '<a class="info-row" href="' + waLink() + '" target="_blank" rel="noopener"><span class="info-label">WhatsApp</span><span class="info-value">' + esc(S.phoneDisplay) + "</span></a>" +
        '<a class="info-row" href="mailto:' + esc(S.email) + '"><span class="info-label">Email</span><span class="info-value">' + esc(S.email) + "</span></a>" +
        '<a class="info-row" href="https://www.instagram.com/' + esc(S.instagram) + '/" target="_blank" rel="noopener"><span class="info-label">Instagram</span><span class="info-value">@' + esc(S.instagram) + "</span></a>";
    }

    $all("[data-bind]").forEach(function (el) {
      var k = el.getAttribute("data-bind");
      if (S[k] != null) el.textContent = S[k];
    });
    $all("[data-href]").forEach(function (el) {
      var k = el.getAttribute("data-href");
      if (k === "tel") el.setAttribute("href", telLink());
      else if (k === "wa") el.setAttribute("href", waLink(S.greeting));
      else if (S[k]) el.setAttribute("href", S[k]);
    });
    $all("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon")); });

    var map = $("#map-frame");
    if (map && S.mapsEmbed) {
      map.innerHTML =
        '<a class="map-fallback" href="' + esc(S.mapsLink) + '" target="_blank" rel="noopener">' + icon("pin") + "<span>Buka lokasi di Google Maps</span></a>" +
        '<iframe src="' + esc(S.mapsEmbed) + '" title="Peta lokasi PRIME SPORT" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
    }
  }

  /* ---------- hero carousel ---------- */
  function initHero() {
    var wrap = $("#hero-slides");
    var ctrl = $("#hero-ctrl");
    if (!wrap || !ctrl) return;
    var idx = 0;
    var timer = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    wrap.innerHTML = D.hero.map(function (s, i) {
      return '<div class="hero-slide' + (i === 0 ? " is-active" : "") + '">' + img(s, i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + "</div>";
    }).join("");
    ctrl.innerHTML =
      '<button type="button" data-dir="-1" aria-label="Foto sebelumnya">' + icon("chevL") + "</button>" +
      '<button type="button" data-dir="1" aria-label="Foto berikutnya">' + icon("chevR") + "</button>";
    var cap = $("#hero-cap");
    cap.textContent = D.hero[0].caption;

    var slides = $all(".hero-slide", wrap);
    function go(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle("is-active", n === idx); });
      cap.textContent = D.hero[idx].caption;
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() {
      stop();
      if (reduce) return;
      timer = setInterval(function () { go(idx + 1); }, 6000);
    }
    ctrl.addEventListener("click", function (e) {
      var d = e.target.closest("[data-dir]");
      if (!d) return;
      go(idx + Number(d.getAttribute("data-dir")));
      start();
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    start();
  }

  /* ---------- form kontak -> WhatsApp ---------- */
  function initForm() {
    var form = $("#contact-form");
    if (!form) return;
    var fallback = $("#form-fallback");

    var rules = {
      nama: function (v) { return v.trim().length >= 2 ? "" : "Isi nama lengkap, minimal 2 karakter."; },
      wa: function (v) {
        var d = v.replace(/\D/g, "");
        return d.length >= 10 && d.length <= 15 ? "" : "Isi nomor WhatsApp yang valid (10–15 digit).";
      },
      jenis: function (v) { return v ? "" : "Pilih jenis lapangan."; },
      lokasi: function (v) { return v.trim().length >= 2 ? "" : "Isi kota atau lokasi rencana proyek."; },
      kebutuhan: function (v) { return v.trim().length >= 10 ? "" : "Ceritakan kebutuhan proyek, minimal 10 karakter."; }
    };

    function check(name) {
      var field = form.elements[name];
      var wrap = field.closest(".field");
      var msg = rules[name](field.value);
      wrap.classList.toggle("is-invalid", !!msg);
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      $(".field-error", wrap).textContent = msg;
      return !msg;
    }

    Object.keys(rules).forEach(function (n) {
      var f = form.elements[n];
      f.addEventListener("blur", function () { if (f.value) check(n); });
      f.addEventListener("input", function () { if (f.closest(".field").classList.contains("is-invalid")) check(n); });
      f.addEventListener("change", function () { if (f.closest(".field").classList.contains("is-invalid")) check(n); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var first = null;
      Object.keys(rules).forEach(function (n) {
        if (!check(n)) { ok = false; if (!first) first = form.elements[n]; }
      });
      if (!ok) { first.focus(); return; }

      var v = function (n) { return form.elements[n].value.trim(); };
      var text =
        S.greeting + "\n\n" +
        "Nama: " + v("nama") + "\n" +
        "WhatsApp: " + v("wa") + "\n" +
        "Jenis lapangan: " + v("jenis") + "\n" +
        "Lokasi proyek: " + v("lokasi") + "\n\n" +
        "Kebutuhan proyek: " + v("kebutuhan") + "\n\n" +
        "Terima kasih.";
      var url = waLink(text);

      var w = window.open(url, "_blank");
      if (w) {
        try { w.opener = null; } catch (err) { /* abaikan */ }
        fallback.classList.add("hidden");
      } else {
        fallback.innerHTML =
          "<p>Popup diblokir. Buka draf pesan melalui tautan di bawah.</p>" +
          '<a href="' + esc(url) + '" target="_blank" rel="noopener">Buka draf WhatsApp →</a>' +
          "<small>Draf siap dibuka. Pesan belum terkirim sampai Anda menekan Kirim di WhatsApp.</small>";
        fallback.classList.remove("hidden");
      }
    });
  }

  /* ---------- mulai ---------- */
  renderHeader();
  renderFooter();
  renderOverlays();
  renderSimple();
  renderServices();
  renderMosaic();
  renderPortfolio();
  initHero();
  initForm();
  initDialogs();
})();
