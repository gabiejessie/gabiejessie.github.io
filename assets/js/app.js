(() => {
  const config = window.WEDDING_CONFIG;
  const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const el = byId(id);
    if (el && value) el.textContent = value;
  };
  const mapUrl = (venue, address) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue}, ${address}`)}`;

  /* ---------- Conteúdo vindo do config ---------- */
  document.querySelectorAll("[data-name]").forEach((el) => {
    el.textContent = config.names[Number(el.dataset.name)];
  });
  setText("hero-date", config.dateShort);
  setText("footer-date", config.dateShort);
  setText("event-date", config.dateLabel);
  setText("event-time", config.time);
  setText("ceremony-venue", config.ceremonyVenue);
  setText("ceremony-address", config.ceremonyAddress);
  setText("celebration-venue", config.celebrationVenue);
  setText("celebration-address", config.celebrationAddress);
  setText("arrival-note", config.arrivalNote);
  setText("dress-code", config.dressCode);
  byId("ceremony-map").href = mapUrl(config.ceremonyVenue, config.ceremonyAddress);
  byId("celebration-map").href = mapUrl(config.celebrationVenue, config.celebrationAddress);

  if (config.rsvpDeadline) {
    const deadline = byId("rsvp-deadline");
    deadline.textContent = `Confirme até ${config.rsvpDeadline}.`;
    deadline.hidden = false;
  }

  /* ---------- Agenda ---------- */
  const start = new Date(config.dateISO);
  const toCal = (date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(start.getTime() + 6 * 60 * 60 * 1000);
  const calendarParams = new URLSearchParams({
    action: "TEMPLATE",
    text: `Casamento ${config.names.join(" & ")}`,
    dates: `${toCal(start)}/${toCal(end)}`,
    location: `${config.ceremonyVenue}, ${config.ceremonyAddress}`,
    details: `Chegada às 15h30. Comemoração: ${config.celebrationVenue}, ${config.celebrationAddress}.`
  });
  byId("calendar-link").href = `https://calendar.google.com/calendar/render?${calendarParams}`;

  /* ---------- Contagem regressiva ---------- */
  const countdown = byId("countdown");
  const units = {
    days: countdown.querySelector('[data-unit="days"]'),
    hours: countdown.querySelector('[data-unit="hours"]'),
    minutes: countdown.querySelector('[data-unit="minutes"]')
  };
  const tick = () => {
    const diff = start.getTime() - Date.now();
    if (diff <= 0) {
      countdown.innerHTML = '<p class="countdown-done">É hoje.</p>';
      return false;
    }
    const minutes = Math.floor(diff / 60000);
    units.days.textContent = Math.floor(minutes / 1440);
    units.hours.textContent = String(Math.floor((minutes % 1440) / 60)).padStart(2, "0");
    units.minutes.textContent = String(minutes % 60).padStart(2, "0");
    return true;
  };
  if (tick()) setInterval(tick, 30000);

  /* ---------- Menu mobile ---------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = byId("site-nav");
  const setMenu = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    siteNav.classList.toggle("is-open", open);
  };
  menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
  siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Animação de entrada ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Paleta ---------- */
  const palette = byId("palette");
  config.palette.forEach((group) => {
    const wrap = document.createElement("div");
    wrap.className = "palette-group";
    const title = document.createElement("p");
    title.className = "mini";
    title.textContent = group.group;
    const row = document.createElement("ul");
    group.colors.forEach((color) => {
      const item = document.createElement("li");
      item.style.setProperty("--swatch", color.hex);
      item.title = `${color.name} ${color.hex}`;
      const name = document.createElement("span");
      name.textContent = color.name;
      item.append(name);
      row.append(item);
    });
    wrap.append(title, row);
    palette.append(wrap);
  });

  /* ---------- RSVP ---------- */
  const form = byId("rsvp-form");
  const countField = byId("guest-count-field");
  const countInput = byId("guest-count");
  const namesGroup = byId("guest-names-group");
  const namesInput = byId("guest-names");
  const feedback = byId("rsvp-feedback");

  const syncForm = () => {
    const going = form.elements.answer.value === "yes";
    const needsNames = going && Number(countInput.value) > 1;
    countField.hidden = !going;
    namesGroup.hidden = !needsNames;
    namesInput.disabled = !needsNames;
    feedback.textContent = "";
  };
  form.addEventListener("change", syncForm);
  syncForm();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const going = data.get("answer") === "yes";
    const total = Number(data.get("guests") || 1);
    const companions = String(data.get("guestNames") || "")
      .split(/\r?\n/).map((n) => n.trim()).filter(Boolean);

    if (!name) {
      feedback.textContent = "Coloque seu nome.";
      byId("guest-name").focus();
      return;
    }
    if (going && total > 1 && companions.length !== total - 1) {
      const missing = total - 1;
      feedback.textContent = `Coloque ${missing} ${missing === 1 ? "nome" : "nomes"} de acompanhante, um por linha.`;
      namesInput.focus();
      return;
    }

    const [a, b] = config.names;
    let body;
    if (!going) {
      body = "Infelizmente não vou conseguir ir ao casamento. Desejo um dia lindo para vocês!";
    } else if (companions.length) {
      body = `Confirmo presença no casamento. Vamos em ${total}:\n${[name, ...companions].map((n) => `• ${n}`).join("\n")}`;
    } else {
      body = "Confirmo minha presença no casamento!";
    }
    const message = `Oi, ${a} e ${b}! Aqui é ${name}.\n\n${body}`;
    const phone = config.whatsappNumber.replace(/\D/g, "");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    feedback.textContent = "Abrimos o WhatsApp. É só enviar a mensagem.";
  });

  /* ---------- Pix ---------- */
  const crc16 = (value) => {
    let crc = 0xffff;
    for (let i = 0; i < value.length; i += 1) {
      crc ^= value.charCodeAt(i) << 8;
      for (let bit = 0; bit < 8; bit += 1) {
        crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
        crc &= 0xffff;
      }
    }
    return crc;
  };

  const pixPayload = (amount) => {
    const field = (id, value) => `${id}${String(value.length).padStart(2, "0")}${value}`;
    const account = field("00", "br.gov.bcb.pix") + field("01", config.pixKey);
    let payload = field("00", "01") + field("26", account) + field("52", "0000") + field("53", "986");
    if (amount > 0) payload += field("54", amount.toFixed(2));
    payload += field("58", "BR") + field("59", config.pixName.slice(0, 25)) +
      field("60", config.pixCity.slice(0, 15)) + field("62", field("05", "***")) + "6304";
    return payload + crc16(payload).toString(16).toUpperCase().padStart(4, "0");
  };

  const copy = async (text, target, okMessage) => {
    try {
      await navigator.clipboard.writeText(text);
      target.textContent = okMessage;
    } catch {
      target.textContent = "Não deu para copiar automaticamente. Selecione o texto e copie.";
    }
  };

  setText("pix-key", config.pixKey);
  setText("pix-copypaste", config.pixCopyPaste);
  const pixFeedback = byId("pix-feedback");
  byId("copy-pix-key").addEventListener("click", () => copy(config.pixKey, pixFeedback, "Chave copiada."));
  byId("copy-pix-code").addEventListener("click", () => copy(config.pixCopyPaste, pixFeedback, "Código copiado. Cole na área Pix do seu banco."));

  /* ---------- Presentes ---------- */
  const giftGrid = byId("gift-grid");
  const dialog = byId("gift-dialog");
  let currentPayload = "";

  const giftPager = byId("gift-pager");
  const smallScreen = matchMedia("(max-width: 600px)");
  let giftPage = 0;

  const giftArt = (gift) => {
    const paths = (window.GIFT_ICONS || {})[gift.icon];
    return paths
      ? `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`
      : "";
  };

  const makeGiftCard = (gift, index) => {
    const card = document.createElement("article");
    card.className = `gift tone-${index % 3}`;
    card.innerHTML = `
      <div class="gift-top">
        <div class="gift-art" aria-hidden="true">${giftArt(gift)}</div>
        <span class="gift-num">${String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3></h3>
      <p></p>
      <div class="gift-foot">
        <strong>${brl.format(gift.amount)}</strong>
        <button class="btn btn-small" type="button">Presentear</button>
      </div>`;
    card.querySelector("h3").textContent = gift.title;
    const description = card.querySelector("p");
    if (gift.description) description.textContent = gift.description;
    else description.remove();
    card.querySelector("button").addEventListener("click", () => openGift(gift, index));
    return card;
  };

  // Paginação: 6 por página no computador, 5 no celular.
  const perPage = () => (smallScreen.matches ? 5 : 6);
  const pageCount = () => Math.ceil(config.gifts.length / perPage());

  function renderGifts(scroll = false) {
    const size = perPage();
    giftPage = Math.min(giftPage, pageCount() - 1);
    const start = giftPage * size;
    giftGrid.replaceChildren(
      ...config.gifts.slice(start, start + size).map((gift, i) => makeGiftCard(gift, start + i))
    );
    giftGrid.classList.remove("is-turning");
    void giftGrid.offsetWidth;
    giftGrid.classList.add("is-turning");
    renderPager();
    if (scroll) {
      const top = byId("presentes").getBoundingClientRect().top;
      if (top < 0) byId("presentes").scrollIntoView({ behavior: "smooth" });
    }
  }

  function renderPager() {
    const total = pageCount();
    giftPager.replaceChildren();
    if (total < 2) return;
    const button = (label, page, extra = {}) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = extra.className || "";
      el.innerHTML = label;
      if (extra.ariaLabel) el.setAttribute("aria-label", extra.ariaLabel);
      if (page === giftPage && extra.isPage) el.setAttribute("aria-current", "page");
      el.disabled = page < 0 || page >= total;
      el.addEventListener("click", () => { giftPage = page; renderGifts(true); });
      return el;
    };
    giftPager.append(button("‹", giftPage - 1, { className: "pager-step", ariaLabel: "Página anterior" }));
    for (let page = 0; page < total; page += 1) {
      giftPager.append(button(String(page + 1), page, { className: "pager-page", isPage: true, ariaLabel: `Página ${page + 1}` }));
    }
    giftPager.append(button("›", giftPage + 1, { className: "pager-step", ariaLabel: "Próxima página" }));
  }

  smallScreen.addEventListener("change", () => renderGifts());
  renderGifts();

  function openGift(gift, index = 0) {
    currentPayload = pixPayload(gift.amount);
    const art = byId("gift-dialog-art");
    art.className = `dialog-art gift-art tone-${index % 3}`;
    art.innerHTML = giftArt(gift);
    setText("gift-dialog-title", gift.title);
    setText("gift-dialog-amount", brl.format(gift.amount));
    byId("gift-feedback").textContent = "";
    const qr = byId("gift-qr");
    qr.replaceChildren();
    const hasQr = typeof QRCode !== "undefined";
    if (hasQr) {
      new QRCode(qr, {
        text: currentPayload, width: 200, height: 200,
        colorDark: "#3e4630", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M
      });
    }
    byId("gift-pix-hint").textContent = hasQr
      ? "Escaneie no app do banco. O valor já vem preenchido."
      : "O QR Code não carregou. Use o Pix copia e cola abaixo.";
    dialog.showModal();
  }

  byId("copy-gift-code").addEventListener("click", () =>
    copy(currentPayload, byId("gift-feedback"), "Copiado. Cole na área Pix do seu banco."));
  byId("close-gift-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
