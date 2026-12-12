/* =========================================================
   MAIN SCRIPT  |  You normally do NOT need to edit this file.
   यो फाइल सामान्यतया बदल्नु पर्दैन। सामग्री data/ फोल्डरमा छ।
   It builds the menu, footer, portfolio and creator sections
   from the files in the data/ folder.
   ========================================================= */

(function () {
  const S = window.SITE || {};

  /* ---------- Menu (add a page here if you make a new one) ---------- */
  const PAGES = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "portfolio.html", label: "Portfolio" },
    { href: "creator-side.html", label: "Creator Side" },
    { href: "contact.html", label: "Contact" }
  ];

  /* ---------- Social icons (SVG) ---------- */
  const ICONS = {
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.3v13.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .8.1V10.2a6 6 0 1 0 5.2 6V9.4a7.6 7.6 0 0 0 4.4 1.4V7.5a4.3 4.3 0 0 1-3.3-1.7z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4zm-1.2 17.9h1.9L7 4.2H5l12 16z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.2-.8 1-.9 1.1-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.5 13.5 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.2-.3-.3-.6-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7a11.8 11.8 0 0 0 5.7 1.4A11.8 11.8 0 0 0 20.4 3.6z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>'
  };
  window.ICONS = ICONS;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function socialLinks() {
    return (S.socials || [])
      .filter((s) => s.url)
      .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}" title="${esc(s.label)}">${ICONS[s.icon] || esc(s.label)}</a>`)
      .join("");
  }

  /* ---------- Header + footer on every page ---------- */
  const current = location.pathname.split("/").pop() || "index.html";
  const navItems = PAGES.map((p) => `<li><a href="${p.href}" class="${p.href === current ? "active" : ""}">${p.label}</a></li>`).join("");
  const initials = esc(S.shortName || "GB");

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <nav class="container nav" aria-label="Main">
        <a href="index.html" class="logo">${initials.slice(0, 1)}<span>${initials.slice(1)}</span></a>
        <button class="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>
        <ul class="nav-links">${navItems}</ul>
      </nav>`;
    const btn = header.querySelector(".menu-btn");
    const links = header.querySelector(".nav-links");
    btn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "✕" : "☰";
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-row">
          <div class="footer-brand">
            <a href="index.html" class="logo">${esc(S.name)}</a>
            <small>${esc(S.role)}</small>
          </div>
          <nav class="footer-links" aria-label="Footer">${PAGES.map((p) => `<a href="${p.href}">${p.label}</a>`).join("")}</nav>
          <div class="socials">${socialLinks()}</div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${esc(S.name)}</span>
          ${S.phone ? `<a href="tel:${esc(S.phone.replace(/\s/g, ""))}">${esc(S.phone)}</a>` : ""}
          ${S.email ? `<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>` : ""}
          ${S.location ? `<span>${esc(S.location)}</span>` : ""}
        </div>
      </div>`;
  }

  /* ---------- Fill any element that has data-site="key" ---------- */
  document.querySelectorAll("[data-site]").forEach((el) => {
    const v = S[el.dataset.site];
    if (v != null) el.textContent = v;
  });
  document.querySelectorAll("[data-socials]").forEach((el) => (el.innerHTML = socialLinks()));

  /* ---------- Home page ---------- */
  const hero = document.getElementById("hero");
  if (hero && S.heroImage) hero.style.backgroundImage = `linear-gradient(180deg, rgba(11,5,7,.55), rgba(11,5,7,.92)), url("${S.heroImage}")`;
  const homeChannels = document.getElementById("home-channels");
  if (homeChannels && window.CREATOR) homeChannels.innerHTML = (window.CREATOR.channels || []).map((c) => `
      <a class="mini" href="${esc(c.url)}" target="_blank" rel="noopener">
        <span class="icon">${ICONS[c.icon] || ""}</span>
        <span><b>${esc(c.name)}</b><small>${esc(c.handle)}</small></span>
      </a>`).join("");

  /* ---------- Lightbox (shows images, videos, YouTube) ---------- */
  function youtubeId(url) {
    const m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  window.youtubeId = youtubeId;

  let lb;
  function openLightbox(item) {
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.innerHTML = '<button class="close" aria-label="Close">✕</button><div class="inner"></div>';
      document.body.appendChild(lb);
      lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("close")) closeLightbox(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
    }
    let media;
    if (item.type === "youtube") {
      const id = youtubeId(item.src);
      media = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="${esc(item.title)}"></iframe>`;
    } else if (item.type === "video") {
      media = `<video src="${esc(item.src)}" controls autoplay playsinline></video>`;
    } else {
      media = `<img src="${esc(item.src)}" alt="${esc(item.title)}">`;
    }
    lb.querySelector(".inner").innerHTML = `${media}<h3>${esc(item.title)}</h3><p style="color:var(--muted)">${esc(item.description || "")}</p>`;
    lb.classList.add("open");
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("open");
    lb.querySelector(".inner").innerHTML = "";
  }

  function thumbFor(item) {
    if (item.thumb) return item.thumb;
    if (item.type === "youtube") return `https://img.youtube.com/vi/${youtubeId(item.src)}/hqdefault.jpg`;
    return item.src;
  }

  function workCard(item) {
    const card = document.createElement("article");
    card.className = "card";
    const isVideo = item.type === "video" || item.type === "youtube";
    card.innerHTML = `
      <div class="thumb" role="button" tabindex="0" aria-label="Open ${esc(item.title)}">
        <img src="${esc(thumbFor(item))}" alt="${esc(item.title)}" loading="lazy">
        ${isVideo ? '<div class="play"><span>▶</span></div>' : ""}
      </div>
      <div class="body">
        ${item.category ? `<div class="cat">${esc(item.category)}</div>` : ""}
        <h3>${esc(item.title)}</h3>
        ${item.description ? `<p>${esc(item.description)}</p>` : ""}
      </div>`;
    const t = card.querySelector(".thumb");
    t.addEventListener("click", () => openLightbox(item));
    t.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(item); } });
    return card;
  }

  /* ---------- About page ---------- */
  const aboutText = document.getElementById("about-text");
  if (aboutText) aboutText.innerHTML = (S.about || []).map((p) => `<p>${esc(p)}</p>`).join("");
  document.querySelectorAll(".about-img").forEach((img) => { if (S.aboutImage) img.src = S.aboutImage; });
  const infoGrid = document.getElementById("info-grid");
  if (infoGrid) infoGrid.innerHTML = (S.info || []).map((x) => `<div class="info"><b>${esc(x.label)}</b>${x.badge ? `<span class="badge">${esc(x.value)}</span>` : `<span>${esc(x.value)}</span>`}</div>`).join("");
  const bars = document.getElementById("skill-bars");
  if (bars) bars.innerHTML = (S.skillBars || []).map((x) => {
    const lv = Math.max(0, Math.min(100, Number(x.level) || 0));
    return `<div class="bar"><div class="bar-top"><span>${esc(x.name)}</span><span>${lv}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${lv}%"></div></div></div>`;
  }).join("");
  const stats = document.getElementById("stats");
  if (stats) stats.innerHTML = (S.stats || []).map((s) => `<div class="stat"><strong>${esc(s.number)}</strong><span>${esc(s.label)}</span></div>`).join("");
  const skills = document.getElementById("skills");
  if (skills) skills.innerHTML = (S.skills || []).map((s) => `<span>${esc(s)}</span>`).join("");

  /* ---------- Resume (Portfolio + About pages) ---------- */
  const R = window.RESUME;
  if (R) {
    const exp = document.getElementById("experience");
    if (exp) exp.innerHTML = (R.experience || []).map((x) => `
      <article class="tl-item">
        <div class="tl-period">${esc(x.period)}</div>
        <h3>${esc(x.role)}</h3>
        <div class="tl-company">${esc(x.company)}</div>
        <ul>${(x.points || []).map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
      </article>`).join("");
    document.querySelectorAll("#education").forEach((el) => (el.innerHTML = (R.education || []).map((e) => `
      <article class="edu">
        <h3>${esc(e.degree)}</h3>
        <div class="tl-company">${esc(e.school)}</div>
        <div class="tl-period">${esc(e.period)}</div>
      </article>`).join("")));
    const cards = document.getElementById("exp-cards");
    if (cards) cards.innerHTML = (R.experience || []).map((x) => `
      <article class="card" style="padding:22px 24px">
        <div class="cat">${esc(x.period)}</div>
        <h3>${esc(x.role)}</h3>
        <p class="tl-company" style="margin:0">${esc(x.company)}</p>
      </article>`).join("");
    const tl = (list, f) => list.map((x) => `<div class="tl-row"><span class="tl-date">${esc(f.date(x))}</span><h4>${esc(f.title(x))}</h4><div class="tl-company">${esc(f.sub(x))}</div>${f.text(x) ? `<p>${esc(f.text(x))}</p>` : ""}</div>`).join("");
    const eduTl = document.getElementById("edu-tl");
    if (eduTl) eduTl.innerHTML = tl(R.education || [], { date: (x) => x.period, title: (x) => x.degree, sub: (x) => x.school, text: (x) => x.note || "" });
    const expTl = document.getElementById("exp-tl");
    if (expTl) expTl.innerHTML = tl(R.experience || [], { date: (x) => x.period, title: (x) => x.role, sub: (x) => x.company, text: (x) => (x.points || [])[0] || "" });
    const pro = document.getElementById("pro-skills");
    if (pro) pro.innerHTML = (R.skills || []).map((x) => `<span>${esc(x)}</span>`).join("");
    document.querySelectorAll(".resume-btn").forEach((b) => { if (R.pdf) b.href = R.pdf; else b.remove(); });
  } else {
    document.querySelectorAll(".resume-btn").forEach((b) => b.remove());
  }

  /* ---------- Creator Side page ---------- */
  const C = window.CREATOR;
  if (C && document.getElementById("channels")) {
    const intro = document.getElementById("creator-intro");
    if (intro) intro.textContent = C.intro;

    const ch = document.getElementById("channels");
    if (ch) ch.innerHTML = (C.channels || []).map((c) => `
      <article class="card channel">
        <div class="icon">${ICONS[c.icon] || ""}</div>
        <h3>${esc(c.name)}</h3>
        <div class="handle">${esc(c.handle)}</div>
        <p style="margin-top:8px">${esc(c.text)}</p>
        <a class="btn btn-primary" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.button || "Visit")}</a>
      </article>`).join("");

    const roles = document.getElementById("roles");
    if (roles) {
      roles.innerHTML = (C.roles || []).map((r) => `
        <button type="button" class="card passion role" data-tab="${esc(r.tab || "")}">
          <div class="emoji">${esc(r.emoji)}</div>
          <h3 style="margin-top:10px">${esc(r.title)}</h3>
          <p>${esc(r.text)}</p>
          ${r.tab ? '<span class="more" style="font-size:.8rem">See work →</span>' : ""}
        </button>`).join("");
      roles.addEventListener("click", (e) => {
        const btn = e.target.closest(".role");
        if (!btn || !btn.dataset.tab) return;
        const tabBtn = [...document.querySelectorAll("#latest-tabs button")].find((b) => b.textContent === btn.dataset.tab);
        if (tabBtn) tabBtn.click();
        document.getElementById("latest-section")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    const latest = document.getElementById("latest");
    if (latest) {
      const items = C.latest || [];
      const tabs = document.getElementById("latest-tabs");
      const cats = [...new Set([...(C.tabs || []), ...items.map((i) => i.category)].filter(Boolean))];
      const draw = (cat) => {
        latest.innerHTML = items
          .filter((i) => i.category === cat)
          .map((i) => {
            const isReel = /\/(reel|tv)\//.test(i.url);
            return `<a class="slide" href="${esc(i.url)}" target="_blank" rel="noopener" aria-label="${esc(i.title || i.category)} on Instagram">
              <span class="slide-tag">${esc(i.category)}</span>
              <span class="slide-img"><img src="${esc(i.thumb)}" alt="${esc(i.title || "")}" loading="lazy">${isReel ? '<span class="slide-play">▶</span>' : ""}</span>
              <span class="slide-body"><b>${esc(i.title || "")}</b><small>${isReel ? "Watch reel" : "View post"} on Instagram →</small></span>
            </a>`;
          }).join("");
        latest.scrollLeft = 0;
      };
      if (tabs) {
        tabs.innerHTML = cats.map((c, n) => `<button type="button" class="${n === 0 ? "active" : ""}">${esc(c)}</button>`).join("");
        tabs.addEventListener("click", (e) => {
          if (e.target.tagName !== "BUTTON") return;
          tabs.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
          e.target.classList.add("active");
          draw(e.target.textContent);
        });
      }
      const step = () => (latest.querySelector(".slide")?.offsetWidth || 300) + 20;
      document.querySelector(".slider-nav .prev")?.addEventListener("click", () => latest.scrollBy({ left: -step(), behavior: "smooth" }));
      document.querySelector(".slider-nav .next")?.addEventListener("click", () => latest.scrollBy({ left: step(), behavior: "smooth" }));
      latest.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") latest.scrollBy({ left: step(), behavior: "smooth" });
        if (e.key === "ArrowLeft") latest.scrollBy({ left: -step(), behavior: "smooth" });
      });
      draw(cats[0]);
    }

    const pas = document.getElementById("passions");
    if (pas) pas.innerHTML = (C.passions || []).map((p) => `
      <article class="card passion">
        <div class="emoji">${esc(p.emoji)}</div>
        <h3 style="margin-top:10px">${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
      </article>`).join("");
  }

  /* ---------- Contact info list ---------- */
  const info = document.getElementById("contact-info");
  if (info) {
    const rows = [];
    if (S.phone) rows.push(`<li><b>Phone</b><a href="tel:${esc(S.phone.replace(/\s/g, ""))}">${esc(S.phone)}</a></li>`);
    if (S.whatsapp) rows.push(`<li><b>WhatsApp</b><a href="https://wa.me/${esc(S.whatsapp)}" target="_blank" rel="noopener">Chat with me</a></li>`);
    if (S.email) rows.push(`<li><b>Email</b><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>`);
    if (S.location) rows.push(`<li><b>Location</b>${esc(S.location)}</li>`);
    info.innerHTML = rows.join("");
  }
  const waIcon = document.querySelector(".wa-icon");
  if (waIcon) waIcon.innerHTML = ICONS.whatsapp;

  /* ---------- Contact form: sends the message to WhatsApp ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const name = String(d.get("name") || "").trim();
      const message = String(d.get("message") || "").trim();
      const err = document.getElementById("form-error");
      if (!name || !message) { err.textContent = "Please write your name and a message."; return; }
      err.textContent = "";
      const reply = String(d.get("reply") || "").trim();
      const text = `Hi ${S.name}! (from your website)\n\nName: ${name}\n` +
        (reply ? `Contact: ${reply}\n` : "") +
        `Topic: ${d.get("subject")}\n\n${message}`;
      if (S.whatsapp) {
        window.open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      } else if (S.email) {
        location.href = `mailto:${S.email}?subject=${encodeURIComponent("Website: " + d.get("subject"))}&body=${encodeURIComponent(text)}`;
      }
      form.reset();
    });
  }
})();
