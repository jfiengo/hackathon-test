const PRODUCTS = {
  "meridian-skillet": {
    id: "meridian-skillet",
    name: "The Meridian Skillet",
    price: 148,
    category: "iron",
    blurb: "10-inch · pre-seasoned iron",
    description:
      "A 10-inch pre-seasoned cast-iron skillet finished in the shop back room over oak. Built for a weeknight sear and Sunday eggs; it holds heat on a drafty coastal stove. Wipe, dry, and oil after use — do not soak.",
    image:
      "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=800&q=80&auto=format&fit=crop",
    alt: "Breakfast spread with skillet-cooked food",
  },
  "hearth-dutch": {
    id: "hearth-dutch",
    name: "The Hearth Dutch Oven",
    price: 225,
    category: "iron",
    blurb: "5.5 qt · enamel-lined iron",
    description:
      "A 5.5-quart enamel-lined iron pot for stews, bread, and a table of four or more. The enamel needs no seasoning; use low-to-medium heat and wood or silicone tools. Oven-safe; avoid thermal shock from a cold rinse.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80&auto=format&fit=crop",
    alt: "Dutch oven with a seared roast",
  },
  "tide-bowl": {
    id: "tide-bowl",
    name: "Tide Pool Bowl Set",
    price: 92,
    category: "table",
    blurb: "Set of four · stoneware",
    description:
      "A set of four stoneware bowls thrown in Rockland and glazed in the tide-pool gray mixed on a March afternoon. Oven-to-table for soup, grain, or a picnic on the rocks. Dishwasher-safe; skip sudden temperature swings.",
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&q=80&auto=format&fit=crop",
    alt: "Stacked handmade ceramic bowls",
  },
  "driftwood-board": {
    id: "driftwood-board",
    name: "Driftwood Cutting Board",
    price: 78,
    category: "table",
    blurb: "Maple · juice groove",
    description:
      "Hard maple with a juice groove, sized for one good knife and a small Port Meridian counter. Oil with food-grade mineral oil; hand-wash and dry upright. Keep it out of the dishwasher.",
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80&auto=format&fit=crop",
    alt: "Ceramic bowls on a wooden board",
  },
  "port-apron": {
    id: "port-apron",
    name: "Port Linen Apron",
    price: 64,
    category: "linen",
    blurb: "Natural flax · adjustable",
    description:
      "Natural flax from a mill twenty minutes inland of Port Meridian, with an adjustable neck and long ties. Softens with washing; cut for shop work and home cooking. Machine-wash cold and line-dry.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&auto=format&fit=crop",
    alt: "Linen kitchen textiles in a bright workspace",
  },
  "harbor-towels": {
    id: "harbor-towels",
    name: "Harbor Tea Towels",
    price: 36,
    category: "linen",
    blurb: "Set of two · washed linen",
    description:
      "A set of two washed-linen tea towels that dry glass without lint. Hang them by the stove; they improve with use. Machine-wash and skip the fabric softener so the flax keeps its tooth.",
    image:
      "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80&auto=format&fit=crop",
    alt: "Kitchen linens in a sunlit room",
  },
  "sea-salt": {
    id: "sea-salt",
    name: "Meridian Sea Salt",
    price: 18,
    category: "pantry",
    blurb: "8 oz · cold-smoked flakes",
    description:
      "Eight ounces of cold-smoked sea flakes packed on Commercial Street. Finish roasted fish, eggs, or a tomato salad — this is not a cooking salt. Keep the tin sealed and dry.",
    image:
      "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=800&q=80&auto=format&fit=crop",
    alt: "Olive oil and pantry ingredients",
  },
  "beeswax-candle": {
    id: "beeswax-candle",
    name: "Shop Beeswax Candle",
    price: 32,
    category: "pantry",
    blurb: "40-hour burn · unscented",
    description:
      "Unscented shop beeswax with about forty hours of burn, the same wax that still scents the storefront. Trim the wick and let the first melt pool reach the rim so it burns evenly.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format&fit=crop",
    alt: "Warm shop interior",
  },
};

