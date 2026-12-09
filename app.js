(function () {
  "use strict";

  const STORAGE_KEY = "gyapft:v1";
  const CATS = window.BENEFIT_CATEGORIES;
  const TYPES = window.ITEM_CATEGORIES;

  // ───────────── State ─────────────
  // owned:  { [itemId]: { cost: number|null, period: "month"|"year" } }
  // done:   { [perkKey]: true }   perks the user has used / set up
  // custom: [ item ]              user-created items, same shape as CATALOG
  let state = load();

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (s && typeof s === "object") {
        return { owned: s.owned || {}, done: s.done || {}, custom: Array.isArray(s.custom) ? s.custom : [] };
      }
    } catch (e) { /* fall through to empty state */ }
    return { owned: {}, done: {}, custom: [] };
  }
  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

  const allItems = () => window.CATALOG.concat(state.custom.map((c) => Object.assign({ benefits: [] }, c)));
  const ownedItems = () => allItems().filter((i) => state.owned[i.id]);
  const perkKey = (item, perk) => item.id + "::" + perk.title;

  // ───────────── Helpers ─────────────
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "$" + Math.round(n).toLocaleString();
  const verifyUrl = (item) => "https://www.google.com/search?q=" + encodeURIComponent(item.name + " benefits");

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  // Two-tap confirm: works everywhere, including sandboxed frames where
  // window.confirm() is blocked. First tap arms the button; second tap acts.
  function armed(btn, label) {
    if (btn.dataset.armed) return true;
    const original = btn.textContent;
    btn.dataset.armed = "1";
    btn.textContent = label;
    setTimeout(() => { delete btn.dataset.armed; btn.textContent = original; }, 3000);
    return false;
  }

  // ───────────── Tabs ─────────────
  const tabs = ["stuff", "perks", "add"];
  function showTab(name) {
    tabs.forEach((t) => {
      $("#tab-" + t).setAttribute("aria-selected", String(t === name));
      $("#panel-" + t).hidden = t !== name;
    });
    if (name === "perks") renderPerks();
  }
  tabs.forEach((t) => $("#tab-" + t).addEventListener("click", () => showTab(t)));

  // ───────────── Stats ─────────────
  function renderStats() {
    const owned = ownedItems();
    let pay = 0, credits = 0, perks = 0, todo = 0;
    owned.forEach((item) => {
      const o = state.owned[item.id];
      if (o.cost) pay += o.period === "month" ? o.cost * 12 : o.cost;
      item.benefits.forEach((b) => {
        perks++;
        if (b.value) credits += b.value;
        if (b.enroll && !state.done[perkKey(item, b)]) todo++;
      });
    });
    $("#stat-pay").textContent = money(pay);
    $("#stat-credits").textContent = money(credits);
    $("#stat-perks").textContent = perks;
    $("#stat-todo").textContent = todo;
  }

  // ───────────── 1. My stuff ─────────────
  function renderStuff() {
    const q = $("#stuff-search").value.trim().toLowerCase();
    const items = allItems().filter((i) => !q || i.name.toLowerCase().includes(q));
    let html = "";
    Object.keys(TYPES).forEach((type) => {
      const group = items.filter((i) => i.type === type);
      if (!group.length) return;
      const ownedCount = group.filter((i) => state.owned[i.id]).length;
      html += `<h2 class="group-title">${esc(TYPES[type])} <span class="count">${ownedCount} of ${group.length} selected</span></h2><div class="grid">`;
      group.forEach((item) => { html += itemCard(item); });
      html += "</div>";
    });
    $("#stuff-list").innerHTML = html || `<div class="empty"><strong>Nothing matches "${esc(q)}".</strong>Add it yourself in tab 3.</div>`;
  }

  function itemCard(item) {
    const o = state.owned[item.id];
    const isCustom = state.custom.some((c) => c.id === item.id);
    const meta = `${item.benefits.length} perk${item.benefits.length === 1 ? "" : "s"}${isCustom ? " · added by you" : ""}`;
    let html = `<div class="card item${o ? " owned" : ""}" data-id="${esc(item.id)}">
      <div class="item-top">
        <div><p class="item-name">${esc(item.name)}</p><p class="item-meta">${meta}</p></div>
        <button class="toggle" data-action="toggle" aria-pressed="${!!o}">${o ? "✓ I have this" : "+ I have this"}</button>
      </div>`;
    if (o) {
      html += `<div class="cost-row">
        <label for="cost-${esc(item.id)}">I pay $</label>
        <input id="cost-${esc(item.id)}" type="number" min="0" step="0.01" inputmode="decimal" data-action="cost" value="${o.cost == null ? "" : o.cost}" placeholder="0">
        <select data-action="period" aria-label="How often">
          <option value="year"${o.period === "year" ? " selected" : ""}>per year</option>
          <option value="month"${o.period === "month" ? " selected" : ""}>per month</option>
        </select>
      </div>`;
    }
    if (isCustom) html += `<button class="link-btn" data-action="delete">Delete this item</button>`;
    return html + "</div>";
  }

  $("#stuff-search").addEventListener("input", renderStuff);

  $("#stuff-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.closest(".item").dataset.id;
    if (btn.dataset.action === "toggle") {
      if (state.owned[id]) delete state.owned[id];
      else state.owned[id] = { cost: null, period: "year" };
      save(); renderStuff(); renderStats();
    } else if (btn.dataset.action === "delete") {
      const item = state.custom.find((c) => c.id === id);
      if (item && armed(btn, "Tap again to delete")) {
        state.custom = state.custom.filter((c) => c.id !== id);
        delete state.owned[id];
        save(); renderStuff(); renderStats();
      }
    }
  });

  $("#stuff-list").addEventListener("change", (e) => {
    const el = e.target;
    const card = el.closest(".item");
    if (!card || !state.owned[card.dataset.id]) return;
    const o = state.owned[card.dataset.id];
    if (el.dataset.action === "cost") {
      const n = parseFloat(el.value);
      o.cost = isNaN(n) || n < 0 ? null : n;
    } else if (el.dataset.action === "period") {
      o.period = el.value === "month" ? "month" : "year";
    } else return;
    save(); renderStats();
  });

  // ───────────── 2. My perks ─────────────
  function renderPerks() {
    const owned = ownedItems();
    if (!owned.length) {
      $("#perk-list").innerHTML = `<div class="empty"><strong>No perks yet.</strong>Go to <button class="link-btn" data-goto="stuff">1. My stuff</button> and pick what you pay for.</div>`;
      return;
    }
    const q = $("#perk-search").value.trim().toLowerCase();
    const onlyHidden = $("#f-hidden").checked;
    const onlyEnroll = $("#f-enroll").checked;
    const hideDone = $("#f-hide-done").checked;

    // Flatten, then filter.
    const rows = [];
    owned.forEach((item) => item.benefits.forEach((b) => {
      const key = perkKey(item, b);
      const done = !!state.done[key];
      if (onlyHidden && !b.hidden) return;
      if (onlyEnroll && !b.enroll) return;
      if (hideDone && done) return;
      if (q && !(b.title + " " + b.detail + " " + (b.how || "") + " " + item.name).toLowerCase().includes(q)) return;
      rows.push({ item, b, key, done });
    }));

    if (!rows.length) {
      $("#perk-list").innerHTML = `<div class="empty"><strong>No perks match these filters.</strong>Try turning a filter off.</div>`;
      return;
    }

    // Group by benefit category, in the fixed order of CATS.
    // Within a group: not-done first, then needs-activation, then hidden gems, then by value.
    const score = (r) => (r.done ? 0 : 1000) + (r.b.enroll ? 100 : 0) + (r.b.hidden ? 10 : 0) + (r.b.value ? r.b.value / 1000 : 0);
    let html = "";
    Object.keys(CATS).forEach((cat) => {
      const group = rows.filter((r) => (CATS[r.b.cat] ? r.b.cat : "money") === cat).sort((a, b) => score(b) - score(a));
      if (!group.length) return;
      html += `<h2 class="group-title">${CATS[cat].emoji} ${esc(CATS[cat].label)} <span class="count">${group.length}</span></h2><div class="perks">`;
      group.forEach((r) => { html += perkCard(r); });
      html += "</div>";
    });
    $("#perk-list").innerHTML = html;
  }

  function perkCard({ item, b, key, done }) {
    const badges = [];
    if (b.hidden) badges.push(`<span class="badge gem">💎 Hidden gem</span>`);
    if (b.enroll) badges.push(`<span class="badge enroll">⚡ Needs activating</span>`);
    if (b.value) badges.push(`<span class="badge value">up to ${money(b.value)}/yr</span>`);
    return `<article class="card perk${done ? " done" : ""}">
      ${badges.length ? `<div class="badges">${badges.join("")}</div>` : ""}
      <h3>${esc(b.title)}</h3>
      <p>${esc(b.detail)}</p>
      ${b.how ? `<p class="how"><strong>How to use:</strong> ${esc(b.how)}</p>` : ""}
      <p class="source">From: ${esc(item.name)}</p>
      <div class="perk-foot">
        <label class="check"><input type="checkbox" data-key="${esc(key)}"${done ? " checked" : ""}> ${b.enroll ? "Activated / using it" : "Using it"}</label>
        <a href="${verifyUrl(item)}" target="_blank" rel="noopener noreferrer">Verify ↗</a>
      </div>
    </article>`;
  }

  ["#perk-search", "#f-hidden", "#f-enroll", "#f-hide-done"].forEach((sel) =>
    $(sel).addEventListener("input", renderPerks));

  $("#perk-list").addEventListener("change", (e) => {
    const key = e.target.dataset.key;
    if (!key) return;
    if (e.target.checked) state.done[key] = true; else delete state.done[key];
    save(); renderStats();
    e.target.closest(".perk").classList.toggle("done", e.target.checked);
  });
  $("#perk-list").addEventListener("click", (e) => {
    const g = e.target.closest("[data-goto]");
    if (g) showTab(g.dataset.goto);
  });

  // ───────────── 3. Add your own ─────────────
  $("#custom-type").innerHTML = Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("");
  const catOptions = Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v.emoji} ${esc(v.label)}</option>`).join("");

  function addPerkRow() {
    const row = document.createElement("div");
    row.className = "perk-row";
    row.innerHTML = `
      <label class="wide">Perk name <input name="p-title" maxlength="80" placeholder="e.g. Free checked bag"></label>
      <label class="wide">Details & how to use <input name="p-detail" maxlength="300" placeholder="e.g. First bag free on Delta flights for me + 8 companions"></label>
      <label>Category <select name="p-cat">${catOptions}</select></label>
      <label>$ value per year (optional) <input name="p-value" type="number" min="0" step="1" placeholder="0"></label>
      <label class="check"><input type="checkbox" name="p-enroll"> Needs activating</label>`;
    $("#custom-perks").appendChild(row);
  }
  addPerkRow();
  $("#add-perk-row").addEventListener("click", addPerkRow);

  $("#custom-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    if (!name) return;
    const benefits = [...f.querySelectorAll(".perk-row")].map((r) => {
      const v = parseFloat(r.querySelector("[name=p-value]").value);
      return {
        title: r.querySelector("[name=p-title]").value.trim(),
        detail: r.querySelector("[name=p-detail]").value.trim(),
        cat: r.querySelector("[name=p-cat]").value,
        kind: v > 0 ? "credit" : "perk",
        value: v > 0 ? v : undefined,
        enroll: r.querySelector("[name=p-enroll]").checked || undefined,
      };
    }).filter((b) => b.title);
    const item = { id: "custom-" + Date.now(), name, type: f.type.value, benefits };
    state.custom.push(item);
    state.owned[item.id] = { cost: null, period: "year" };
    save();
    f.reset();
    $("#custom-perks").innerHTML = "";
    addPerkRow();
    renderStuff(); renderStats();
    toast(`Added "${name}"`);
    showTab("stuff");
  });

  // ───────────── Export / import / reset ─────────────
  $("#export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "girl-you-already-pay-for-that.json";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Copy works where downloads are blocked (e.g. inside a Claude artifact).
  $("#copy-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(state, null, 2));
      toast("Copied! Paste it somewhere safe.");
    } catch (err) {
      toast("Couldn't copy. Try Export instead.");
    }
  });

  $("#import-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const s = JSON.parse(await file.text());
      if (!s || typeof s.owned !== "object") throw new Error("bad file");
      state = { owned: s.owned || {}, done: s.done || {}, custom: Array.isArray(s.custom) ? s.custom : [] };
      save(); renderAll();
      toast("Imported!");
    } catch (err) {
      toast("That file didn't look right.");
    }
    e.target.value = "";
  });

  $("#reset-btn").addEventListener("click", (e) => {
    if (!armed(e.currentTarget, "Tap again to clear everything")) return;
    state = { owned: {}, done: {}, custom: [] };
    save(); renderAll();
  });

  function renderAll() { renderStuff(); renderPerks(); renderStats(); }
  renderAll();
})();
