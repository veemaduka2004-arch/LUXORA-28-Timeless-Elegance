/* LUXORA 28 — shared site logic: header, footer, cart, wishlist, pages. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const naira = (n) => "₦" + Math.round(n).toLocaleString("en-NG");
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const wa = (msg) => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };

  /* ---------- Cart ---------- */
  const Cart = {
    items: () => store.get("lx_cart", []),
    save(items) { store.set("lx_cart", items); updateBadges(); },
    count() { return this.items().reduce((a, i) => a + i.qty, 0); },
    add(id, qty = 1) {
      const p = byId(id); if (!p) return;
      const items = this.items(); const it = items.find((i) => i.id === id);
      const current = it ? it.qty : 0;
      const next = Math.min(p.stock, current + qty);
      if (next === current) { toast(`Only ${p.stock} available for this watch`); return false; }
      if (it) it.qty = next; else items.push({ id, qty: next });
      this.save(items);
      toast(next < current + qty ? `Added — limited to ${p.stock} in stock` : `${p.name} added to cart`);
      return true;
    },
    setQty(id, qty) {
      const p = byId(id); let items = this.items();
      if (qty <= 0) items = items.filter((i) => i.id !== id);
      else { const it = items.find((i) => i.id === id); if (it) it.qty = Math.min(qty, p.stock); }
      this.save(items);
    },
    clear() { this.save([]); },
    subtotal() { return this.items().reduce((a, i) => a + (byId(i.id)?.price || 0) * i.qty, 0); },
  };
  const Wish = {
    items: () => store.get("lx_wish", []),
    has(id) { return this.items().includes(id); },
    toggle(id) {
      let w = this.items();
      w = w.includes(id) ? w.filter((x) => x !== id) : [...w, id];
      store.set("lx_wish", w); updateBadges();
      toast(w.includes(id) ? "Saved to wishlist" : "Removed from wishlist");
      return w.includes(id);
    },
  };
  const deliveryFor = (state) => (state && STORE.delivery[state] != null ? STORE.delivery[state] : STORE.delivery.default);

  /* ---------- Icons ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    wa: '<svg viewBox="0 0 24 24" class="fill"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  };

  /* ---------- Layout ---------- */
  function renderChrome() {
    const page = document.body.dataset.page;
    const links = [
      ["home.html", "Home", "home"], ["shop.html", "Shop", "shop"],
      ["shop.html?gender=men", "Men's Collection", "men"], ["shop.html?gender=women", "Women's Collection", "women"],
      ["shop.html?collection=new", "New Arrivals", "new"], ["about.html", "About Us", "about"], ["contact.html", "Contact", "contact"],
    ];
    const q = new URLSearchParams(location.search);
    const active = page === "shop" ? (q.get("gender") || (q.get("collection") === "new" ? "new" : "shop")) : page;
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="bar">
        <a href="home.html" class="brand" aria-label="LUXORA 28 home"><img src="${STORE.images.logo}" alt="LUXORA 28 — Timeless Elegance"></a>
        <nav class="nav" id="nav" aria-label="Main">
          ${links.map(([h, t, k]) => `<a href="${h}" class="${active === k ? "active" : ""}">${t}</a>`).join("")}
        </nav>
        <div class="icons">
          <button class="icon-btn" id="searchBtn" aria-label="Search">${I.search}</button>
          <a class="icon-btn" href="account.html" aria-label="My orders">${I.user}</a>
          <a class="icon-btn" href="wishlist.html" aria-label="Wishlist">${I.heart}<span class="badge" data-wish-count></span></a>
          <a class="icon-btn" href="cart.html" aria-label="Shopping cart">${I.bag}<span class="badge" data-cart-count></span></a>
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">${I.menu}</button>
        </div>
      </div>
      <form class="search-panel" id="searchPanel" action="shop.html" role="search">
        <input name="q" type="search" placeholder="Search watches by name, brand or style…" aria-label="Search watches" value="${esc(q.get("q") || "")}">
        <button class="btn btn-primary" type="submit">Search</button>
      </form>`;
    document.body.prepend(header);
    $("#menuBtn").onclick = (e) => { const o = $("#nav").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); e.currentTarget.innerHTML = o ? I.close : I.menu; };
    $("#searchBtn").onclick = () => { $("#searchPanel").classList.toggle("open"); $("#searchPanel input").focus(); };
    addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container footer-grid">
        <div>
          <img src="${STORE.images.logo}" alt="LUXORA 28" class="footer-logo">
          <p class="muted-light">Timeless elegance. Curated wristwatches for men and women, delivered across Nigeria.</p>
        </div>
        <div><h4>Shop</h4>
          <a href="shop.html">All Watches</a><a href="shop.html?gender=men">Men's Watches</a><a href="shop.html?gender=women">Women's Watches</a><a href="shop.html?collection=new">New Arrivals</a></div>
        <div><h4>Customer Support</h4>
          <a href="about.html">About Us</a><a href="contact.html">Contact</a><a href="account.html">Track My Order</a>
          <a href="policies.html#shipping">Shipping Policy</a><a href="policies.html#returns">Returns &amp; Refunds</a></div>
        <div><h4>Get in Touch</h4>
          <a href="${wa("Hello LUXORA 28, I would like to make an enquiry about your wristwatch collection.")}" target="_blank" rel="noopener">WhatsApp: ${STORE.whatsappDisplay}</a>
          ${STORE.email ? `<a href="mailto:${STORE.email}">${STORE.email}</a>` : `<span class="muted-light">Email: coming soon</span>`}
          <a href="#" target="_blank" rel="noopener">Instagram</a><a href="#" target="_blank" rel="noopener">Facebook</a></div>
      </div>
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} LUXORA 28. All rights reserved.</span>
        <span><a href="policies.html#privacy">Privacy Policy</a> · <a href="policies.html#terms">Terms &amp; Conditions</a></span>
      </div>`;
    document.body.append(footer);

    const f = document.createElement("a");
    f.className = "wa-float"; f.target = "_blank"; f.rel = "noopener"; f.setAttribute("aria-label", "Chat with us on WhatsApp");
    f.href = wa("Hello LUXORA 28, I would like to make an enquiry about your wristwatch collection.");
    f.innerHTML = I.wa;
    document.body.append(f);

    const t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.append(t);
    updateBadges();
  }
  function updateBadges() {
    const c = Cart.count(), w = Wish.items().length;
    $$("[data-cart-count]").forEach((b) => { b.textContent = c; b.hidden = !c; });
    $$("[data-wish-count]").forEach((b) => { b.textContent = w; b.hidden = !w; });
  }
  let tt;
  function toast(msg) { const t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2400); }

  /* ---------- Product card ---------- */
  function card(p) {
    const avail = p.stock > 0;
    return `<article class="card reveal">
      <div class="card-media">
        <a href="product.html?id=${p.id}"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy"></a>
        ${p.isNew ? '<span class="tag">New</span>' : ""}
        <button class="card-icon wish ${Wish.has(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">${I.heart}</button>
        <button class="card-icon quick" data-quick="${p.id}" aria-label="Quick view">${I.eye}</button>
      </div>
      <div class="card-body">
        <span class="eyebrow">${esc(p.brand)} · ${p.gender === "unisex" ? "Men & Women" : p.gender === "men" ? "Men" : "Women"}</span>
        <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
        <div class="price-row"><span class="price">${naira(p.price)}</span><span class="stock ${avail ? "" : "out"}">${avail ? "Available" : "Sold out"}</span></div>
        <button class="btn btn-outline btn-block" data-add="${p.id}" ${avail ? "" : "disabled"}>Add to Cart</button>
      </div></article>`;
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-add]"); if (a) { Cart.add(a.dataset.add); return; }
    const w = e.target.closest("[data-wish]");
    if (w) { const on = Wish.toggle(w.dataset.wish); $$(`[data-wish="${w.dataset.wish}"]`).forEach((x) => x.classList.toggle("on", on)); if (document.body.dataset.page === "wishlist") pages.wishlist(); return; }
    const q = e.target.closest("[data-quick]"); if (q) { quickView(byId(q.dataset.quick)); return; }
    if (e.target.matches(".modal, [data-close]")) closeModal();
  });
  addEventListener("keydown", (e) => e.key === "Escape" && closeModal());
  function openModal(html) {
    closeModal();
    const m = document.createElement("div"); m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    m.innerHTML = `<div class="modal-box"><button class="modal-x" data-close aria-label="Close">×</button>${html}</div>`;
    document.body.append(m); document.body.style.overflow = "hidden";
  }
  function closeModal() { $(".modal")?.remove(); document.body.style.overflow = ""; }
  function quickView(p) {
    openModal(`<div class="qv"><img src="${p.image}" alt="${esc(p.name)}"><div>
      <span class="eyebrow">${esc(p.brand)}</span><h2>${esc(p.name)}</h2><p class="price lg">${naira(p.price)}</p>
      <p class="muted">${esc(p.type)} · ${esc(p.strap)} strap · ${esc(p.color)}</p>
      <div class="btn-row"><button class="btn btn-primary" data-add="${p.id}">Add to Cart</button><a class="btn btn-outline" href="product.html?id=${p.id}">View Details</a></div></div></div>`);
  }

  function observeReveal() {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
    $$(".reveal:not(.in)").forEach((el) => io.observe(el));
  }

  /* ---------- Pages ---------- */
  const pages = {
    home() {
      $("#heroImg").src = STORE.images.hero;
      $("#introImg").src = STORE.images.men;
      $("#promoImg").style.backgroundImage = `url(${STORE.images.women})`;
      const cats = [
        ["Men's Watches", "shop.html?gender=men", STORE.images.men],
        ["Women's Watches", "shop.html?gender=women", STORE.images.women],
        ["Luxury Collection", "shop.html?collection=luxury", byId("poedagar-chain").image],
        ["Classic Collection", "shop.html?collection=classic", byId("matturi-classic").image],
        ["Modern Timepieces", "shop.html?collection=modern", byId("poedagar-square").image],
        ["New Arrivals", "shop.html?collection=new", byId("bichu-starry").image],
      ];
      $("#cats").innerHTML = cats.map(([t, h, img]) => `<a class="cat reveal" href="${h}"><img src="${img}" alt="" loading="lazy"><span>${t}<em>Shop now →</em></span></a>`).join("");
      const featured = ["poedagar-square", "binbond-steel", "naviforce-anadigi", "bichu-starry", "matturi-classic", "poedagar-chain", "redmi-watch5", "curren-military"];
      $("#featured").innerHTML = featured.map((id) => card(byId(id))).join("");
      newsletter();
    },
    // home() {
    //   $("#heroImg").src = STORE.images.hero;
    //   $("#introImg").src = STORE.images.men;
    //   $("#promoImg").style.backgroundImage = `url(${STORE.images.women})`;
    //   const cats = [
    //     ["Men's Watches", "shop.html?gender=men", STORE.images.men],
    //     ["Women's Watches", "shop.html?gender=women", STORE.images.women],
    //     ["Luxury Collection", "shop.html?collection=luxury", byId("timex-easy-reader").image],
    //     ["Classic Collection", "shop.html?collection=classic", byId("matturi-classic").image],
    //     ["Modern Timepieces", "shop.html?collection=modern", byId("poedagar-square").image],
    //     ["New Arrivals", "shop.html?collection=new", byId("bichu-starry").image],
    //   ];
    //   $("#cats").innerHTML = cats.map(([t, h, img]) => `<a class="cat reveal" href="${h}"><img src="${img}" alt="" loading="lazy"><span>${t}<em>Shop now →</em></span></a>`).join("");
    //   const featured = ["poedagar-square", "broadband-ladies", "casio-enticer", "bichu-starry", "timex-easy-reader", "poedagar-chain", "matturi-classic", "redmi-watch5"];
    //   $("#featured").innerHTML = featured.map((id) => card(byId(id))).join("");
    //   newsletter();
    // },
    shop() {
      const q = new URLSearchParams(location.search);
      const state = { q: q.get("q") || "", gender: q.get("gender") || "", collection: q.get("collection") || "", brand: "", type: "", strap: "", color: "", max: "", avail: false, sort: "featured" };
      const uniq = (k) => [...new Set(PRODUCTS.map((p) => p[k]))].sort();
      const opt = (k, label) => `<label>${label}<select data-f="${k}"><option value="">All</option>${uniq(k).map((v) => `<option>${esc(v)}</option>`).join("")}</select></label>`;
      const titles = { men: "Men's Collection", women: "Women's Collection", new: "New Arrivals", luxury: "Luxury Collection", classic: "Classic Collection", modern: "Modern Timepieces" };
      $("#shopTitle").textContent = titles[state.gender] || titles[state.collection] || (state.q ? `Results for “${state.q}”` : "The Collection");
      $("#filters").innerHTML = `
        <label>Search<input type="search" data-f="q" value="${esc(state.q)}" placeholder="Name or style"></label>
        <label>Gender<select data-f="gender"><option value="">All</option><option value="men">Men</option><option value="women">Women</option></select></label>
        <label>Collection<select data-f="collection"><option value="">All</option><option value="new">New Arrivals</option><option value="luxury">Luxury</option><option value="classic">Classic</option><option value="modern">Modern</option></select></label>
        ${opt("brand", "Brand")}${opt("type", "Watch type")}${opt("strap", "Strap material")}${opt("color", "Colour")}
        <label>Max price<select data-f="max"><option value="">Any</option><option value="10000">Under ₦10,000</option><option value="25000">Under ₦25,000</option><option value="50000">Under ₦50,000</option><option value="200000">Under ₦200,000</option></select></label>
        <label class="check"><input type="checkbox" data-f="avail"> In stock only</label>
        <button class="btn btn-ghost" id="resetF" type="button">Clear filters</button>`;
      $("[data-f=gender]").value = state.gender; $("[data-f=collection]").value = state.collection;
      const run = () => {
        let list = PRODUCTS.filter((p) => {
          const t = state.q.toLowerCase();
          if (t && !`${p.name} ${p.brand} ${p.type} ${p.strap} ${p.color} ${p.collections.join(" ")} ${p.gender}`.toLowerCase().includes(t)) return false;
          if (state.gender && !(p.gender === state.gender || p.gender === "unisex")) return false;
          if (state.collection === "new" && !p.isNew) return false;
          if (state.collection && state.collection !== "new" && !p.collections.includes(state.collection)) return false;
          for (const k of ["brand", "type", "strap", "color"]) if (state[k] && p[k] !== state[k]) return false;
          if (state.max && p.price > +state.max) return false;
          if (state.avail && p.stock <= 0) return false;
          return true;
        });
        if (state.sort === "low") list.sort((a, b) => a.price - b.price);
        if (state.sort === "high") list.sort((a, b) => b.price - a.price);
        if (state.sort === "new") list.sort((a, b) => b.isNew - a.isNew);
        $("#count").textContent = `${list.length} ${list.length === 1 ? "watch" : "watches"}`;
        $("#grid").innerHTML = list.length ? list.map(card).join("") :
          `<div class="empty"><h3>No watches match your search</h3><p class="muted">Try a different word or clear the filters. You can also ask us on WhatsApp — we may be able to source it.</p><button class="btn btn-primary" id="resetF2">Clear filters</button></div>`;
        $("#resetF2")?.addEventListener("click", reset);
        observeReveal();
      };
      const reset = () => { location.href = "shop.html"; };
      $("#filters").addEventListener("input", (e) => { const k = e.target.dataset.f; if (!k) return; state[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value; run(); });
      $("#sort").onchange = (e) => { state.sort = e.target.value; run(); };
      $("#resetF").onclick = reset;
      $("#toggleFilters").onclick = () => $("#filters").classList.toggle("open");
      run();
    },
    product() {
      const p = byId(new URLSearchParams(location.search).get("id"));
      if (!p) { $("#pd").innerHTML = `<div class="empty"><h2>Watch not found</h2><a class="btn btn-primary" href="shop.html">Back to shop</a></div>`; return; }
      document.title = `${p.name} | LUXORA 28`;
      const link = location.href;
      const ask = wa(`Hello LUXORA 28, I am interested in your ${p.name}. Please provide more information about its availability.\n${link}`);
      const gallery = [p.image, STORE.images[p.gender === "women" ? "women" : "men"]];
      $("#pd").innerHTML = `
        <nav class="crumbs"><a href="home.html">Home</a> / <a href="shop.html">Shop</a> / <span>${esc(p.name)}</span></nav>
        <div class="pd-grid">
          <div class="gallery">
            <button class="main-img" id="zoom" aria-label="Enlarge photo"><img id="mainImg" src="${gallery[0]}" alt="${esc(p.name)}"></button>
            <div class="thumbs">${gallery.map((g, i) => `<button data-img="${g}" class="${i ? "" : "on"}" aria-label="Photo ${i + 1}"><img src="${g}" alt=""></button>`).join("")}</div>
          </div>
          <div class="pd-info">
            <span class="eyebrow">${esc(p.brand)} · ${p.gender === "unisex" ? "Men & Women" : p.gender === "men" ? "Men" : "Women"}</span>
            <h1>${esc(p.name)}</h1>
            <p class="price lg">${naira(p.price)}</p>
            <p class="stock ${p.stock ? "" : "out"}">${p.stock ? `Available — ${p.stock} in stock` : "Sold out"}</p>
            <p class="muted">A ${esc(p.type.toLowerCase())} timepiece with a ${esc(p.strap.toLowerCase())} strap in ${esc(p.color.toLowerCase())}. Message us on WhatsApp for more photos, sizing and full specifications.</p>
            <dl class="specs">
              <div><dt>Brand</dt><dd>${esc(p.brand)}</dd></div>
              <div><dt>Watch type</dt><dd>${esc(p.type)}</dd></div>
              <div><dt>Strap material</dt><dd>${esc(p.strap)}</dd></div>
              <div><dt>Colour</dt><dd>${esc(p.color)}</dd></div>
              <div><dt>Case material, movement, water resistance</dt><dd>Ask us on WhatsApp</dd></div>
            </dl>
            <div class="qty-row">
              <div class="qty"><button id="qMinus" aria-label="Decrease">−</button><input id="qty" type="number" min="1" max="${p.stock}" value="1" aria-label="Quantity"><button id="qPlus" aria-label="Increase">+</button></div>
              <button class="btn btn-primary grow" id="addBtn" ${p.stock ? "" : "disabled"}>Add to Cart</button>
            </div>
            <div class="btn-row">
              <button class="btn btn-gold grow" id="buyBtn" ${p.stock ? "" : "disabled"}>Buy Now</button>
              <button class="btn btn-outline wish ${Wish.has(p.id) ? "on" : ""}" data-wish="${p.id}">${I.heart} Wishlist</button>
            </div>
            <a class="btn btn-wa btn-block" href="${ask}" target="_blank" rel="noopener">${I.wa} Ask About This Watch on WhatsApp</a>
          </div>
        </div>
        <section class="related"><h2 class="section-title">You may also like</h2><div class="grid">${PRODUCTS.filter((x) => x.id !== p.id && (x.gender === p.gender || x.collections.some((c) => p.collections.includes(c)))).slice(0, 4).map(card).join("")}</div></section>`;
      const qty = $("#qty");
      const clamp = (v) => Math.max(1, Math.min(p.stock, v | 0 || 1));
      $("#qMinus").onclick = () => (qty.value = clamp(+qty.value - 1));
      $("#qPlus").onclick = () => { if (+qty.value >= p.stock) toast(`Only ${p.stock} available`); qty.value = clamp(+qty.value + 1); };
      qty.onchange = () => (qty.value = clamp(+qty.value));
      $("#addBtn").onclick = () => Cart.add(p.id, clamp(+qty.value));
      $("#buyBtn").onclick = () => { Cart.add(p.id, clamp(+qty.value)); location.href = "checkout.html"; };
      $$(".thumbs button").forEach((b) => (b.onclick = () => { $("#mainImg").src = b.dataset.img; $$(".thumbs button").forEach((x) => x.classList.toggle("on", x === b)); }));
      $("#zoom").onclick = () => openModal(`<img class="zoomed" src="${$("#mainImg").src}" alt="${esc(p.name)}">`);
    },
    cart() {
      const items = Cart.items();
      if (!items.length) { $("#cartWrap").innerHTML = `<div class="empty"><h2>Your cart is empty</h2><p class="muted">Discover timepieces made for every moment.</p><a class="btn btn-primary" href="shop.html">Continue Shopping</a></div>`; return; }
      const sub = Cart.subtotal();
      $("#cartWrap").innerHTML = `<div class="cart-grid"><div class="cart-list">${items.map((i) => { const p = byId(i.id); return `
        <div class="cart-item"><a href="product.html?id=${p.id}"><img src="${p.image}" alt="${esc(p.name)}"></a>
          <div><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p class="muted">${naira(p.price)} each</p>
            <div class="qty sm"><button data-dec="${p.id}" aria-label="Decrease">−</button><span>${i.qty}</span><button data-inc="${p.id}" aria-label="Increase">+</button></div>
            <button class="link" data-rm="${p.id}">Remove</button></div>
          <strong>${naira(p.price * i.qty)}</strong></div>`; }).join("")}</div>
        <aside class="summary"><h3>Order Summary</h3>
          <div class="line"><span>Subtotal</span><span>${naira(sub)}</span></div>
          <div class="line"><span>Delivery</span><span>From ${naira(STORE.delivery.Lagos)} (calculated at checkout)</span></div>
          <div class="line total"><span>Estimated total</span><span>${naira(sub + STORE.delivery.Lagos)}</span></div>
          <a class="btn btn-primary btn-block" href="checkout.html">Proceed to Checkout</a>
          <a class="btn btn-ghost btn-block" href="shop.html">Continue Shopping</a></aside></div>`;
      $("#cartWrap").onclick = (e) => {
        const t = e.target.closest("button"); if (!t) return;
        const id = t.dataset.inc || t.dataset.dec || t.dataset.rm; if (!id) return;
        const it = Cart.items().find((x) => x.id === id); const p = byId(id);
        if (t.dataset.inc) { if (it.qty >= p.stock) return toast(`Only ${p.stock} available`); Cart.setQty(id, it.qty + 1); }
        if (t.dataset.dec) Cart.setQty(id, it.qty - 1);
        if (t.dataset.rm) Cart.setQty(id, 0);
        pages.cart();
      };
    },
    checkout() {
      const items = Cart.items();
      if (!items.length) { $("#coWrap").innerHTML = `<div class="empty"><h2>Your cart is empty</h2><a class="btn btn-primary" href="shop.html">Shop the Collection</a></div>`; return; }
      const states = ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT Abuja","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara"];
      $("#state").innerHTML = `<option value="">Select state</option>` + states.map((s) => `<option>${s}</option>`).join("");
      const ref = "LX28-" + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 90 + 10);
      $("#orderRef").textContent = ref;
      const sumEl = $("#coSummary");
      const draw = () => {
        const sub = Cart.subtotal(), del = deliveryFor($("#state").value), total = sub + del;
        sumEl.innerHTML = Cart.items().map((i) => { const p = byId(i.id); return `<div class="line sm"><span>${esc(p.name)} × ${i.qty}</span><span>${naira(p.price * i.qty)}</span></div>`; }).join("") +
          `<hr><div class="line"><span>Subtotal</span><span>${naira(sub)}</span></div><div class="line"><span>Delivery${$("#state").value ? " to " + esc($("#state").value) : ""}</span><span>${naira(del)}</span></div><div class="line"><span>Discount</span><span>${naira(0)}</span></div><div class="line total"><span>Total</span><span>${naira(total)}</span></div>`;
        $$("[data-amount]").forEach((x) => (x.textContent = naira(total)));
        return { sub, del, total };
      };
      draw(); $("#state").onchange = draw;
      $("#accNo").textContent = STORE.bank.accountNumber; $("#accName").textContent = STORE.bank.accountName; $("#bankName").textContent = STORE.bank.name;
      $("#copyAcc").onclick = async () => { try { await navigator.clipboard.writeText(STORE.bank.accountNumber); toast("Account number copied"); } catch { toast(STORE.bank.accountNumber); } };
      $$("input[name=pay]").forEach((r) => (r.onchange = () => { $("#bankBox").hidden = r.value !== "transfer" || !r.checked; $("#cardBox").hidden = r.value !== "card" || !r.checked; }));
      $("#coForm").onsubmit = (e) => {
        e.preventDefault();
        const f = e.target;
        if (!f.checkValidity()) { f.reportValidity(); return; }
        const d = Object.fromEntries(new FormData(f));
        if (d.pay !== "transfer") { toast("Card payment is not available yet — please use bank transfer"); return; }
        if (!d.transferRef?.trim()) { $("#transferRef").focus(); toast("Enter your transfer reference or sender name"); return; }
        const t = draw();
        const order = { ref, date: new Date().toISOString(), customer: { name: d.name, email: d.email, phone: d.phone, whatsapp: d.whatsapp || d.phone, address: d.address, city: d.city, state: d.state, postal: d.postal, notes: d.notes },
          items: Cart.items().map((i) => ({ id: i.id, name: byId(i.id).name, qty: i.qty, price: byId(i.id).price })), ...t, payment: "OPay bank transfer", transferRef: d.transferRef, status: "Pending Verification" };
        const orders = store.get("lx_orders", []); orders.unshift(order); store.set("lx_orders", orders);
        Cart.clear();
        location.href = `order.html?ref=${ref}`;
      };
    },
    order() {
      const ref = new URLSearchParams(location.search).get("ref");
      const o = store.get("lx_orders", []).find((x) => x.ref === ref);
      if (!o) { $("#orderWrap").innerHTML = `<div class="empty"><h2>Order not found</h2><a class="btn btn-primary" href="shop.html">Shop</a></div>`; return; }
      const msg = `Hello LUXORA 28, I have placed order ${o.ref} and paid by OPay transfer.\n\n` + o.items.map((i) => `• ${i.name} × ${i.qty} — ${naira(i.price * i.qty)}`).join("\n") +
        `\n\nDelivery: ${naira(o.del)}\nTotal: ${naira(o.total)}\nTransfer reference: ${o.transferRef}\n\nName: ${o.customer.name}\nPhone: ${o.customer.phone}\nAddress: ${o.customer.address}, ${o.customer.city}, ${o.customer.state}${o.customer.notes ? "\nNotes: " + o.customer.notes : ""}\n\nPlease verify my payment. I will attach my receipt here.`;
      $("#orderWrap").innerHTML = `<div class="confirm">
        <span class="eyebrow">Thank you, ${esc(o.customer.name.split(" ")[0])}</span>
        <h1>Your order is placed</h1>
        <p class="ref">Order reference: <strong>${o.ref}</strong></p>
        <p class="status pending">Payment status: Pending Verification</p>
        <p class="muted">Your order will be processed once we confirm your transfer of <strong>${naira(o.total)}</strong>. Send us your order and receipt on WhatsApp to speed things up.</p>
        <a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">${I.wa} Send Order &amp; Receipt on WhatsApp</a>
        <div class="summary left">${o.items.map((i) => `<div class="line sm"><span>${esc(i.name)} × ${i.qty}</span><span>${naira(i.price * i.qty)}</span></div>`).join("")}
          <hr><div class="line"><span>Delivery</span><span>${naira(o.del)}</span></div><div class="line total"><span>Total</span><span>${naira(o.total)}</span></div></div>
        <a class="btn btn-ghost" href="shop.html">Continue Shopping</a></div>`;
    },
    account() {
      const orders = store.get("lx_orders", []);
      $("#ordersWrap").innerHTML = orders.length ? orders.map((o) => `<a class="order-row" href="order.html?ref=${o.ref}"><div><strong>${o.ref}</strong><span class="muted">${new Date(o.date).toLocaleDateString("en-NG", { dateStyle: "medium" })} · ${o.items.length} item(s)</span></div><span class="status pending">${o.status}</span><strong>${naira(o.total)}</strong></a>`).join("")
        : `<div class="empty"><h3>No orders yet on this device</h3><a class="btn btn-primary" href="shop.html">Start Shopping</a></div>`;
    },
    wishlist() {
      const w = Wish.items().map(byId).filter(Boolean);
      $("#wishGrid").innerHTML = w.length ? w.map(card).join("") : `<div class="empty"><h3>Your wishlist is empty</h3><p class="muted">Tap the heart on any watch to save it here.</p><a class="btn btn-primary" href="shop.html">Browse Watches</a></div>`;
      observeReveal();
    },
    about() { $("#aboutImg").src = STORE.images.women; newsletter(); },
    contact() {
      $("#waLink").href = wa("Hello LUXORA 28, I would like to make an enquiry about your wristwatch collection.");
      $("#contactForm").onsubmit = (e) => {
        e.preventDefault(); const f = e.target;
        if (!f.checkValidity()) { f.reportValidity(); return; }
        const d = Object.fromEntries(new FormData(f));
        const msg = `Hello LUXORA 28,\n\nSubject: ${d.subject}\n\n${d.message}\n\n— ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}`;
        const win = window.open(wa(msg), "_blank", "noopener");
        $("#contactMsg").className = "form-msg ok";
        $("#contactMsg").textContent = win === null ? "Please allow pop-ups, or tap the WhatsApp button to send your message." : "Your enquiry has opened in WhatsApp — press send and we'll reply shortly.";
        if (win !== null) f.reset();
      };
    },
    policies() {},
  };

  function newsletter() {
    const f = $("#newsForm"); if (!f) return;
    f.onsubmit = (e) => {
      e.preventDefault();
      const email = f.email.value.trim();
      const msg = $("#newsMsg");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.className = "form-msg err"; msg.textContent = "Please enter a valid email address."; return; }
      window.open(wa(`Hello LUXORA 28, please add me to your mailing list for new arrivals and offers: ${email}`), "_blank", "noopener");
      msg.className = "form-msg ok"; msg.textContent = "Almost done — press send in WhatsApp to confirm your subscription.";
      f.reset();
    };
  }

  renderChrome();
  pages[document.body.dataset.page]?.();
  observeReveal();
})();
