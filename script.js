/* ==========================================================================
   Tool Rent Medina — Interactive 48-Item Catalog & WhatsApp Booking Ledger
   Prices and items extracted verbatim from 2GIS (updated 21 июля 2026)
   ========================================================================== */
(function () {
  "use strict";

  const WA_NUMBER = "77471032842";
  const STORAGE_KEY = "tool_rent_medina_cart_v1";

  const CATEGORIES = [
    { id: "all", label: "Все (48)" },
    { id: "demolition", label: "Бетон и демонтаж" },
    { id: "power", label: "Электроинструмент" },
    { id: "paint", label: "Покраска и отделка" },
    { id: "earth", label: "Грунт и участок" },
    { id: "site", label: "Питание и прочее" }
  ];

  // Exact 48 items from 2GIS card 70000001112422820 ("Цены 48")
  const TOOLS = [
    // TEXA (31)
    { id: "t1", name: "Болгарка (УШМ)", brand: "TEXA", cat: "power", price: 3000, from: false },
    { id: "t2", name: "Компрессор", brand: "TEXA", cat: "paint", price: 5000, from: true },
    { id: "t3", name: "Отбойный молоток", brand: "TEXA", cat: "demolition", price: 5000, from: true },
    { id: "t4", name: "Бензопила", brand: "TEXA", cat: "earth", price: 7000, from: true },
    { id: "t5", name: "Лобзик", brand: "TEXA", cat: "power", price: 3000, from: true },
    { id: "t6", name: "Строительный пылесос", brand: "TEXA", cat: "paint", price: 5000, from: true },
    { id: "t7", name: "Землябур (мотобур)", brand: "TEXA", cat: "earth", price: 6000, from: true },
    { id: "t8", name: "Миксер строительный", brand: "TEXA", cat: "paint", price: 3000, from: true },
    { id: "t9", name: "Кафелерез", brand: "TEXA", cat: "paint", price: 3000, from: true },
    { id: "t10", name: "Гайковёрт", brand: "TEXA", cat: "power", price: 3000, from: true },
    { id: "t11", name: "Шлифовальная машина («жираф»)", brand: "TEXA", cat: "paint", price: 5000, from: true },
    { id: "t12", name: "Удлинитель", brand: "TEXA", cat: "site", price: 2000, from: true },
    { id: "t13", name: "Перфоратор", brand: "TEXA", cat: "demolition", price: 3000, from: true },
    { id: "t14", name: "Штроборез", brand: "TEXA", cat: "demolition", price: 7000, from: true },
    { id: "t15", name: "Шуруповёрт", brand: "TEXA", cat: "power", price: 2500, from: true },
    { id: "t16", name: "Паяльник для пластиковых труб (утюг)", brand: "TEXA", cat: "site", price: 3000, from: true },
    { id: "t17", name: "Кусторез", brand: "TEXA", cat: "earth", price: 5000, from: true },
    { id: "t18", name: "Сварочный инвертор (сварка)", brand: "TEXA", cat: "power", price: 4000, from: true },
    { id: "t19", name: "Вибратор для бетона", brand: "TEXA", cat: "demolition", price: 4000, from: true },
    { id: "t20", name: "Циркулярная пила («пчела»)", brand: "TEXA", cat: "power", price: 3000, from: true },
    { id: "t21", name: "Торцовочная пила", brand: "TEXA", cat: "power", price: 5000, from: true },
    { id: "t22", name: "Реноватор", brand: "TEXA", cat: "power", price: 3000, from: true },
    { id: "t23", name: "Лазерный уровень", brand: "TEXA", cat: "paint", price: 3500, from: true },
    { id: "t24", name: "Виброрейка", brand: "TEXA", cat: "demolition", price: 10000, from: true },
    { id: "t25", name: "Дизельная тепловая пушка", brand: "TEXA", cat: "site", price: 7000, from: true },
    { id: "t26", name: "Электрическая тепловая пушка", brand: "TEXA", cat: "site", price: 3000, from: false },
    { id: "t27", name: "Стабилизатор напряжения", brand: "TEXA", cat: "site", price: 5000, from: true },
    { id: "t28", name: "Водяной насос", brand: "TEXA", cat: "site", price: 6000, from: true },
    { id: "t29", name: "Плиткорез под 45°", brand: "TEXA", cat: "paint", price: 7000, from: true },
    { id: "t30", name: "Триммер бензиновый", brand: "TEXA", cat: "earth", price: 7000, from: true },
    { id: "t31", name: "Газонокосилка бензиновая", brand: "TEXA", cat: "earth", price: 8000, from: false },

    // Grad (2)
    { id: "g1", name: "Вибротрамбовка", brand: "Grad", cat: "earth", price: 9000, from: true },
    { id: "g2", name: "Виброплита", brand: "Grad", cat: "earth", price: 9000, from: true },

    // OXYPROP (4)
    { id: "o1", name: "Краскопульт 395", brand: "OXYPROP", cat: "paint", price: 10000, from: true },
    { id: "o2", name: "Краскопульт 495", brand: "OXYPROP", cat: "paint", price: 12000, from: true },
    { id: "o3", name: "Краскопульт 595", brand: "OXYPROP", cat: "paint", price: 15000, from: false },
    { id: "o4", name: "Краскопульт 1695", brand: "OXYPROP", cat: "paint", price: 25000, from: true },

    // Huter (2)
    { id: "h1", name: "Бетономешалка", brand: "Huter", cat: "demolition", price: 5000, from: true },
    { id: "h2", name: "Скарификатор", brand: "Huter", cat: "earth", price: 7000, from: true },

    // Китай (4)
    { id: "c1", name: "Бетонорез кольцевой электрический", brand: "Прокат", cat: "demolition", price: 25000, from: true },
    { id: "c2", name: "Лестница П-образная", brand: "Прокат", cat: "site", price: 6000, from: true },
    { id: "c3", name: "Кувалда", brand: "Прокат", cat: "demolition", price: 2000, from: true },
    { id: "c4", name: "Газовый ключ", brand: "Прокат", cat: "site", price: 2000, from: true },

    // Pit (1)
    { id: "p1", name: "Мотокультиватор", brand: "Pit", cat: "earth", price: 15000, from: true },

    // Аренда (4)
    { id: "a1", name: "Мойка высокого давления (Kärcher)", brand: "Аренда", cat: "site", price: 7000, from: false },
    { id: "a2", name: "Сабельная пила", brand: "Аренда", cat: "power", price: 5000, from: true },
    { id: "a3", name: "Генератор", brand: "Аренда", cat: "site", price: 7000, from: true },
    { id: "a4", name: "Гидравлические пресс-клещи", brand: "Аренда", cat: "site", price: 5000, from: true }
  ];

  let activeCat = "all";
  let searchQuery = "";
  let days = 1;
  let deliveryMode = "pickup";
  let selectedIds = new Set();

  // Restore saved cart
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.ids)) {
      saved.ids.forEach((id) => {
        if (TOOLS.some((t) => t.id === id)) selectedIds.add(id);
      });
      if (saved.days >= 1 && saved.days <= 30) days = saved.days;
      if (saved.deliveryMode === "delivery" || saved.deliveryMode === "pickup") deliveryMode = saved.deliveryMode;
    }
  } catch (_) {}

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        ids: Array.from(selectedIds),
        days,
        deliveryMode
      }));
    } catch (_) {}
  }

  function fmt(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  function priceLabel(t) {
    return (t.from ? "от " : "") + fmt(t.price) + " ₸";
  }

  /* ---- Live Open/Closed Status (Asia/Almaty: Mon-Thu, Sat-Sun 09:00-17:00, Fri closed) ---- */
  function updateLiveStatus() {
    const dot = document.getElementById("live-dot");
    const txt = document.getElementById("live-status");
    if (!dot || !txt) return;
    try {
      const now = new Date();
      const dayStr = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Almaty", weekday: "short" }).format(now);
      const timeStr = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Almaty", hour: "2-digit", minute: "2-digit", hour12: false }).format(now);
      const [h, m] = timeStr.split(":").map(Number);
      const mins = h * 60 + m;
      const isFriday = dayStr === "Fri";
      const isOpen = !isFriday && mins >= 9 * 60 && mins < 17 * 60;
      dot.classList.toggle("is-open", isOpen);
      if (isOpen) {
        txt.textContent = "Сейчас открыто до 17:00 · Пн–Чт, Сб–Вс 09:00–17:00";
      } else if (isFriday) {
        txt.textContent = "Пятница — выходной · Откроемся в субботу в 09:00";
      } else {
        txt.textContent = "Сейчас закрыто · Работаем Пн–Чт, Сб–Вс 09:00–17:00";
      }
    } catch (_) {
      txt.textContent = "Пн–Чт, Сб–Вс 09:00–17:00 · Пятница выходной";
    }
  }
  updateLiveStatus();

  /* ---- Render Tabs ---- */
  const tabsWrap = document.getElementById("catalog-tabs");
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab-btn" + (cat.id === activeCat ? " active" : "");
    btn.textContent = cat.label;
    btn.addEventListener("click", () => {
      activeCat = cat.id;
      tabsWrap.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog();
    });
    tabsWrap.appendChild(btn);
  });

  /* ---- Search ---- */
  const searchInput = document.getElementById("catalog-search");
  const searchClear = document.getElementById("search-clear");
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    searchClear.classList.toggle("show", searchQuery.length > 0);
    renderCatalog();
  });
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    searchClear.classList.remove("show");
    searchInput.focus();
    renderCatalog();
  });

  /* ---- Render Catalog List ---- */
  const listEl = document.getElementById("catalog-list");
  const countEl = document.getElementById("catalog-count");

  function toggleTool(id) {
    if (selectedIds.has(id)) selectedIds.delete(id);
    else selectedIds.add(id);
    saveState();
    renderCatalog();
    renderBooking();
  }

  function renderCatalog() {
    const filtered = TOOLS.filter((t) => {
      const catOk = activeCat === "all" || t.cat === activeCat;
      if (!catOk) return false;
      if (!searchQuery) return true;
      return `${t.name} ${t.brand}`.toLowerCase().includes(searchQuery);
    });

    countEl.textContent = `Показано: ${filtered.length} из ${TOOLS.length}`;
    if (!filtered.length) {
      listEl.innerHTML = `<div class="catalog-empty">По запросу «${searchQuery}» ничего не найдено. Напишите нам в WhatsApp — возможно, нужная модель есть на складе.</div>`;
      return;
    }

    listEl.innerHTML = "";
    filtered.forEach((t) => {
      const isSel = selectedIds.has(t.id);
      const row = document.createElement("div");
      row.className = "ledger-row" + (isSel ? " selected" : "");
      row.setAttribute("role", "button");
      row.setAttribute("tabindex", "0");
      row.setAttribute("aria-pressed", isSel ? "true" : "false");
      row.innerHTML = `
        <div>
          <div class="ledger-name">${t.name}</div>
          <span class="ledger-brand">${t.brand}</span>
        </div>
        <div class="ledger-price">${priceLabel(t)}<small>за сутки</small></div>
        <button type="button" class="add-toggle" aria-label="${isSel ? "Убрать" : "Добавить"} ${t.name}">${isSel ? "✓" : "+"}</button>
      `;
      row.addEventListener("click", (e) => {
        if (e.target.closest(".add-toggle")) {
          e.stopPropagation();
        }
        toggleTool(t.id);
      });
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleTool(t.id);
        }
      });
      listEl.appendChild(row);
    });
  }

  /* ---- Render Booking Panel ---- */
  const selListEl = document.getElementById("selected-list");
  const cartCountEl = document.getElementById("cart-count");
  const mCountEl = document.getElementById("m-count");
  const daysOut = document.getElementById("days-output");
  const estTotal = document.getElementById("estimate-total");
  const perkEl = document.getElementById("delivery-perk");

  function renderBooking() {
    const items = TOOLS.filter((t) => selectedIds.has(t.id));
    cartCountEl.textContent = items.length;
    mCountEl.textContent = items.length;
    daysOut.textContent = days;

    if (!items.length) {
      selListEl.innerHTML = `<div class="sel-empty">Отметьте один или несколько инструментов слева — они добавятся сюда с расчётом суммы.</div>`;
    } else {
      selListEl.innerHTML = "";
      items.forEach((t) => {
        const div = document.createElement("div");
        div.className = "sel-item";
        div.innerHTML = `
          <strong>${t.name}</strong>
          <span>${priceLabel(t)}</span>
          <button type="button" class="sel-remove" aria-label="Убрать ${t.name}">×</button>
        `;
        div.querySelector(".sel-remove").addEventListener("click", () => toggleTool(t.id));
        selListEl.appendChild(div);
      });
    }

    const dailySum = items.reduce((acc, t) => acc + t.price, 0);
    const hasFrom = items.some((t) => t.from);
    const rentTotal = dailySum * days;
    const freeDelivery = days >= 3;

    let display = items.length ? `${hasFrom ? "от " : ""}${fmt(rentTotal)} ₸` : "0 ₸";
    if (deliveryMode === "delivery" && !freeDelivery && items.length) {
      display += " + доставка";
    }
    estTotal.textContent = display;

    if (deliveryMode === "pickup") {
      perkEl.className = "delivery-perk";
      perkEl.textContent = "Самовывоз: ул. Торайгырова, 51 (1 этаж, 8 парковочных мест).";
    } else if (freeDelivery) {
      perkEl.className = "delivery-perk free";
      perkEl.textContent = "✓ Бесплатная доставка по городу (аренда от 3 суток).";
    } else {
      perkEl.className = "delivery-perk";
      perkEl.textContent = "Доставка по городу и области — от 1 500 ₸ (бесплатно от 3 суток).";
    }

    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.delivery === deliveryMode);
    });
  }

  document.getElementById("days-minus").addEventListener("click", () => {
    if (days > 1) { days--; saveState(); renderBooking(); }
  });
  document.getElementById("days-plus").addEventListener("click", () => {
    if (days < 30) { days++; saveState(); renderBooking(); }
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      deliveryMode = btn.dataset.delivery;
      saveState();
      renderBooking();
    });
  });

  document.getElementById("jump-booking").addEventListener("click", () => {
    document.getElementById("booking-panel").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  document.getElementById("mobile-book-btn").addEventListener("click", () => {
    document.getElementById("booking-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---- Submit to WhatsApp ---- */
  document.getElementById("booking-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("b-name").value.trim() || "Клиент";
    const dateInfo = document.getElementById("b-date").value.trim();
    const comment = document.getElementById("b-comment").value.trim();
    const items = TOOLS.filter((t) => selectedIds.has(t.id));
    const lines = [
      "Здравствуйте! Пишу с сайта Tool Rent Medina.",
      `Имя: ${name}`,
      `Срок: ${days} сут.`,
      `Получение: ${deliveryMode === "delivery" ? (days >= 3 ? "Доставка (от 3 дней — бесплатно)" : "Доставка по Алматы/области") : "Самовывоз (Торайгырова, 51)"}`
    ];
    if (items.length) {
      lines.push("Выбранные инструменты:");
      items.forEach((t) => lines.push(`• ${t.name} (${t.brand}) — ${priceLabel(t)}/сут`));
      const daily = items.reduce((a, b) => a + b.price, 0);
      lines.push(`Ориентир: от ${fmt(daily * days)} ₸`);
    } else {
      lines.push("Нужна помощь с подбором инструмента.");
    }
    if (dateInfo) lines.push(`Дата/район: ${dateInfo}`);
    if (comment) lines.push(`Комментарий: ${comment}`);

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  });

  /* ---- Lightbox ---- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-cap");
  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lbImg.src = btn.dataset.lightbox;
      lbImg.alt = btn.dataset.cap || "";
      lbCap.textContent = btn.dataset.cap || "";
      lb.classList.add("open");
    });
  });
  function closeLb() { lb.classList.remove("open"); }
  document.getElementById("lb-close").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  /* ---- Boot ---- */
  renderCatalog();
  renderBooking();
})();
