const GYM_STORAGE_KEY = "rra_gym_demo_v2";

function makeGymDemoVisual(title, subtitle, accentA, accentB, motif) {
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 760;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 1400, 760);
  bg.addColorStop(0, accentA);
  bg.addColorStop(1, accentB);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1400, 760);

  // Subtle architectural lighting & equipment silhouettes
  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.beginPath();
  ctx.arc(1080, 240, 260, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
  ctx.lineWidth = 4;
  if (motif === "rack") {
    ctx.strokeRect(860, 180, 340, 390);
    ctx.beginPath();
    ctx.moveTo(810, 260);
    ctx.lineTo(1250, 260);
    ctx.stroke();
  } else if (motif === "track") {
    for (let i = 0; i < 5; i++) {
      ctx.strokeRect(820 + i * 38, 220 + i * 24, 380 - i * 40, 280);
    }
  } else {
    ctx.beginPath();
    ctx.arc(1030, 370, 150, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
  ctx.font = "700 44px system-ui, sans-serif";
  ctx.fillText(title, 76, 595);

  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.font = "500 22px system-ui, sans-serif";
  ctx.fillText(subtitle, 76, 642);

  ctx.fillStyle = "#F4C095";
  ctx.font = "600 16px system-ui, sans-serif";
  ctx.fillText("TEMPORARY DEMO VISUAL • REPLACE WITH REAL GYM PHOTOS IN ADMIN", 76, 690);

  return canvas.toDataURL("image/jpeg", 0.88);
}

const DEFAULT_GYM_DATA = {
  gym: {
    name: "Gym Demo Studio",
    timings: "Mon–Sat: 6:00 AM – 10:00 PM • Sun: 7:00 AM – 12:00 PM",
    address: "General Locality (Editable in Admin)",
    whatsapp: "919999999999",
    phone: "+91 99999 99999",
    email: "hello@example-gym.in",
    legal: "Registration / GST / FSSAI disclosures editable in Admin Panel"
  },
 heroSlides: [
  { caption: "Cardio & Floor", src: "./assets/hero/gym1.jpg" },
  { caption: "Functional Racks", src: "./assets/hero/gym2.jpg" },
  { caption: "Conditioning Zone", src: "./assets/hero/gym3.jpg" },
  { caption: "Cable & Strength", src: "./assets/hero/gym4.jpg" },
  { caption: "Spin Studio", src: "./assets/hero/gym5.jpg" }
],
  plans: [
    { id: "m1", name: "Monthly", category: "Monthly", price: "Price on Request", perks: "Full gym floor access & batch guidance" },
    { id: "q1", name: "Quarterly", category: "Quarterly", price: "Price on Request", perks: "3-month membership + 1 fitness assessment" },
    { id: "h1", name: "Half-Yearly", category: "Half-Yearly", price: "Price on Request", perks: "6-month access + periodic progress check" },
    { id: "y1", name: "Yearly", category: "Yearly", price: "Price on Request", perks: "12-month access + priority slot booking" },
    { id: "pt1", name: "Personal Training", category: "PT", price: "Price on Request", perks: "Dedicated coach & tailored routine" }
  ],
  batches: [
    { title: "Morning Batch", detail: "6:00 AM – 11:00 AM • Strength & Cardio" },
    { title: "Evening Batch", detail: "5:00 PM – 10:00 PM • Peak Floor Coaching" },
    { title: "Functional Zone", detail: "Kettlebells, mobility & core conditioning" }
  ],
  trainers: [
    {
      name: "Coach A (Demo)",
      role: "Strength & Conditioning",
      image: makeGymDemoVisual("Coach A", "Strength Specialist", "#1E242B", "#C85A32", "rack")
    },
    {
      name: "Coach B (Demo)",
      role: "Fat Loss & Mobility",
      image: makeGymDemoVisual("Coach B", "Mobility & HIIT", "#1E2A28", "#2F7A63", "ring")
    }
  ],
  leads: [],
  renewals: [
    { id: "MEM-01", name: "Demo Member", mobile: "9999999999", plan: "Quarterly", dueDate: "2026-12-28", status: "Due Soon" }
  ]
};

function loadGymData() {
  try {
    const raw = localStorage.getItem(GYM_STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_GYM_DATA);
    const saved = JSON.parse(raw);
    const slides = Array.isArray(saved.heroSlides) && saved.heroSlides.some((s) => s && s.src)
      ? saved.heroSlides
      : DEFAULT_GYM_DATA.heroSlides;
    return {
      ...structuredClone(DEFAULT_GYM_DATA),
      ...saved,
      gym: { ...DEFAULT_GYM_DATA.gym, ...(saved.gym || {}) },
      heroSlides: slides,
      trainers: Array.isArray(saved.trainers) && saved.trainers.length ? saved.trainers : DEFAULT_GYM_DATA.trainers
    };
  } catch {
    return structuredClone(DEFAULT_GYM_DATA);
  }
}

function saveGymData(data) {
  localStorage.setItem(GYM_STORAGE_KEY, JSON.stringify(data));
}

function waUrl(phone, text) {
  return `https://wa.me/${String(phone || "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

function renderHero(data) {
  const slides = (data.heroSlides && data.heroSlides.length) ? data.heroSlides : DEFAULT_GYM_DATA.heroSlides;
  const wrap = document.getElementById("heroSlides");
  const dots = document.getElementById("heroDots");

  wrap.innerHTML = slides.map((s, i) => {
    const src = (s && s.src) ? s.src : DEFAULT_GYM_DATA.heroSlides[i % 5].src;
    return `<div class="hero-slide ${i === 0 ? "active" : ""}" style="background-image:url('${src}')"></div>`;
  }).join("");
  dots.innerHTML = slides.map((_, i) =>
    `<button type="button" class="hero-dot ${i === 0 ? "active" : ""}" aria-label="Slide ${i + 1}"></button>`
  ).join("");

  document.getElementById("headerGymName").textContent = data.gym.name;
  document.getElementById("brandMark").textContent = data.gym.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  document.getElementById("heroTimings").textContent = data.gym.timings;

  const link = waUrl(data.gym.whatsapp, `Hi ${data.gym.name}, I would like to know about trial & membership plans.`);
  ["heroWhatsapp", "floatingWhatsapp", "mobileWhatsapp"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = link;
  });

  const slideEls = wrap.querySelectorAll(".hero-slide");
  const dotEls = dots.querySelectorAll(".hero-dot");
  let idx = 0;
  const show = (next) => {
    slideEls[idx]?.classList.remove("active");
    dotEls[idx]?.classList.remove("active");
    idx = (next + slideEls.length) % slideEls.length;
    slideEls[idx]?.classList.add("active");
    dotEls[idx]?.classList.add("active");
  };
  dotEls.forEach((d, i) => (d.onclick = () => show(i)));
  document.getElementById("prevSlide").onclick = () => show(idx - 1);
  document.getElementById("nextSlide").onclick = () => show(idx + 1);
  clearInterval(window.__gymHeroTimer);
  window.__gymHeroTimer = setInterval(() => show(idx + 1), 3500);

  let touchStartX = 0;
  wrap.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  wrap.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) show(dx < 0 ? idx + 1 : idx - 1);
  }, { passive: true });
}

function renderPlans(data) {
  const cats = ["All", "Monthly", "Quarterly", "Half-Yearly", "Yearly", "PT"];
  let active = "All";
  const filtersEl = document.getElementById("planFilters");
  const gridEl = document.getElementById("plansGrid");

  const draw = () => {
    const items = active === "All" ? data.plans : data.plans.filter((p) => p.category === active);
    gridEl.innerHTML = items.map((p) => `
      <article class="card">
        <div class="card-body">
          <span class="eyebrow">${p.category}</span>
          <h3>${p.name}</h3>
          <div class="price-tag">${p.price}</div>
          <p style="color:#5F6670;font-size:14px;">${p.perks}</p>
          <a class="btn btn-accent btn-sm" style="margin-top:12px;" target="_blank" rel="noopener"
             href="${waUrl(data.gym.whatsapp, `Enquiry for ${p.name} plan at ${data.gym.name}`)}">Ask on WhatsApp</a>
        </div>
      </article>
    `).join("");
  };

  filtersEl.innerHTML = cats.map((c) => `<button class="filter-btn ${c === active ? "active" : ""}" data-c="${c}">${c}</button>`).join("");
  filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
    b.onclick = () => {
      active = b.dataset.c;
      filtersEl.querySelectorAll(".filter-btn").forEach((x) => x.classList.toggle("active", x === b));
      draw();
    };
  });
  draw();
}

function renderSections(data) {
  document.getElementById("batchesGrid").innerHTML = data.batches.map((b) =>
    `<div class="card"><div class="card-body"><h3>${b.title}</h3><p style="color:#5F6670;margin-top:4px;">${b.detail}</p></div></div>`
  ).join("");

  document.getElementById("trainersGrid").innerHTML = data.trainers.map((t, i) => {
    const fallbackImg = DEFAULT_GYM_DATA.trainers[i % DEFAULT_GYM_DATA.trainers.length].image;
    const src = t.image || fallbackImg;
    return `
      <div class="card">
        <img src="${src}" alt="${t.name}" onerror="this.style.display='none'" />
        <div class="card-body"><h3>${t.name}</h3><p style="color:#5F6670;">${t.role}</p></div>
      </div>`;
  }).join("");

  document.getElementById("footerGrid").innerHTML = `
    <div><h3>${data.gym.name}</h3><p>${data.gym.address}</p><p style="font-size:12px;margin-top:6px;">${data.gym.legal}</p></div>
    <div><strong>Quick Links</strong><a href="#plans">Memberships</a><a href="#renewal-check">Renewal Check</a><a href="#trial">Free Trial</a></div>
    <div><strong>Contact</strong><span>${data.gym.phone}</span><span>${data.gym.email}</span><a target="_blank" rel="noopener" href="${waUrl(data.gym.whatsapp, `Hi ${data.gym.name}`)}">WhatsApp</a></div>
  `;
}

function bindRenewalChecker(data) {
  const form = document.getElementById("renewalCheckForm");
  const out = document.getElementById("renewalResult");
  form.onsubmit = (e) => {
    e.preventDefault();
    const mob = document.getElementById("renewalMobileInput").value.trim();
    const match = (data.renewals || []).find((r) => r.mobile === mob);
    out.classList.remove("hidden");
    if (!match) {
      out.innerHTML = `No local demo membership found for <strong>${mob}</strong>. Request a callback in the trial form below.`;
      return;
    }
    const msg = `Hi ${data.gym.name}, checking renewal for ${match.name} (${match.id}, due ${match.dueDate}).`;
    out.innerHTML = `
      <strong>${match.name}</strong> (${match.plan}) — Status: <strong>${match.status}</strong> • Due: <strong>${match.dueDate}</strong>
      <div style="margin-top:8px;"><a class="btn btn-accent btn-sm" target="_blank" rel="noopener" href="${waUrl(data.gym.whatsapp, msg)}">Request Renewal on WhatsApp</a></div>
    `;
  };
}

function bindTrialForm(data) {
  const form = document.getElementById("trialForm");
  const box = document.getElementById("trialConfirmation");
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const id = "GYM-" + Date.now().toString(36).toUpperCase();
    const lead = {
      id, type: "Trial", name: fd.get("name").trim(), mobile: fd.get("mobile").trim(),
      whatsapp: fd.get("whatsapp").trim(), goal: fd.get("goal"), batch: fd.get("batch"),
      notes: fd.get("notes").trim(), status: "New", createdAt: new Date().toISOString()
    };
    data.leads.unshift(lead);
    saveGymData(data);

    const waText = [
      "NEW FREE TRIAL / ENQUIRY", `ID: ${lead.id}`, `Name: ${lead.name}`,
      `Mobile: ${lead.mobile}`, `WhatsApp: ${lead.whatsapp}`, `Goal: ${lead.goal}`,
      `Batch: ${lead.batch}`, `Notes: ${lead.notes || "None"}`
    ].join("\n");

    box.classList.remove("hidden");
    box.innerHTML = `Saved locally as <strong>${id}</strong>. Tap to send explicitly via WhatsApp: <a class="btn btn-accent btn-sm" style="margin-left:8px;" target="_blank" rel="noopener" href="${waUrl(data.gym.whatsapp, waText)}">Send WhatsApp</a>`;
    form.reset();
  };
}

function bindWidgets(data) {
  const modal = document.getElementById("widgetModal");
  const title = document.getElementById("widgetTitle");
  const body = document.getElementById("widgetBody");
  document.getElementById("widgetClose").onclick = () => modal.classList.add("hidden");

  document.querySelectorAll("[data-widget]").forEach((btn) => {
    btn.onclick = () => {
      const mode = btn.dataset.widget;
      title.textContent = mode === "price" ? "Membership Plans Enquiry" : mode === "callback" ? "Request Callback" : "Book Trial";
      body.innerHTML = `
        <form id="quickGymForm">
          <input name="name" required placeholder="Your Name" />
          <input name="mobile" required placeholder="Mobile Number" />
          <select name="goal"><option>Fat Loss</option><option>Muscle Gain</option><option>Personal Training</option></select>
          <button class="btn btn-accent" style="width:100%;" type="submit">Save & Open WhatsApp</button>
        </form>`;
      body.querySelector("#quickGymForm").onsubmit = (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        const id = "GYM-" + Date.now().toString(36).toUpperCase();
        data.leads.unshift({ id, type: mode.toUpperCase(), name: fd.get("name"), mobile: fd.get("mobile"), goal: fd.get("goal"), status: "New", createdAt: new Date().toISOString() });
        saveGymData(data);
        window.open(waUrl(data.gym.whatsapp, `${mode.toUpperCase()} (${id}): ${fd.get("name")} (${fd.get("mobile")}) - ${fd.get("goal")}`), "_blank", "noopener");
        modal.classList.add("hidden");
      };
      modal.classList.remove("hidden");
    };
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const data = loadGymData();
  renderHero(data);
  renderPlans(data);
  renderSections(data);
  bindRenewalChecker(data);
  bindTrialForm(data);
  bindWidgets(data);
});