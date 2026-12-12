/* ============================================================
   NUSAVANIID — site logic (no framework)
   Renders shared header/footer and data-driven sections, catalog filters,
   FAQ, and RFQ forms.
   ============================================================ */
(function () {
  "use strict";

  var S = window.SITE;
  var D = window.DATA;
  document.documentElement.classList.add("js");
  var BASE = document.body.getAttribute("data-base") || "";
  var PAGE = document.body.getAttribute("data-page") || "home";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function asset(path) { return BASE + path; }
  function waLink(text) {
    return "https://wa.me/" + S.phone + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  var ICONS = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    whatsapp: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-3.2-.5L4 21l1.3-4.2A8.1 8.1 0 0 1 3.6 12a8.4 8.4 0 0 1 8.7-8.4 8.4 8.4 0 0 1 8.7 8z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1.1 1.6-2.7 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
    heat: '<path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    flask: '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 17.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-7.127a2 2 0 0 1-.21-.896V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.sprout) + "</svg>";
  }

  /* ---------- Header & footer ---------- */
  function renderHeader() {
    var h = $("#site-header");
    if (!h) return;
    var home = PAGE === "home" ? "" : BASE;
    var items = [
      ["Heritage", home + "#about"],
      ["Catalog", BASE + "products/"],
      ["Curing", home + "#process"],
      ["Why Us", home + "#why"],
      ["Contact", home + "#contact"]
    ];
    var catalogItems = [
      ["Home", BASE],
      ["Catalog", BASE + "products/"],
      ["Heritage", BASE + "#about"],
      ["Why Us", BASE + "#why"],
      ["Contact", BASE + "#contact"]
    ];
    var list = PAGE === "catalog" ? catalogItems : items;
    var links = list.map(function (it) {
      return '<a href="' + esc(it[1]) + '"' + (it[1] === BASE + "products/" && PAGE === "catalog" ? ' aria-current="page"' : "") + ">" + esc(it[0]) + "</a>";
    }).join("");
    h.className = "site-header";
    h.innerHTML =
      '<div class="header-in">' +
        '<a class="logo-brand" href="' + esc(BASE || "/") + '" aria-label="Nusavaniid home"><img class="brand-logo" src="' + asset("assets/nusavaniid-logo.svg") + '" alt="Nusavaniid premium vanilla"></a>' +
        '<nav class="desktop-nav" aria-label="Main navigation">' + links + "</nav>" +
        '<div class="header-actions">' +
          '<a class="button gold" href="' + esc(home + "#contact") + '"><span>Request Sourcing Quote</span></a>' +
          '<button class="theme-toggle" id="themeButton" type="button" aria-label="Switch to dark mode" aria-pressed="false">' +
            '<svg class="theme-icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' +
            '<svg class="theme-icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
          "</button>" +
          '<button class="menu-btn" id="menuButton" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav"><span></span></button>' +
        "</div>" +
      "</div>" +
      '<nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation" aria-hidden="true">' + links +
        '<a class="button gold" href="' + esc(home + "#contact") + '"><span>Request Sourcing Quote</span></a>' +
      "</nav>";

    var btn = $("#menuButton");
    var nav = $("#mobileNav");

    var themeBtn = $("#themeButton");
    function applyTheme(mode) {
      document.documentElement.setAttribute("data-theme", mode);
      try { localStorage.setItem("nusavaniid_theme", mode); } catch (e) {}
      if (!themeBtn) return;
      var dark = mode === "dark";
      themeBtn.setAttribute("aria-pressed", String(dark));
      themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
      applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    }

    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      nav.setAttribute("aria-hidden", String(!open));
    });
    $all("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        nav.setAttribute("aria-hidden", "true");
      });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest("#mobileNav") && !e.target.closest("#menuButton")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        nav.setAttribute("aria-hidden", "true");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        nav.setAttribute("aria-hidden", "true");
      }
    });
  }

  function renderFooter() {
    var f = $("#site-footer");
    if (!f) return;
    f.className = "site-footer";
    var catalog = BASE + "products/";
    f.innerHTML =
      '<div class="shell foot-top">' +
        '<div class="foot-brand">' +
          '<img class="brand-logo" src="' + asset("assets/nusavaniid-logo.svg") + '" alt="Nusavaniid premium vanilla">' +
          "<p>Direct-from-source Indonesian vanilla beans, cured to perfection and exported globally with complete Phytosanitary &amp; COA documentation.</p>" +
          '<div class="foot-points"><span>Phytosanitary Certified</span><span>COA on Request</span><span>Global Dispatch</span></div>' +
        "</div>" +
        '<div><h4>Products</h4><div class="foot-links">' +
          '<a href="' + catalog + '">Planifolia Gourmet (Grade A)</a>' +
          '<a href="' + catalog + '">Tahitian Premium (Grade A)</a>' +
          '<a href="' + catalog + '">100% Pure Vanilla Powder</a>' +
        "</div></div>" +
        '<div><h4>Company</h4><div class="foot-links">' +
          '<a href="' + esc(BASE) + '#about">Heritage &amp; Terroir</a>' +
          '<a href="' + esc(BASE) + '#process">Artisanal Curing</a>' +
          '<a href="' + esc(BASE) + '#why">Why Us</a>' +
          '<a href="' + esc(BASE) + '#contact">Contact Export Desk</a>' +
        "</div></div>" +
        '<div><h4>Contact &amp; Social</h4>' +
          '<div class="foot-contact-row"><span class="fi">' + icon("whatsapp") + '</span><span><small>WhatsApp</small><span>' + esc(S.phoneDisplay) + "</span></span></div>" +
          '<div class="foot-contact-row"><span class="fi">' + icon("mail") + '</span><span><small>Email</small><span>' + esc(S.email) + "</span></span></div>" +
          '<div class="foot-contact-row"><span class="fi">' + icon("instagram") + '</span><span><small>Instagram</small><span>@' + esc(S.instagram) + "</span></span></div>" +
        "</div>" +
      "</div>" +
      '<div class="shell foot-bottom">' +
        "<span>© 2026 Nusavaniid. All rights reserved.</span>" +
        "<span>Indonesian Vanilla Exporter · East Java, Indonesia</span>" +
        '<a href="' + esc(BASE) + '#atas">Back to Top ↑</a>' +
      "</div>";
  }

  /* ---------- Shared renderers ---------- */
  function renderHeroSpecs() {
    var el = $("#heroSpecs");
    if (!el) return;
    el.innerHTML = D.heroSpecs.map(function (x) {
      return '<div class="hero-spec"><small>' + esc(x.label) + "</small><b>" + esc(x.value) + "</b><span>" + esc(x.sub) + "</span></div>";
    }).join("");
  }

  function renderTrust() {
    var el = $("#trustTrack");
    if (!el) return;
    var items = D.trustItems.concat(D.trustItems).map(function (x) {
      return "<span>" + esc(x) + "</span>";
    }).join("");
    el.innerHTML = items;
  }

  function renderValueCards() {
    var el = $("#valueCards");
    if (!el) return;
    el.innerHTML = D.valueCards.map(function (x) {
      return "<div><span class=\"mini-glyph\">" + esc(x.icon) + "</span><b>" + esc(x.title) + "</b><small>" + esc(x.text) + "</small></div>";
    }).join("");
  }

  function renderHomeProducts() {
    var el = $("#homeProducts");
    if (!el) return;
    el.innerHTML = D.products.map(function (p) {
      return '<article class="home-product-card reveal">' +
        '<div class="home-product-media"><img src="' + asset(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"><span class="home-product-grade">' + esc(p.grade) + "</span></div>" +
        '<div class="home-product-body"><h3>' + esc(p.name) + "</h3><p>" + esc(p.notes) + "</p>" +
        '<div class="spec-badges">' + p.badges.map(function (b) {
          return "<span>" + esc(b[0]) + " <b>" + esc(b[1]) + "</b></span>";
        }).join("") + "</div>" +
        '<a class="home-product-link" href="' + asset("products/") + '">Full specifications →</a>' +
        "</div></article>";
    }).join("");
  }

  function renderProcess() {
    var el = $("#processLine");
    if (!el) return;
    el.innerHTML = D.steps.map(function (s, i) {
      var n = String(i + 1).padStart(2, "0");
      return '<div class="process-step reveal"><div class="process-icon">' + icon(s.icon) + "</div>" +
        "<small>Step " + n + "</small><b>" + esc(s.title) + "</b><p>" + esc(s.text) + "</p></div>";
    }).join("");
  }

  function renderFeatures() {
    var el = $("#featureGrid");
    if (!el) return;
    el.innerHTML = D.features.map(function (x) {
      return '<article class="feature-card reveal"><div class="feature-icon">' + icon(x.icon) + "</div>" +
        "<h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></article>";
    }).join("");
  }

  function renderTestimonials() {
    var el = $("#testimonialGrid");
    if (!el) return;
    el.innerHTML = D.testimonials.map(function (x) {
      return '<article class="testimonial reveal"><blockquote>' + esc(x.quote) + "</blockquote>" +
        "<footer><b>" + esc(x.name) + "</b><small>" + esc(x.role) + "</small></footer></article>";
    }).join("");
  }

  function renderExports() {
    var el = $("#exportGrid");
    if (!el) return;
    el.innerHTML = D.exports.map(function (x) {
      return '<article class="export-card reveal"><h3>' + esc(x.title) + "</h3><ul>" +
        x.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") +
        "</ul></article>";
    }).join("");
  }

  function renderFaq() {
    var el = $("#faqList");
    if (!el) return;
    el.innerHTML = D.faqs.map(function (x) {
      return '<div class="faq-item"><button class="faq-q" type="button" aria-expanded="false">' + esc(x.q) + "</button>" +
        '<div class="faq-a"><p>' + esc(x.a) + "</p></div></div>";
    }).join("");
    el.addEventListener("click", function (e) {
      var btn = e.target.closest(".faq-q");
      if (!btn) return;
      var item = btn.closest(".faq-item");
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  function renderContactRows() {
    var el = $("#contactRows");
    if (!el) return;
    var rows = [
      ["mail", "Export Desk Email", S.deskEmail, "mailto:" + S.deskEmail],
      ["whatsapp", "WhatsApp Direct Line", S.phoneDisplay, waLink()],
      ["instagram", "Official Instagram", "@" + S.instagram, "https://www.instagram.com/" + S.instagram + "/"],
      ["pin", "Operating Headquarters", S.address, S.mapsLink]
    ];
    el.innerHTML = rows.map(function (r) {
      return '<a class="contact-row" href="' + esc(r[3]) + '" target="_blank" rel="noopener">' +
        '<span class="row-icon">' + icon(r[0]) + "</span><span><small>" + esc(r[1]) + "</small><b>" + esc(r[2]) + "</b></span></a>";
    }).join("");
  }

  function renderCatalog() {
    var grid = $("#catalogGrid");
    var filters = $("#catalogFilters");
    if (!grid || !filters) return;

    function draw(filter) {
      var list = filter === "all" ? D.products : D.products.filter(function (p) { return p.category === filter; });
      grid.innerHTML = list.length ? list.map(function (p) {
        var msg = "Hello Nusavaniid, I'd like B2B wholesale pricing for " + p.name + ". Quantity (kg): ___ / Destination country: ___";
        return '<article class="catalog-card reveal">' +
          '<div class="catalog-card-media"><img src="' + asset(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"><span class="home-product-grade">' + esc(p.grade) + "</span></div>" +
          '<div class="catalog-card-body"><h3>' + esc(p.name) + "</h3><p>" + esc(p.notes) + "</p>" +
          '<div class="catalog-specs">' + p.specs.map(function (s) {
            return "<div><small>" + esc(s[0]) + "</small><b>" + esc(s[1]) + "</b></div>";
          }).join("") + "</div>" +
          '<div class="catalog-card-actions"><a class="button gold" href="' + esc(waLink(msg)) + '" target="_blank" rel="noopener"><span>Inquire B2B Pricing</span><span class="arrow-icon" aria-hidden="true"></span></a></div>' +
          "</div></article>";
      }).join("") : '<p class="catalog-empty">No products in this category yet.</p>';
      $all(".filter-pill", filters).forEach(function (btn) {
        var on = btn.getAttribute("data-filter") === filter;
        btn.classList.toggle("active", on);
        btn.setAttribute("aria-selected", String(on));
      });
      observeReveals();
    }
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-pill");
      if (btn) draw(btn.getAttribute("data-filter"));
    });
    draw("all");
  }

  function fillProductSelect() {
    var el = $("#productSelect");
    if (!el) return;
    el.innerHTML = D.products.map(function (p) { return "<option>" + esc(p.name) + "</option>"; }).join("");
  }

  /* ---------- Chat widget ---------- */
  function initChat() {
    var btn = $("#chatButton");
    var card = $("#chatCard");
    if (!btn || !card) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = card.classList.toggle("show");
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".chat-widget")) {
        card.classList.remove("show");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Forms ---------- */
  function toast(message) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  function initForm() {
    var form = $("#contactForm");
    if (!form) return;

    function message() {
      var data = new FormData(form);
      function value(name) { return String(data.get(name) || "").trim() || "Not provided"; }
      return [
        S.waGreeting, "",
        "Name: " + value("name"),
        "Company: " + value("company"),
        "Email: " + value("email"),
        "Country: " + value("country"),
        "Estimated volume: " + value("volume"),
        "Product: " + value("product"),
        "", "Message: " + value("message")
      ].join("\n");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (!S.phone) { toast("WhatsApp number has not been configured."); return; }
      window.open(waLink(message()), "_blank", "noopener");
    });

    $("#sendByEmail").addEventListener("click", function () {
      if (!form.reportValidity()) return;
      var product = new FormData(form).get("product") || "Vanilla inquiry";
      window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Sourcing Quotation — " + product) + "&body=" + encodeURIComponent(message());
    });
  }

  /* ---------- Reveal observer ---------- */
  var observer;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      $all(".reveal").forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    $all(".reveal").forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Init ---------- */
  renderHeader();
  renderFooter();
  renderHeroSpecs();
  renderTrust();
  renderValueCards();
  renderHomeProducts();
  renderProcess();
  renderFeatures();
  renderTestimonials();
  renderExports();
  renderFaq();
  renderContactRows();
  renderCatalog();
  fillProductSelect();
  initChat();
  initForm();
  observeReveals();
})();