const CART_KEY = "harbor-hearth-cart";

const LOGO_SVG = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#1c1917"/><path d="M6 20c4-7 16-7 20 0" fill="none" stroke="#e8dcc8" stroke-width="1.6"/><path d="M16 9v6" stroke="#b85c38" stroke-width="1.6" stroke-linecap="round"/><path d="M13.5 13.5 16 11l2.5 2.5" fill="none" stroke="#b85c38" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function pageName() {
  const file = window.location.pathname.split("/").pop() || "index.html";
  return file === "" ? "index.html" : file;
}

function headerHTML() {
  const current = pageName();
  const link = (href, label) =>
    `<a href="${href}" ${current === href ? 'aria-current="page"' : ""}>${label}</a>`;

  return `
    <header class="site-header">
      <a class="logo" href="index.html">${LOGO_SVG}<span>Harbor &amp; Hearth</span></a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <div class="header-end">
        <nav class="nav" id="site-nav">
          ${link("index.html", "Home")}
          ${link("shop.html", "Shop")}
          ${link("about.html", "Story")}
          ${link("visit.html", "Visit")}
        </nav>
        <button class="cart-toggle" type="button" aria-label="Open cart">
          Cart
          <span class="cart-count" data-cart-count>0</span>
        </button>
      </div>
    </header>
  `;
}

function footerHTML() {
  return `
    <footer class="site-footer">
      <div>
        <h2>Harbor &amp; Hearth</h2>
        <p>Coastal cookware and kitchen linen from Port Meridian, Maine. Built slowly. Meant to be used hard.</p>
        <form class="newsletter" data-newsletter>
          <input type="email" name="email" placeholder="Email for restocks" aria-label="Email for restocks" required />
          <button class="btn" type="submit">Join</button>
        </form>
      </div>
      <div>
        <h2>Shop</h2>
        <ul>
          <li><a href="shop.html">All goods</a></li>
          <li><a href="shop.html#iron">Iron</a></li>
          <li><a href="about.html">Our story</a></li>
          <li><a href="visit.html">The storefront</a></li>
        </ul>
      </div>
      <div>
        <h2>Visit</h2>
        <p>14 Commercial Street<br>Port Meridian, ME 04841<br>Tue–Sun, 10–6</p>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Harbor &amp; Hearth. A demonstration shop.</span>
        <span>No real orders are processed.</span>
      </div>
    </footer>
  `;
}

function cartHTML() {
  return `
    <div class="cart-backdrop" data-cart-backdrop></div>
    <aside class="cart-drawer" data-cart-drawer aria-label="Shopping cart">
      <header>
        <h2>Your basket</h2>
        <button class="btn btn--small" type="button" data-cart-close>Close</button>
      </header>
      <ul class="cart-items" data-cart-items></ul>
      <div class="cart-total"><span>Total</span><span data-cart-total>$0</span></div>
      <button class="btn btn--primary" type="button" data-checkout>Checkout</button>
    </aside>
    <div class="toast" data-toast role="status"></div>
  `;
}

function money(value) {
  return `$${value.toFixed(0)}`;
}

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch {
    return {};
  }
}

function writeCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function addToCart(id) {
  const cart = readCart();
  cart[id] = (cart[id] || 0) + 1;
  writeCart(cart);
  showToast(`${PRODUCTS[id].name} added to basket`);
}

function removeFromCart(id) {
  const cart = readCart();
  delete cart[id];
  writeCart(cart);
}

function cartEntries() {
  return Object.entries(readCart())
    .map(([id, qty]) => ({ product: PRODUCTS[id], qty }))
    .filter((item) => item.product);
}

