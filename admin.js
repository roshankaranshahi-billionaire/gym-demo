const GYM_KEY = "rra_gym_demo_v2";
const RENEWAL_STATUSES = ["Active", "Due Soon", "Overdue", "Renewed"];
const LEAD_STATUSES = ["New", "Contacted", "Trial Booked", "Converted", "Closed"];

function readGym() { return JSON.parse(localStorage.getItem(GYM_KEY) || "null") || {}; }
function writeGym(d) { localStorage.setItem(GYM_KEY, JSON.stringify(d)); }

function bindSettings(data) {
  const g = data.gym || {};
  const form = document.getElementById("gymSettingsForm");
  const fields = [
    ["name", "Gym Name", g.name], ["timings", "Batch Timings", g.timings],
    ["address", "General Address", g.address], ["whatsapp", "WhatsApp (digits)", g.whatsapp],
    ["phone", "Phone", g.phone], ["email", "Email", g.email], ["legal", "GST / Legal Note", g.legal]
  ];
  form.innerHTML = fields.map(([k, l, v]) => `<label>${l}<input name="${k}" value="${v || ""}" /></label>`).join("") +
    `<div style="grid-column:1/-1;"><button type="submit">Save Gym Settings</button></div>`;
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    data.gym = Object.fromEntries(fd.entries());
    writeGym(data);
    alert("Gym settings saved locally.");
  };
}

function bindHeroUpload(data) {
  const sel = document.getElementById("heroSlotSelect");
  const slides = data.heroSlides || [];
  sel.innerHTML = slides.map((s, i) => `<option value="${i}">Slide ${i + 1}: ${s.caption || "Demo"}</option>`).join("");
  const input = document.getElementById("heroFileInput");
  const dz = document.getElementById("heroDropzone");
  const handle = (file) => {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => {
      slides[+sel.value].src = r.result;
      writeGym(data);
      alert("Hero slide updated in local demo.");
    };
    r.readAsDataURL(file);
  };
  dz.onclick = () => input.click();
  input.onchange = () => handle(input.files[0]);
  dz.ondragover = (e) => e.preventDefault();
  dz.ondrop = (e) => { e.preventDefault(); handle(e.dataTransfer.files[0]); };
}

function bindPlans(data) {
  const wrap = document.getElementById("plansEditor");
  const plans = data.plans || [];
  wrap.innerHTML = plans.map((p, i) => `
    <fieldset style="border:1px solid #DDD6C9;padding:12px;border-radius:8px;display:grid;gap:6px;">
      <legend>${p.name}</legend>
      <input data-i="${i}" data-k="price" value="${p.price}" placeholder="Price or Price on Request" />
      <input data-i="${i}" data-k="perks" value="${p.perks}" placeholder="Inclusions" />
    </fieldset>
  `).join("");
  document.getElementById("savePlansBtn").onclick = () => {
    wrap.querySelectorAll("input[data-i]").forEach((inp) => { plans[+inp.dataset.i][inp.dataset.k] = inp.value; });
    writeGym(data);
    alert("Plans saved.");
  };
}

function bindRenewals(data) {
  const renewals = data.renewals || [];
  const body = document.getElementById("renewalsBody");
  const filter = document.getElementById("renewalFilter");
  const phone = (data.gym && data.gym.whatsapp || "").replace(/\D/g, "");

  const draw = () => {
    const f = filter.value;
    const list = f === "All" ? renewals : renewals.filter((r) => r.status === f);
    body.innerHTML = list.map((r) => {
      const msg = encodeURIComponent(`Hi ${r.name}, reminder that your ${r.plan} membership at ${data.gym?.name || "our gym"} is due on ${r.dueDate}.`);
      return `
        <tr>
          <td>${r.id}</td><td>${r.name}</td><td>${r.mobile}</td><td>${r.plan}</td><td>${r.dueDate}</td>
          <td><select data-id="${r.id}">${RENEWAL_STATUSES.map((s) => `<option ${r.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></td>
          <td><a target="_blank" rel="noopener" href="https://wa.me/91${r.mobile}?text=${msg}">WhatsApp</a></td>
        </tr>`;
    }).join("") || `<tr><td colspan="7">No renewal records.</td></tr>`;

    body.querySelectorAll("select").forEach((s) => {
      s.onchange = () => {
        const rec = renewals.find((x) => x.id === s.dataset.id);
        if (rec) { rec.status = s.value; writeGym(data); }
      };
    });
  };
  filter.onchange = draw;
  draw();

  document.getElementById("addRenewalForm").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    renewals.unshift({
      id: "MEM-" + String(renewals.length + 1).padStart(2, "0"),
      name: fd.get("name").trim(),
      mobile: fd.get("mobile").trim(),
      plan: fd.get("plan").trim(),
      dueDate: fd.get("dueDate"),
      status: "Due Soon"
    });
    writeGym(data);
    e.target.reset();
    draw();
  };
  void phone;
}

function bindLeads(data) {
  const leads = data.leads || [];
  const body = document.getElementById("leadsBody");
  body.innerHTML = leads.map((l) => `
    <tr>
      <td>${l.id}</td><td>${l.type}</td><td>${l.name}</td><td>${l.mobile}</td><td>${l.goal || ""} ${l.batch || ""}</td>
      <td><select data-id="${l.id}">${LEAD_STATUSES.map((s) => `<option ${l.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></td>
    </tr>
  `).join("") || `<tr><td colspan="6">No leads yet.</td></tr>`;
  body.querySelectorAll("select").forEach((s) => {
    s.onchange = () => {
      const rec = leads.find((x) => x.id === s.dataset.id);
      if (rec) { rec.status = s.value; writeGym(data); }
    };
  });

  document.getElementById("exportLeadsCsv").onclick = () => {
    const lines = ["ID,Type,Name,Mobile,Goal,Batch,Status"].concat(
      leads.map((l) => [l.id, l.type, l.name, l.mobile, l.goal || "", l.batch || "", l.status].map((v) => `"${String(v || "").replace(/"/g, '""')}"`).join(","))
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }));
    a.download = "gym-leads-demo.csv";
    a.click();
  };
}

function bindBackup(data) {
  document.getElementById("exportJsonBtn").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = "gym-demo-backup.json";
    a.click();
  };
  document.getElementById("importJsonInput").onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    writeGym(JSON.parse(await f.text()));
    location.reload();
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const data = readGym();
  bindSettings(data);
  bindHeroUpload(data);
  bindPlans(data);
  bindRenewals(data);
  bindLeads(data);
  bindBackup(data);
});