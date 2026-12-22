/* ============================================================
   SOLÈNE — Storefront Data, State & Interactions
   ============================================================ */

(() => {
  "use strict";

  /* ---------------- Currency Config ---------------- */
  const CURRENCIES = {
    USD: { symbol: "$", rate: 1, label: "USD" },
    EUR: { symbol: "€", rate: 0.92, label: "EUR" },
    GBP: { symbol: "£", rate: 0.79, label: "GBP" },
    INR: { symbol: "₹", rate: 84, label: "INR" }
  };

  const FREE_SHIPPING_USD = 350;
  const PROMO_CODES = {
    SOLENE10: { percent: 10, label: "SOLENE10" },
    ATELIER15: { percent: 15, label: "ATELIER15" }
  };

  /* ---------------- Product Catalog ---------------- */
  const PRODUCTS = [
    {
      id: "celine-trench",
      name: "Céline Belted Cashmere Trench",
      category: "outerwear",
      price: 890,
      badge: "Bestseller",
      fabric: "Double-Faced Wool & Cashmere",
      image: "https://images.pexels.com/photos/9508865/pexels-photo-9508865.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Camel", hex: "#b08962" },
        { name: "Espresso", hex: "#3e3129" },
        { name: "Taupe", hex: "#a59586" }
      ],
      newest: 11,
      description:
        "Hand-finished in our Italian partner atelier, the Céline Trench pairs sweeping lapels with an unlined double-faced construction that drapes effortlessly over fine knitwear or structured suiting.",
      care: "Dry clean only. Store on a wide contoured cedar hanger inside the included cotton garment bag.",
      fit: "Relaxed silhouette intended for layering. Belt at the waist for a sculpted hourglass line. Model is 177 cm wearing size S."
    },
    {
      id: "camille-silk-dress",
      name: "Camille Bias-Cut Silk Dress",
      category: "dresses",
      price: 520,
      badge: "New",
      fabric: "22-Momme Mulberry Silk Satin",
      image: "https://images.unsplash.com/photo-1675186049409-f9f8f60ebb5e?auto=format&fit=crop&w=900&q=85",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Ivory", hex: "#efe8dc" },
        { name: "Obsidian", hex: "#1c1917" }
      ],
      newest: 12,
      description:
        "Cut strictly on the true bias so the liquid satin skims every curve without clinging. Features a softly draped neckline and delicate rolled French seams.",
      care: "Specialist silk dry clean or gentle cool steam on reverse side.",
      fit: "Fluid midi length grazing mid-calf. True to size. Model is 176 cm wearing size XS."
    },
    {
      id: "noemi-blazer",
      name: "Noémi Architectural Wool Blazer",
      category: "tailoring",
      price: 580,
      badge: "Bestseller",
      fabric: "100% Virgin Biella Wool",
      image: "https://images.pexels.com/photos/7959681/pexels-photo-7959681.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Camel", hex: "#b08962" },
        { name: "Espresso", hex: "#3e3129" },
        { name: "Ivory", hex: "#efe8dc" }
      ],
      newest: 8,
      description:
        "Sharp yet serene, the Noémi Blazer balances softly padded shoulders with a nipped waist and horn buttons. Lined in breathable cupro silk for smooth movement from desk to dinner.",
      care: "Dry clean recommended. Refresh between wears with gentle steaming.",
      fit: "Tailored oversized cut falling below the hip. Take your normal size for a relaxed drape."
    },
    {
      id: "mireille-ensemble",
      name: "Mireille Neutral Atelier Set",
      category: "essentials",
      price: 360,
      badge: "",
      fabric: "Brushed Organic Cotton & Silk",
      image: "https://images.pexels.com/photos/10836467/pexels-photo-10836467.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Ivory", hex: "#efe8dc" },
        { name: "Taupe", hex: "#a59586" },
        { name: "Cognac", hex: "#8a5636" }
      ],
      newest: 7,
      description:
        "An effortlessly monochrome layering ensemble crafted in sand-toned woven silk-cotton with quiet tonal topstitching and relaxed proportions.",
      care: "Hand wash cold or dry clean. Steam lightly to preserve soft drape.",
      fit: "Relaxed silhouette. Designed to mix seamlessly with structured outerwear."
    },
    {
      id: "sera-evening-dress",
      name: "Séra Studio Silk Evening Dress",
      category: "dresses",
      price: 740,
      badge: "Limited",
      fabric: "Heavyweight Mulberry Silk Crepe",
      image: "https://images.pexels.com/photos/13301470/pexels-photo-13301470.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Obsidian", hex: "#1c1917" },
        { name: "Espresso", hex: "#3e3129" }
      ],
      newest: 10,
      description:
        "An architectural evening statement cut from luminous heavyweight silk crepe, shaped with clean shoulders and a sweeping floor-grazing hem.",
      care: "Specialist dry clean only. Press gently from the interior with a silk cloth.",
      fit: "Fluid column silhouette. Invisible side zip closure."
    },
    {
      id: "elise-tailored-jacket",
      name: "Élise Cream Studio Blazer",
      category: "tailoring",
      price: 440,
      badge: "",
      fabric: "Italian Tropical Virgin Wool",
      image: "https://images.pexels.com/photos/29384592/pexels-photo-29384592.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Ivory", hex: "#efe8dc" },
        { name: "Camel", hex: "#b08962" },
        { name: "Taupe", hex: "#a59586" }
      ],
      newest: 6,
      description:
        "Minimal single-breasted tailoring with softened notch lapels and full silk-touch cupro lining for crisp year-round polish.",
      care: "Dry clean only. Hang on a contoured shoulder hanger between wears.",
      fit: "Classic straight silhouette. True to size."
    },
    {
      id: "lior-sunset-coat",
      name: "Lior Draped Belted Overcoat",
      category: "outerwear",
      price: 790,
      badge: "New",
      fabric: "Textured Alpaca & Virgin Wool",
      image: "https://images.pexels.com/photos/5531551/pexels-photo-5531551.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Taupe", hex: "#a59586" },
        { name: "Camel", hex: "#b08962" }
      ],
      newest: 9,
      description:
        "Cocooning warmth rendered with sculptural lightness. Cut in warm stone-taupe wool with sweeping storm flaps and a generous self-tie belt.",
      care: "Specialist dry clean only. Lightly brush after wearing to preserve wool loft.",
      fit: "Generous sculptural volume. Size down for a closer shoulder frame."
    },
    {
      id: "margot-city-trench",
      name: "Margot Longline Rain Trench",
      category: "outerwear",
      price: 690,
      badge: "",
      fabric: "Water-Repellent Cotton Gabardine",
      image: "https://images.pexels.com/photos/18968940/pexels-photo-18968940.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Camel", hex: "#b08962" },
        { name: "Cognac", hex: "#8a5636" },
        { name: "Obsidian", hex: "#1c1917" }
      ],
      newest: 5,
      description:
        "Our Parisian street staple spun from tightly woven gabardine with horn cuff straps and a deep back vent engineered for movement.",
      care: "Dry clean recommended.",
      fit: "Ankle-grazing longline silhouette styled effortlessly over knee-high leather boots."
    },
    {
      id: "palais-leather-bag",
      name: "Palais Minimalist Leather Bag",
      category: "accessories",
      price: 680,
      badge: "Limited",
      fabric: "Full-Grain Italian Calfskin",
      image: "https://images.pexels.com/photos/20577785/pexels-photo-20577785.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["OS"],
      colors: [
        { name: "Espresso", hex: "#3e3129" },
        { name: "Cognac", hex: "#8a5636" },
        { name: "Obsidian", hex: "#1c1917" }
      ],
      newest: 4,
      description:
        "Architectural curved gussets hand-painted in tonal lacquer meet discreet hardware. Sized thoughtfully for daily essentials and travel.",
      care: "Condition lightly twice a year and rest inside the linen dust bag when not in use.",
      fit: "W 34 cm × H 28 cm × D 13 cm. Handle drop 22 cm."
    },
    {
      id: "siena-structured-tote",
      name: "Siena Architectural Leather Tote",
      category: "accessories",
      price: 590,
      badge: "Bestseller",
      fabric: "Vegetable-Tanned Calfskin",
      image: "https://images.pexels.com/photos/19794356/pexels-photo-19794356.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["OS"],
      colors: [
        { name: "Camel", hex: "#b08962" },
        { name: "Taupe", hex: "#a59586" },
        { name: "Espresso", hex: "#3e3129" }
      ],
      newest: 3,
      description:
        "Clean geometric lines and unlined suede interiors define this everyday carryall crafted to patina gracefully over decades.",
      care: "Protect from prolonged moisture; wipe gently with a dry soft cloth.",
      fit: "Fits a 14-inch laptop and daily atelier essentials."
    },
    {
      id: "vienne-leather-coat",
      name: "Vienne Sculpted Leather Coat",
      category: "essentials",
      price: 940,
      badge: "New",
      fabric: "Supple Lambskin Leather",
      image: "https://images.pexels.com/photos/16579007/pexels-photo-16579007.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["XS", "S", "M", "L"],
      colors: [
        { name: "Espresso", hex: "#3e3129" },
        { name: "Obsidian", hex: "#1c1917" }
      ],
      newest: 2,
      description:
        "Fluid evening-ready leather cut with crisp lapels and concealed placket fastening for a sleek architectural silhouette.",
      care: "Specialist leather clean only.",
      fit: "Slightly tailored through the shoulders. True to size."
    },
    {
      id: "atelier-saddle-bag",
      name: "Rivoli Studio Leather Bag",
      category: "accessories",
      price: 540,
      badge: "",
      fabric: "Smooth Box Calfskin",
      image: "https://images.pexels.com/photos/8409395/pexels-photo-8409395.jpeg?auto=compress&cs=tinysrgb&w=900",
      sizes: ["OS"],
      colors: [
        { name: "Cognac", hex: "#8a5636" },
        { name: "Espresso", hex: "#3e3129" },
        { name: "Obsidian", hex: "#1c1917" }
      ],
      newest: 1,
      description:
        "Richly burnished box calfskin structured into a compact studio silhouette with adjustable crossbody strap and suede interior pocket.",
      care: "Store stuffed with acid-free tissue inside its dust bag.",
      fit: "W 24 cm × H 18 cm × D 9 cm."
    }
  ];

  const LOOKBOOKS = {
    "look-1": {
      label: "Look 01",
      title: "City Minimalism",
      image: "https://images.pexels.com/photos/5531551/pexels-photo-5531551.jpeg?auto=compress&cs=tinysrgb&w=1000",
      story: "Softly draped taupe wool layered over tonal essentials for unhurried mornings along the Seine.",
      items: ["lior-sunset-coat", "mireille-ensemble", "palais-leather-bag"]
    },
    "look-2": {
      label: "Look 02",
      title: "Warm Monochrome",
      image: "https://images.pexels.com/photos/18968940/pexels-photo-18968940.jpeg?auto=compress&cs=tinysrgb&w=1000",
      story: "Architectural trench tailoring balanced against crisp neutral suiting and structured calfskin.",
      items: ["margot-city-trench", "elise-tailored-jacket", "siena-structured-tote"]
    },
    "look-3": {
      label: "Look 03",
      title: "Evening Poise",
      image: "https://images.pexels.com/photos/13301470/pexels-photo-13301470.jpeg?auto=compress&cs=tinysrgb&w=1000",
      story: "Luminous silk crepe designed to command a gallery room through quiet restraint.",
      items: ["sera-evening-dress", "vienne-leather-coat"]
    },
    "look-4": {
      label: "Look 04",
      title: "Tactile Essentials",
      image: "https://images.pexels.com/photos/20577785/pexels-photo-20577785.jpeg?auto=compress&cs=tinysrgb&w=1000",
      story: "Everyday sculptural leather crafted to patina gracefully over decades.",
      items: ["palais-leather-bag", "atelier-saddle-bag", "celine-trench"]
    }
  };

  const SIZE_GUIDE = {
    cm: [
      { size: "XS (EU 34)", bust: "80–84", waist: "62–66", hip: "88–92" },
      { size: "S (EU 36)", bust: "84–88", waist: "66–70", hip: "92–96" },
      { size: "M (EU 38)", bust: "88–92", waist: "70–74", hip: "96–100" },
      { size: "L (EU 40)", bust: "92–97", waist: "74–79", hip: "100–105" }
    ],
    in: [
      { size: "XS (US 2)", bust: "31.5–33", waist: "24.5–26", hip: "34.5–36" },
      { size: "S (US 4)", bust: "33–34.5", waist: "26–27.5", hip: "36–37.8" },
      { size: "M (US 6)", bust: "34.5–36.2", waist: "27.5–29", hip: "37.8–39.4" },
      { size: "L (US 8)", bust: "36.2–38.2", waist: "29–31", hip: "39.4–41.3" }
    ]
  };

  /* ---------------- Persistent State ---------------- */
  const loadJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const state = {
    category: "all",
    size: null,
    color: null,
    sort: "featured",
    currency: loadJSON("solene_currency", "USD"),
    bag: loadJSON("solene_bag", []),
    wishlist: loadJSON("solene_wishlist", []),
    promo: null,
    cardColors: {},
    heroIndex: 0,
    announcementIndex: 0,
    sizeUnit: "cm"
  };

  const saveState = () => {
    try {
      localStorage.setItem("solene_bag", JSON.stringify(state.bag));
      localStorage.setItem("solene_wishlist", JSON.stringify(state.wishlist));
      localStorage.setItem("solene_currency", JSON.stringify(state.currency));
    } catch {
      /* ignore storage errors */
    }
  };

  /* ---------------- Helpers ---------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const formatPrice = (usd) => {
    const cfg = CURRENCIES[state.currency] || CURRENCIES.USD;
    const converted = Math.round(usd * cfg.rate);
    return `${cfg.symbol}${converted.toLocaleString("en-US")}`;
  };

  const getProduct = (id) => PRODUCTS.find((p) => p.id === id);

  const showToast = (message) => {
    const container = $("#toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("leaving");
      toast.addEventListener("transitionend", () => toast.remove(), { once: true });
    }, 2800);
  };

  const updateBodyScroll = () => {
    const anyOpen =
      $(".drawer.open") ||
      !$("#searchOverlay").hidden ||
      !$("#quickViewModal").hidden ||
      !$("#lookbookModal").hidden ||
      !$("#sizeGuideModal").hidden ||
      !$("#stylingModal").hidden;
    document.body.classList.toggle("no-scroll", Boolean(anyOpen));
  };

  /* ---------------- Currency Updates ---------------- */
  const syncCurrencyUI = () => {
    $("#headerCurrencyCode").textContent = state.currency;
    $("#footerCurrencySelect").value = state.currency;
    $$("[data-free-ship-label]").forEach((el) => {
      el.textContent = formatPrice(FREE_SHIPPING_USD);
    });
    renderProducts();
    renderBag();
    renderWishlist();
  };

  /* ---------------- Announcement Bar ---------------- */
  const initAnnouncements = () => {
    const messages = $$(".announcement-message");
    if (!messages.length) return;
    setInterval(() => {
      messages[state.announcementIndex].classList.remove("active");
      state.announcementIndex = (state.announcementIndex + 1) % messages.length;
      messages[state.announcementIndex].classList.add("active");
    }, 4500);

    $("#closeAnnouncement").addEventListener("click", () => {
      $("#announcementBar").classList.add("dismissed");
    });
  };

  /* ---------------- Hero Slider ---------------- */
  const initHero = () => {
    const slides = $$(".hero-slide");
    const dots = $$(".hero-dot");
    let timer;

    const goTo = (index) => {
      state.heroIndex = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === state.heroIndex));
      dots.forEach((d, i) => {
        const active = i === state.heroIndex;
        d.classList.toggle("active", active);
        d.setAttribute("aria-selected", String(active));
      });
    };

    const startAuto = () => {
      clearInterval(timer);
      timer = setInterval(() => goTo(state.heroIndex + 1), 7000);
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(Number(dot.dataset.slideTo));
        startAuto();
      });
    });

    $$("[data-hero-filter]").forEach((link) => {
      link.addEventListener("click", () => {
        setCategory(link.dataset.heroFilter);
      });
    });

    startAuto();
  };

  /* ---------------- Header Scroll ---------------- */
  const initHeaderScroll = () => {
    const header = $("#siteHeader");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  };

  /* ---------------- Filtering & Product Rendering ---------------- */
  const getFilteredProducts = () => {
    let list = PRODUCTS.slice();

    if (state.category !== "all") {
      list = list.filter((p) => p.category === state.category);
    }
    if (state.size) {
      list = list.filter((p) => p.sizes.includes(state.size));
    }
    if (state.color) {
      list = list.filter((p) => p.colors.some((c) => c.name === state.color));
    }

    switch (state.sort) {
      case "newest":
        list.sort((a, b) => b.newest - a.newest);
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    return list;
  };

  const renderProducts = () => {
    const grid = $("#productGrid");
    const empty = $("#emptyState");
    const list = getFilteredProducts();

    $("#collectionCount").textContent = `Showing ${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
    $("#activeFilterDot").hidden = !(state.size || state.color);

    if (!list.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list
      .map((p, idx) => {
        const activeColor = state.cardColors[p.id] || p.colors[0].name;
        const wished = state.wishlist.includes(p.id);
        const badgeClass = p.badge === "Limited" ? "product-badge limited" : "product-badge";

        return `
        <article class="product-card" style="animation-delay:${Math.min(idx * 45, 280)}ms">
          <div class="product-media" data-qv-open="${p.id}">
            ${p.badge ? `<span class="${badgeClass}">${p.badge}</span>` : ""}
            <button class="wishlist-toggle ${wished ? "active" : ""}" data-wish-toggle="${p.id}" aria-label="${wished ? "Remove from wishlist" : "Save to wishlist"}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <img src="${p.image}" alt="${p.name} in ${activeColor}" loading="lazy" />
            <div class="quick-add-strip" onclick="event.stopPropagation()">
              <span class="quick-add-label">Quick Add</span>
              <div class="quick-size-row">
                ${p.sizes
                  .map(
                    (s) =>
                      `<button class="quick-size-btn" data-quick-add="${p.id}" data-size="${s}">${s === "OS" ? "One Size" : s}</button>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
          <div class="product-info">
            <div class="product-top-row">
              <h3 class="product-title" data-qv-open="${p.id}">${p.name}</h3>
              <span class="product-price">${formatPrice(p.price)}</span>
            </div>
            <p class="product-fabric">${p.fabric}</p>
            <div class="product-swatches">
              ${p.colors
                .map(
                  (c) => `
                  <button
                    class="card-swatch ${c.name === activeColor ? "active" : ""}"
                    style="background:${c.hex}"
                    title="${c.name}"
                    aria-label="Select color ${c.name}"
                    data-card-swatch="${p.id}"
                    data-color="${c.name}">
                  </button>`
                )
                .join("")}
            </div>
          </div>
        </article>`;
      })
      .join("");
  };

  const setCategory = (cat) => {
    state.category = cat;
    $$("#categoryTabs .tab-btn").forEach((btn) => {
      const active = btn.dataset.category === cat;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    renderProducts();
  };

  const resetFilters = () => {
    state.category = "all";
    state.size = null;
    state.color = null;
    state.sort = "featured";
    $("#sortSelect").value = "featured";
    $$(".filter-chip, .color-filter-chip").forEach((c) => c.classList.remove("active"));
    setCategory("all");
  };

  /* ---------------- Bag Logic ---------------- */
  const addToBag = (productId, size, color) => {
    const product = getProduct(productId);
    if (!product) return;
    const chosenColor = color || state.cardColors[productId] || product.colors[0].name;
    const chosenSize = size || product.sizes[0];
    const key = `${productId}__${chosenSize}__${chosenColor}`;
    const existing = state.bag.find((item) => item.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({
        key,
        id: productId,
        size: chosenSize,
        color: chosenColor,
        qty: 1
      });
    }

    saveState();
    renderBag();
    showToast(`Added ${product.name} (${chosenSize})`);
    openDrawer("bagDrawer");
  };

  const updateBagQty = (key, delta) => {
    const item = state.bag.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.bag = state.bag.filter((i) => i.key !== key);
    }
    saveState();
    renderBag();
  };

  const removeFromBag = (key) => {
    state.bag = state.bag.filter((i) => i.key !== key);
    saveState();
    renderBag();
  };

  const renderBag = () => {
    const totalCount = state.bag.reduce((sum, i) => sum + i.qty, 0);
    const badge = $("#bagBadge");
    badge.textContent = totalCount;
    badge.hidden = totalCount === 0;
    $("#bagDrawerCount").textContent = `(${totalCount})`;

    const listEl = $("#bagItemsList");
    const emptyEl = $("#bagEmptyState");
    const footerEl = $("#bagFooter");

    if (!state.bag.length) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      footerEl.hidden = true;
      $("#shippingProgressText").textContent = `Complimentary express shipping over ${formatPrice(FREE_SHIPPING_USD)}`;
      $("#shippingProgressBar").style.width = "0%";
      return;
    }

    emptyEl.hidden = true;
    footerEl.hidden = false;

    let subtotal = 0;
    listEl.innerHTML = state.bag
      .map((item) => {
        const p = getProduct(item.id);
        if (!p) return "";
        const lineTotal = p.price * item.qty;
        subtotal += lineTotal;
        return `
        <div class="bag-item">
          <img src="${p.image}" alt="${p.name}" class="bag-item-img" />
          <div class="bag-item-details">
            <div>
              <div class="bag-item-head">
                <h4 class="bag-item-title">${p.name}</h4>
                <button class="remove-btn" data-remove-bag="${item.key}" aria-label="Remove ${p.name}">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              <span class="bag-item-meta">${item.color} · Size ${item.size}</span>
            </div>
            <div class="bag-item-bottom">
              <div class="qty-control">
                <button data-qty-minus="${item.key}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button data-qty-plus="${item.key}" aria-label="Increase quantity">+</button>
              </div>
              <span class="bag-item-price">${formatPrice(lineTotal)}</span>
            </div>
          </div>
        </div>`;
      })
      .join("");

    const discount = state.promo ? subtotal * (state.promo.percent / 100) : 0;
    const afterDiscount = subtotal - discount;
    const remaining = Math.max(0, FREE_SHIPPING_USD - afterDiscount);
    const shippingCost = remaining === 0 ? 0 : 25;
    const total = afterDiscount + shippingCost;
    const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_USD) * 100);

    $("#shippingProgressBar").style.width = `${pct}%`;
    $("#shippingProgressText").textContent =
      remaining === 0
        ? "You have unlocked complimentary express shipping"
        : `Add ${formatPrice(remaining)} more for complimentary express shipping`;

    $("#bagSubtotal").textContent = formatPrice(subtotal);
    const discountRow = $("#bagDiscountRow");
    if (state.promo) {
      discountRow.hidden = false;
      $("#bagDiscountLabel").textContent = `${state.promo.label} −${state.promo.percent}%`;
      $("#bagDiscount").textContent = `−${formatPrice(discount)}`;
    } else {
      discountRow.hidden = true;
    }
    $("#bagShipping").textContent = shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost);
    $("#bagTotal").textContent = formatPrice(total);
    $("#checkoutBtnTotal").textContent = formatPrice(total);
  };

  /* ---------------- Wishlist Logic ---------------- */
  const toggleWishlist = (productId) => {
    const product = getProduct(productId);
    if (!product) return;
    if (state.wishlist.includes(productId)) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(`Removed ${product.name} from wishlist`);
    } else {
      state.wishlist.push(productId);
      showToast(`Saved ${product.name} to wishlist`);
    }
    saveState();
    renderProducts();
    renderWishlist();
  };

  const renderWishlist = () => {
    const count = state.wishlist.length;
    const badge = $("#wishlistBadge");
    badge.textContent = count;
    badge.hidden = count === 0;
    $("#wishlistDrawerCount").textContent = `(${count})`;

    const listEl = $("#wishlistItemsList");
    const emptyEl = $("#wishlistEmptyState");

    if (!count) {
      listEl.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.innerHTML = state.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return "";
        return `
        <div class="wishlist-item">
          <img src="${p.image}" alt="${p.name}" class="bag-item-img" />
          <div class="bag-item-details">
            <div class="bag-item-head">
              <div>
                <h4 class="bag-item-title">${p.name}</h4>
                <span class="bag-item-meta">${formatPrice(p.price)}</span>
              </div>
              <button class="remove-btn" data-wish-toggle="${p.id}" aria-label="Remove from wishlist">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div class="bag-item-bottom">
              <button class="btn btn-outline-dark btn-sm" data-move-to-bag="${p.id}">Add to Bag</button>
            </div>
          </div>
        </div>`;
      })
      .join("");
  };

  /* ---------------- Drawers ---------------- */
  const openDrawer = (drawerId) => {
    closeAllDrawers();
    const drawer = $(`#${drawerId}`);
    const backdrop = drawerId === "mobileNavDrawer" ? $("#mobileNavBackdrop") : $("#drawerBackdrop");
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("open");
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
    });
    if (drawerId === "bagDrawer") {
      $("#bagItemsView").hidden = false;
      $("#checkoutFormView").hidden = true;
      $("#orderSuccessView").hidden = true;
      $("#bagFooter").hidden = state.bag.length === 0;
    }
    updateBodyScroll();
  };

  const closeAllDrawers = () => {
    $$(".drawer.open").forEach((d) => {
      d.classList.remove("open");
      d.setAttribute("aria-hidden", "true");
    });
    ["#drawerBackdrop", "#mobileNavBackdrop"].forEach((sel) => {
      const b = $(sel);
      b.classList.remove("open");
      setTimeout(() => {
        if (!b.classList.contains("open")) b.hidden = true;
      }, 300);
    });
    updateBodyScroll();
  };

  /* ---------------- Quick View Modal ---------------- */
  const openQuickView = (productId) => {
    const p = getProduct(productId);
    if (!p) return;
    let selectedColor = state.cardColors[p.id] || p.colors[0].name;
    let selectedSize = p.sizes.includes("S") ? "S" : p.sizes[0];
    const wished = state.wishlist.includes(p.id);

    $("#qvContent").innerHTML = `
      <div class="qv-media">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="qv-details">
        <span class="qv-category">${p.category}</span>
        <h3 class="qv-title">${p.name}</h3>
        <div class="qv-price">${formatPrice(p.price)}</div>
        <p class="qv-desc">${p.description}</p>

        <div class="qv-option-group">
          <div class="qv-option-head">
            <span>Palette: <strong id="qvColorLabel">${selectedColor}</strong></span>
          </div>
          <div class="qv-color-row">
            ${p.colors
              .map(
                (c) =>
                  `<button class="qv-swatch ${c.name === selectedColor ? "active" : ""}" style="background:${c.hex}" data-qv-color="${c.name}" aria-label="${c.name}"></button>`
              )
              .join("")}
          </div>
        </div>

        <div class="qv-option-group">
          <div class="qv-option-head">
            <span>Size: <strong id="qvSizeLabel">${selectedSize}</strong></span>
            <button id="qvOpenSizeGuide">Size Guide</button>
          </div>
          <div class="qv-size-row">
            ${p.sizes
              .map(
                (s) =>
                  `<button class="qv-size-btn ${s === selectedSize ? "active" : ""}" data-qv-size="${s}">${s === "OS" ? "One Size" : s}</button>`
              )
              .join("")}
          </div>
        </div>

        <div class="qv-actions">
          <button class="btn btn-dark" id="qvAddToBagBtn">Add to Bag — ${formatPrice(p.price)}</button>
          <button class="qv-wish-btn ${wished ? "active" : ""}" id="qvWishBtn" aria-label="Save to wishlist">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>

        <div class="qv-accordion">
          <details open>
            <summary>Material &amp; Care</summary>
            <p>${p.fabric}. ${p.care}</p>
          </details>
          <details>
            <summary>Fit &amp; Silhouette</summary>
            <p>${p.fit}</p>
          </details>
          <details>
            <summary>Shipping &amp; Returns</summary>
            <p>Complimentary express DHL shipping on orders over ${formatPrice(FREE_SHIPPING_USD)}. Easy 30-day atelier returns and size exchanges.</p>
          </details>
        </div>
      </div>`;

    const modal = $("#quickViewModal");
    modal.hidden = false;
    updateBodyScroll();

    $$("[data-qv-color]", modal).forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedColor = btn.dataset.qvColor;
        state.cardColors[p.id] = selectedColor;
        $("#qvColorLabel").textContent = selectedColor;
        $$("[data-qv-color]", modal).forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    $$("[data-qv-size]", modal).forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSize = btn.dataset.qvSize;
        $("#qvSizeLabel").textContent = selectedSize;
        $$("[data-qv-size]", modal).forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    $("#qvAddToBagBtn").addEventListener("click", () => {
      modal.hidden = true;
      addToBag(p.id, selectedSize, selectedColor);
    });

    $("#qvWishBtn").addEventListener("click", (e) => {
      toggleWishlist(p.id);
      e.currentTarget.classList.toggle("active", state.wishlist.includes(p.id));
    });

    $("#qvOpenSizeGuide").addEventListener("click", () => {
      openSizeGuide();
    });
  };

  /* ---------------- Lookbook Modal ---------------- */
  const openLookbook = (lookId) => {
    const look = LOOKBOOKS[lookId];
    if (!look) return;
    $("#lookbookModalContent").innerHTML = `
      <div class="lb-modal-hero">
        <img src="${look.image}" alt="${look.title}" />
      </div>
      <div class="lb-modal-body">
        <p class="eyebrow-dark">${look.label}</p>
        <h3>${look.title}</h3>
        <p>${look.story}</p>
        <div class="lb-pieces">
          ${look.items
            .map((id) => {
              const p = getProduct(id);
              if (!p) return "";
              return `
              <div class="lb-piece-row">
                <img src="${p.image}" alt="${p.name}" />
                <div>
                  <h4>${p.name}</h4>
                  <span>${formatPrice(p.price)}</span>
                </div>
                <button class="btn btn-outline-dark btn-sm" data-lb-add="${p.id}">Add</button>
              </div>`;
            })
            .join("")}
        </div>
      </div>`;

    const modal = $("#lookbookModal");
    modal.hidden = false;
    updateBodyScroll();

    $$("[data-lb-add]", modal).forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = getProduct(btn.dataset.lbAdd);
        modal.hidden = true;
        addToBag(p.id, p.sizes.includes("S") ? "S" : p.sizes[0], p.colors[0].name);
      });
    });
  };

  /* ---------------- Size Guide ---------------- */
  const renderSizeTable = () => {
    const rows = SIZE_GUIDE[state.sizeUnit];
    const unit = state.sizeUnit;
    $("#sizeGuideTable").innerHTML = `
      <thead>
        <tr>
          <th>Size</th>
          <th>Bust (${unit})</th>
          <th>Waist (${unit})</th>
          <th>Hip (${unit})</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <td><strong>${r.size}</strong></td>
            <td>${r.bust}</td>
            <td>${r.waist}</td>
            <td>${r.hip}</td>
          </tr>`
          )
          .join("")}
      </tbody>`;
  };

  const openSizeGuide = () => {
    renderSizeTable();
    $("#sizeGuideModal").hidden = false;
    updateBodyScroll();
  };

  /* ---------------- Search Overlay ---------------- */
  const renderSearchResults = (query) => {
    const q = query.trim().toLowerCase();
    const container = $("#searchResults");
    $("#clearSearchBtn").hidden = q.length === 0;

    const matches = q
      ? PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.fabric.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.colors.some((c) => c.name.toLowerCase().includes(q))
        )
      : PRODUCTS.slice(0, 4);

    if (!matches.length) {
      container.innerHTML = `<p class="muted" style="grid-column:1/-1">No pieces found for "${query}". Try searching "silk", "cashmere", or "blazer".</p>`;
      return;
    }

    container.innerHTML = matches
      .map(
        (p) => `
      <button class="search-result-card" data-search-open="${p.id}">
        <img src="${p.image}" alt="${p.name}" />
        <h4>${p.name}</h4>
        <p>${formatPrice(p.price)} · ${p.fabric}</p>
      </button>`
      )
      .join("");
  };

  const openSearch = () => {
    $("#searchOverlay").hidden = false;
    renderSearchResults($("#searchInput").value);
    setTimeout(() => $("#searchInput").focus(), 60);
    updateBodyScroll();
  };

  const closeSearch = () => {
    $("#searchOverlay").hidden = true;
    updateBodyScroll();
  };

  /* ---------------- Reveal Observer ---------------- */
  const initReveals = () => {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => obs.observe(el));
  };

  /* ---------------- Event Binding ---------------- */
  const bindEvents = () => {
    // Currency cycle on header & dropdown in footer
    $("#headerCurrencyBtn").addEventListener("click", () => {
      const codes = Object.keys(CURRENCIES);
      const next = codes[(codes.indexOf(state.currency) + 1) % codes.length];
      state.currency = next;
      saveState();
      syncCurrencyUI();
      showToast(`Prices updated to ${next}`);
    });

    $("#footerCurrencySelect").addEventListener("change", (e) => {
      state.currency = e.target.value;
      saveState();
      syncCurrencyUI();
    });

    // Navigation & category jumps
    $$("[data-nav-filter]").forEach((el) => {
      el.addEventListener("click", () => setCategory(el.dataset.navFilter));
    });

    $$("[data-mobile-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        setCategory(el.dataset.mobileFilter);
        closeAllDrawers();
      });
    });

    $$("[data-category-jump]").forEach((card) => {
      card.addEventListener("click", () => {
        setCategory(card.dataset.categoryJump);
        $("#collection").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Category tabs
    $$("#categoryTabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCategory(btn.dataset.category));
    });

    // Filter toggle
    $("#toggleFiltersBtn").addEventListener("click", () => {
      const panel = $("#advancedFilters");
      const open = panel.hidden;
      panel.hidden = !open;
      $("#toggleFiltersBtn").setAttribute("aria-expanded", String(open));
    });

    // Size & color filters
    $$("#sizeFilterChips .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = chip.dataset.size;
        state.size = state.size === val ? null : val;
        $$("#sizeFilterChips .filter-chip").forEach((c) => c.classList.toggle("active", c.dataset.size === state.size));
        renderProducts();
      });
    });

    $$("#colorFilterChips .color-filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = chip.dataset.color;
        state.color = state.color === val ? null : val;
        $$("#colorFilterChips .color-filter-chip").forEach((c) => c.classList.toggle("active", c.dataset.color === state.color));
        renderProducts();
      });
    });

    $("#sortSelect").addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    $("#clearFiltersBtn").addEventListener("click", resetFilters);
    $("#resetEmptyFiltersBtn").addEventListener("click", resetFilters);

    // Product grid delegation
    $("#productGrid").addEventListener("click", (e) => {
      const swatch = e.target.closest("[data-card-swatch]");
      if (swatch) {
        e.stopPropagation();
        state.cardColors[swatch.dataset.cardSwatch] = swatch.dataset.color;
        renderProducts();
        return;
      }

      const wish = e.target.closest("[data-wish-toggle]");
      if (wish) {
        e.stopPropagation();
        toggleWishlist(wish.dataset.wishToggle);
        return;
      }

      const quickAdd = e.target.closest("[data-quick-add]");
      if (quickAdd) {
        e.stopPropagation();
        addToBag(quickAdd.dataset.quickAdd, quickAdd.dataset.size);
        return;
      }

      const qv = e.target.closest("[data-qv-open]");
      if (qv) {
        openQuickView(qv.dataset.qvOpen);
      }
    });

    // Drawers
    $("#mobileMenuBtn").addEventListener("click", () => openDrawer("mobileNavDrawer"));
    $("#closeMobileNavBtn").addEventListener("click", closeAllDrawers);
    $("#mobileNavBackdrop").addEventListener("click", closeAllDrawers);

    $("#openBagBtn").addEventListener("click", () => openDrawer("bagDrawer"));
    $("#closeBagBtn").addEventListener("click", closeAllDrawers);
    $("#bagExploreBtn").addEventListener("click", () => {
      closeAllDrawers();
      $("#collection").scrollIntoView({ behavior: "smooth" });
    });

    $("#openWishlistBtn").addEventListener("click", () => openDrawer("wishlistDrawer"));
    $("#closeWishlistBtn").addEventListener("click", closeAllDrawers);
    $("#wishlistExploreBtn").addEventListener("click", () => {
      closeAllDrawers();
      $("#collection").scrollIntoView({ behavior: "smooth" });
    });

    $("#drawerBackdrop").addEventListener("click", closeAllDrawers);

    // Bag delegation
    $("#bagItemsList").addEventListener("click", (e) => {
      const minus = e.target.closest("[data-qty-minus]");
      if (minus) return updateBagQty(minus.dataset.qtyMinus, -1);
      const plus = e.target.closest("[data-qty-plus]");
      if (plus) return updateBagQty(plus.dataset.qtyPlus, 1);
      const rem = e.target.closest("[data-remove-bag]");
      if (rem) return removeFromBag(rem.dataset.removeBag);
    });

    // Wishlist delegation
    $("#wishlistItemsList").addEventListener("click", (e) => {
      const toggle = e.target.closest("[data-wish-toggle]");
      if (toggle) return toggleWishlist(toggle.dataset.wishToggle);
      const move = e.target.closest("[data-move-to-bag]");
      if (move) {
        const p = getProduct(move.dataset.moveToBag);
        if (p) addToBag(p.id, p.sizes.includes("S") ? "S" : p.sizes[0], p.colors[0].name);
      }
    });

    // Promo code
    $("#applyPromoBtn").addEventListener("click", () => {
      const code = $("#promoInput").value.trim().toUpperCase();
      const msg = $("#promoMsg");
      if (PROMO_CODES[code]) {
        state.promo = PROMO_CODES[code];
        msg.classList.remove("error");
        msg.textContent = `Applied ${code} — ${state.promo.percent}% off your order.`;
        renderBag();
      } else {
        msg.classList.add("error");
        msg.textContent = code ? "Code not recognized. Try SOLENE10." : "Please enter a promo code.";
      }
    });

    // Checkout preview flow
    $("#proceedCheckoutBtn").addEventListener("click", () => {
      $("#bagItemsView").hidden = true;
      $("#bagFooter").hidden = true;
      $("#checkoutFormView").hidden = false;
    });

    $("#backToBagBtn").addEventListener("click", () => {
      $("#checkoutFormView").hidden = true;
      $("#bagItemsView").hidden = false;
      $("#bagFooter").hidden = false;
    });

    $("#checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const ref = `SLN-${Math.floor(100000 + Math.random() * 900000)}`;
      $("#orderRefCode").textContent = ref;
      $("#orderConfirmEmail").textContent = $("#chkEmail").value.trim();
      state.bag = [];
      state.promo = null;
      saveState();
      renderBag();
      $("#checkoutFormView").hidden = true;
      $("#bagFooter").hidden = true;
      $("#orderSuccessView").hidden = false;
      e.target.reset();
    });

    $("#continueShoppingBtn").addEventListener("click", closeAllDrawers);

    // Search overlay
    $("#openSearchBtn").addEventListener("click", openSearch);
    $("#closeSearchBtn").addEventListener("click", closeSearch);
    $("#searchInput").addEventListener("input", (e) => renderSearchResults(e.target.value));
    $("#clearSearchBtn").addEventListener("click", () => {
      $("#searchInput").value = "";
      renderSearchResults("");
      $("#searchInput").focus();
    });
    $$(".suggestion-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $("#searchInput").value = pill.dataset.query;
        renderSearchResults(pill.dataset.query);
      });
    });
    $("#searchResults").addEventListener("click", (e) => {
      const card = e.target.closest("[data-search-open]");
      if (card) {
        closeSearch();
        openQuickView(card.dataset.searchOpen);
      }
    });

    // Lookbook cards
    $$(".look-card").forEach((card) => {
      card.addEventListener("click", () => openLookbook(card.dataset.lookId));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLookbook(card.dataset.lookId);
        }
      });
    });

    // Modals close buttons & backdrop click
    [
      ["#closeQuickViewBtn", "#quickViewModal"],
      ["#closeLookbookBtn", "#lookbookModal"],
      ["#closeSizeGuideBtn", "#sizeGuideModal"],
      ["#closeStylingBtn", "#stylingModal"]
    ].forEach(([btnSel, modalSel]) => {
      $(btnSel).addEventListener("click", () => {
        $(modalSel).hidden = true;
        updateBodyScroll();
      });
      $(modalSel).addEventListener("click", (e) => {
        if (e.target === $(modalSel)) {
          $(modalSel).hidden = true;
          updateBodyScroll();
        }
      });
    });

    // Size guide triggers
    ["#openSizeGuideFromAtelier", "#footerSizeGuideBtn", "#mobileSizeGuideBtn"].forEach((sel) => {
      $(sel).addEventListener("click", () => {
        closeAllDrawers();
        openSizeGuide();
      });
    });

    $$(".unit-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sizeUnit = btn.dataset.unit;
        $$(".unit-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderSizeTable();
      });
    });

    // Private styling triggers
    ["#openStylingBtn", "#footerStylingBtn", "#mobileStylingBtn"].forEach((sel) => {
      $(sel).addEventListener("click", () => {
        closeAllDrawers();
        $("#stylingModal").hidden = false;
        updateBodyScroll();
      });
    });

    $("#stylingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#styName").value.trim();
      const type = $("#styType").value;
      $("#stylingModal").hidden = true;
      updateBodyScroll();
      e.target.reset();
      showToast(`Thank you, ${name}. Your ${type} request is confirmed.`);
    });

    // Footer shipping toast
    $("#footerShippingInfo").addEventListener("click", (e) => {
      e.preventDefault();
      showToast(`Free express shipping over ${formatPrice(FREE_SHIPPING_USD)} · 30-day returns`);
    });

    // Newsletter
    $("#newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#newsletterEmail");
      const feedback = $("#newsletterFeedback");
      const email = input.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.classList.add("error");
        feedback.textContent = "Please enter a valid email address.";
        return;
      }
      feedback.classList.remove("error");
      feedback.textContent = "Welcome to the Private List. Use code SOLENE10 for 10% off your first piece.";
      input.value = "";
      showToast("Subscribed to the SOLÈNE Private List");
    });

    // Escape closes active overlays
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeAllDrawers();
      closeSearch();
      ["#quickViewModal", "#lookbookModal", "#sizeGuideModal", "#stylingModal"].forEach((sel) => {
        $(sel).hidden = true;
      });
      updateBodyScroll();
    });
  };

  /* ---------------- Bootstrap ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initAnnouncements();
    initHero();
    initHeaderScroll();
    syncCurrencyUI();
    bindEvents();
    initReveals();
  });
})();