function renderCart() {
  const items = cartEntries();
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = String(count);
  });

  const list = document.querySelector("[data-cart-items]");
  if (!list) return;

  if (!items.length) {
    list.innerHTML = `<li class="cart-empty">Your basket is empty. The skillet is a good place to start.</li>`;
  } else {
    list.innerHTML = items
      .map(
        ({ product, qty }) => `
        <li class="cart-item">
          <div>
            <strong>${product.name}</strong>
            <div>${qty} × ${money(product.price)}</div>
          </div>
          <button class="btn btn--small" type="button" data-remove="${product.id}">Remove</button>
        </li>`
      )
      .join("");
  }

  const totalEl = document.querySelector("[data-cart-total]");
  if (totalEl) totalEl.textContent = money(total);
}

function setCartOpen(open) {
  document.querySelector("[data-cart-drawer]")?.classList.toggle("is-open", open);
  document.querySelector("[data-cart-backdrop]")?.classList.toggle("is-open", open);
}

function showToast(message) {
  const toast = document.querySelector("[data-toast]");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function applyFilter(filter) {
  document.querySelectorAll("#catalog li").forEach((item) => {
    item.hidden = filter !== "all" && item.dataset.category !== filter;
  });
}

function renderCatalog() {
  const catalog = document.querySelector("#catalog");
  if (!catalog) return;

  const hash = window.location.hash.replace("#", "");
  const initial = ["iron", "table", "linen", "pantry"].includes(hash) ? hash : "all";

  catalog.innerHTML = Object.values(PRODUCTS)
    .map(
      (product) => `
      <li data-category="${product.category}">
        <article class="product-card">
          <a href="#${product.id}">
            <img src="${product.image}" alt="${product.alt}" />
            <h3>${product.name}</h3>
            <p class="product-card__blurb">${product.blurb}</p>
          </a>
          <p class="product-card__description">${product.description}</p>
          <div class="product-card__meta">
            <span>${money(product.price)}</span>
            <button type="button" class="btn btn--small" data-add="${product.id}">Add to cart</button>
          </div>
        </article>
      </li>`
    )
    .join("");

  document.querySelectorAll("[data-filter]").forEach((chip) => {
    const active = chip.dataset.filter === initial;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-selected", String(active));
  });

  applyFilter(initial);
}

function mountIncludes() {
  document.querySelectorAll("[data-include]").forEach((node) => {
    const type = node.getAttribute("data-include");
    if (type === "header") node.outerHTML = headerHTML();
    if (type === "footer") node.outerHTML = footerHTML();
    if (type === "cart") node.outerHTML = cartHTML();
  });
}

function bindEvents() {
  const nav = document.querySelector("#site-nav");
  const toggle = document.querySelector(".nav-toggle");
  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  document.querySelector(".cart-toggle")?.addEventListener("click", () => setCartOpen(true));
  document.querySelector("[data-cart-close]")?.addEventListener("click", () => setCartOpen(false));
  document.querySelector("[data-cart-backdrop]")?.addEventListener("click", () => setCartOpen(false));

  document.body.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    if (add) addToCart(add.dataset.add);

    const remove = event.target.closest("[data-remove]");
    if (remove) removeFromCart(remove.dataset.remove);
  });

  document.querySelector("[data-checkout]")?.addEventListener("click", () => {
    if (!cartEntries().length) {
      showToast("Add a piece before checking out.");
      return;
    }
    writeCart({});
    setCartOpen(false);
    showToast("Demo checkout complete. No charge was made.");
  });

  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.reset();
      showToast("You are on the restock list.");
    });
  });

  document.querySelectorAll("[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((other) => {
        other.classList.toggle("is-active", other === chip);
        other.setAttribute("aria-selected", String(other === chip));
      });
      const filter = chip.dataset.filter;
      applyFilter(filter);
      history.replaceState(null, "", filter === "all" ? "shop.html" : `shop.html#${filter}`);
    });
  });

  const contact = document.querySelector("#contact-form");
  contact?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = contact.querySelector(".form-status");
    const data = new FormData(contact);
    if (![...data.values()].every(Boolean)) {
      status.textContent = "Please fill in every field.";
      return;
    }
    contact.reset();
    status.textContent = "Received. In the real shop, Mara would write back.";
  });
}

mountIncludes();
renderCatalog();
bindEvents();
renderCart();
