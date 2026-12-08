"use strict";
/* Vertex Dental Supply: screens and actions */

const I = {
  shop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h16l-1.5 11h-13z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg>',
  stage:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
  courses:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
  community:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  orders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  dash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
  sell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  buy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg>',
  receipts:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
  stock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21V8l9-5 9 5v13"/><path d="M7 21v-8h10v8M7 17h10"/></svg>',
  expenses:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/></svg>',
  analytics:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  team:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c3 0 5 2 5 5"/></svg>',
  content:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h10l6 6v10H4z"/><path d="M14 4v6h6"/></svg>',
  settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 11h11L21 7H6.2"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11 12 3l9 8v10H3z"/><path d="M9 21v-6h6v6"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>',
  pack:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg>',
  doctor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="7" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/><path d="M9 15v3a2 2 0 1 0 4 0M16 15v2"/></svg>',
  target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>'
};
const TOOTH = '<svg viewBox="0 0 40 46" fill="none" stroke="#fff" stroke-width="2.5"><path d="M10 4c-6 0-8 6-7 12 1 7 3 26 8 26 4 0 4-14 9-14s5 14 9 14c5 0 7-19 8-26 1-6-1-12-7-12-5 0-6 3-10 3S15 4 10 4z"/></svg>';

/* ---------- UI state ---------- */
const U = {mode:"auth", tab:"in", who:"doctor", stage:1, err:"", q:"", cat:"All", per:"month", rf:"all", rn:50, of:"pending", stq:"", ctab:"packs", croom:"student", tq:"", em:0, sstage:0, confirm:null, openCmt:null};
let CART = [];
const D2 = {sell:{lines:[], party:"", phone:"", paid:true}, buy:{lines:[], party:"", phone:"", paid:true}};
const CF = {method:"delivery", address:"", note:""};
const loadCart = () => { try { CART = JSON.parse(localStorage.getItem(KEY + "-cart-" + (ME ? ME.id : ""))) || []; } catch { CART = []; } };
const saveCart = () => { try { localStorage.setItem(KEY + "-cart-" + ME.id, JSON.stringify(CART)); } catch {} };
const cartLines = () => { CART = CART.filter(c => { const r = ref(c.kind, c.ref); return r && r.on !== false; }); return CART.map(c => { const r = ref(c.kind, c.ref); return {kind:c.kind, ref:c.ref, qty:c.qty, price:r.price, name:refName(c.kind, r), r}; }); };
const cartCount = () => CART.reduce((s, c) => s + c.qty, 0);

let toastT;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2700); }
const dlg = () => $("#dlg");
function openDlg(html) { const d = dlg(); d.innerHTML = html; if (!d.open) d.showModal(); }
function closeDlg() { const d = dlg(); if (d.open) d.close(); }
const xBtn = () => `<button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button>`;
const dhead = t => `<header><h2>${t}</h2>${xBtn()}</header>`;
function arm(b) {
  if (b.dataset.armed) return true;
  b.dataset.armed = "1"; const old = b.textContent; b.textContent = tr("Tap again to confirm");
  setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = old; } }, 3500);
  return false;
}
const pill = st => `<span class="pill p-${st}">${tr(FLOW_L[st] || st)}</span>`;
const thumb = (k, r) => k === "item" && r ? `<img src="${esc(r.img)}" alt="" loading="lazy">` : `<span class="tb ${k === "course" ? "course" : "pack"}">${k === "course" ? I.courses : I.pack}</span>`;
const fig = (label, n, extra = "", cls = "") => `<div class="fig ${cls}"><span>${label}</span><b><span class="nowrap" data-count="${Math.round(n)}">${num(n)}</span> <small>${tr("IQD")}</small></b>${extra}</div>`;
function ring(v, t, lg) {
  const p = t > 0 ? Math.min(1, v / t) : 0, r = 40, c = 2 * Math.PI * r;
  return `<div class="ring ${lg ? "lg" : ""}"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="${r}"/><circle class="fg" cx="50" cy="50" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${c.toFixed(1)}" data-off="${(c * (1 - p)).toFixed(1)}" style="${p >= 1 ? "stroke:var(--blue)" : ""}"/></svg><span>${t > 0 ? Math.round(v / t * 100) : 0}%</span></div>`;
}

/* ---------- Routing ---------- */
function route() {
  const [a, b] = (location.hash.slice(1) || "").split("/");
  if (!ME) return ["auth"];
  if (ME.role === "rep") return ["rep", ["home","new","list","shop"].includes(a === "rep" ? b : "") ? b : "home"];
  if (isStaff(ME) && a === "room") return ["room", b || "dash"];
  if (isStaff(ME) && !["shop","stage","courses","community","orders"].includes(a)) return ["room", "dash"];
  const ok = custTabs().map(t => t[0]);
  return ["store", ok.includes(a) ? a : "shop"];
}
function custTabs() {
  if (ME.role === "doctor") return [["shop","Shop"],["courses","Courses"],["community","Community"],["orders","My orders"]];
  if (ME.role === "student") return [["shop","Shop"],["stage","My stage"],["community","Community"],["orders","My orders"]];
  return [["shop","Shop"],["stage","Students"],["courses","Courses"],["community","Community"]];
}
const ROOM = [["dash","Dashboard"],["orders","Orders"],["sell","Sell"],["buy","Buy stock"],["receipts","Receipts"],["stock","Stock"],["expenses","Expenses"],["analytics","Analytics"],["team","Team & targets"],["content","Content"],["settings","Settings"]];
const ICONMAP = {dash:"dash", orders:"orders", sell:"sell", buy:"buy", receipts:"receipts", stock:"stock", expenses:"expenses", analytics:"analytics", team:"team", content:"content", settings:"settings", shop:"shop", stage:"stage", courses:"courses", community:"community", home:"home", new:"plus", list:"receipts"};

let lastR = "";
function render() {
  const r = route(), app = $("#app");
  document.body.classList.toggle("has-dock", r[0] !== "auth");
  if (r[0] === "auth") { app.innerHTML = vAuth(); afterRender(); return; }
  let top, body, dock = "", tabs = "";
  if (r[0] === "room") {
    const w = D.tx.filter(t => t.channel === "online" && t.status === "pending").length;
    top = topBar(true, tr("Control room"), ME.name);
    body = `<main class="wrap fade"><div class="sub"><nav class="chips" aria-label="${tr("Control room")}">${ROOM.map(([k, l]) => `<a class="chip" href="#room/${k}" ${r[1] === k ? 'aria-current="page"' : ""}>${I[ICONMAP[k]]}${tr(l)}${k === "orders" && w ? ` <span class="pill p-pending">${w}</span>` : ""}</a>`).join("")}</nav></div>
      ${D.sample ? `<div class="banner"><span>${tr("You are looking at sample data, so you can try everything safely.")}</span><a class="btn sm" href="#room/settings">${tr("Start fresh")}</a></div>` : ""}
      ${({dash:rDash, orders:rOrders, sell:() => rDraft("sell"), buy:() => rDraft("buy"), receipts:rReceipts, stock:rStock, expenses:rExpenses, analytics:rAnalytics, team:rTeam, content:rContent, settings:rSettings}[r[1]] || rDash)()}</main>
      ${r[1] === "sell" || r[1] === "buy" ? `<div class="bar-act" id="bar">${draftBar(r[1])}</div>` : ""}`;
    dock = [["dash","Dashboard","#room/dash"],["orders","Orders","#room/orders"],["sell","Sell","#room/sell"],["analytics","Analytics","#room/analytics"],["shop","Store","#shop"]].map(([k, l, h]) => `<a href="${h}" ${r[1] === k ? 'aria-current="page"' : ""}>${I[ICONMAP[k]]}<span>${tr(l)}</span></a>`).join("");
  } else if (r[0] === "rep") {
    top = topBar(true, tr("Representative"), ME.name);
    const tabsR = [["home","My month"],["new","New receipt"],["list","My receipts"]];
    tabs = tabsR.map(([k, l]) => `<a href="#rep/${k}" ${r[1] === k ? 'aria-current="page"' : ""}>${I[ICONMAP[k]]}<span>${tr(l)}</span></a>`).join("");
    body = `<main class="wrap fade">${({home:repHome, new:() => rDraft("sell"), list:repList}[r[1]] || repHome)()}</main>${r[1] === "new" ? `<div class="bar-act" id="bar">${draftBar("sell")}</div>` : ""}`;
    dock = tabs;
  } else {
    const t = custTabs();
    tabs = t.map(([k, l]) => `<a href="#${k}" ${r[1] === k ? 'aria-current="page"' : ""}>${I[ICONMAP[k] || "orders"]}<span>${tr(l)}</span></a>`).join("");
    top = topBar(false, "", "", tabs);
    body = `${isStaff(ME) ? `<div class="wrap" style="padding-top:12px"><div class="banner info"><span>${tr("You are seeing the store like a customer.")}</span><a class="btn sm pri" href="#room/dash">${tr("Back to control room")}</a></div></div>` : ""}
      <div class="fade">${({shop:vShop, stage:vStage, courses:vCourses, community:vCommunity, orders:vOrders}[r[1]] || vShop)()}</div>${!isStaff(ME) && r[1] !== "orders" ? shopBar() : ""}`;
    dock = tabs;
  }
  app.innerHTML = `${top}${body}${dock ? `<nav class="dock" aria-label="${tr("Main")}">${dock}</nav>` : ""}`;
  const key = r.join("/"); if (key !== lastR) { if (lastR) window.scrollTo(0, 0); lastR = key; }
  afterRender();
}
function topBar(room, title, sub, tabs = "") {
  const n = cartCount();
  return `<header class="top ${room ? "room" : ""}"><div class="wrap">
    <a class="logo" href="${room ? (ME.role === "rep" ? "#rep/home" : "#room/dash") : "#shop"}" aria-label="${tr("Vertex Dental Supply home")}"><img src="img/logo.jpg" alt="Vertex Dental Supply"></a>
    ${room ? `<div class="place">${esc(title)}<small>${esc(sub)}</small></div>` : `<div style="flex:1"></div><nav class="tabs" aria-label="${tr("Main")}">${tabs}</nav>`}
    <button class="icon" type="button" data-a="lang" lang="${lang === "ar" ? "en" : "ar"}" aria-label="${lang === "ar" ? "English" : "العربية"}">${lang === "ar" ? "EN" : "ع"}</button>
    ${!room && !isStaff(ME) ? `<button class="icon" type="button" data-a="cart" aria-label="${tr("Cart")}">${I.cart}<b ${n ? "" : "hidden"}>${n}</b></button>` : ""}
    <button class="avatar" type="button" data-a="menu" aria-label="${tr("My account")}">${esc(initials(ME.name))}</button>
  </div></header>`;
}
function afterRender() {
  requestAnimationFrame(() => {
    document.querySelectorAll(".ring .fg[data-off]").forEach(c => { c.style.strokeDashoffset = c.dataset.off; });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-count]").forEach(el => {
      const end = +el.dataset.count; if (reduce || !end) return;
      const t0 = performance.now(), dur = 900;
      const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = num(end * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  });
}

/* ---------- Sign in / create account ---------- */
function vAuth() {
  const teeth = Array.from({length:9}, (_, i) => `<span class="tooth" style="left:${(i * 11 + 4) % 96}%;animation-duration:${16 + (i * 7) % 14}s;animation-delay:-${(i * 5) % 17}s;transform:scale(${0.7 + (i % 3) * 0.3})">${TOOTH}</span>`).join("");
  const isNew = U.tab === "new";
  return `<div class="auth"><div class="sky" aria-hidden="true"><div class="grid-bg"></div><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>${teeth}</div>
  <form class="authbox" id="authF" novalidate>
    <div class="authlogo"><img src="img/logo.jpg" alt="Vertex Dental Supply"></div>
    <h1>${isNew ? tr("Create your account") : tr("Welcome back")}</h1>
    <p class="lead">${isNew ? tr("Choose who you are. You will see the shop, courses and community made for you.") : tr("Sign in to shop, follow your orders and join the community.")}</p>
    <div class="atabs" role="group"><button type="button" data-a="atab" data-v="in" aria-pressed="${!isNew}">${tr("Sign in")}</button><button type="button" data-a="atab" data-v="new" aria-pressed="${isNew}">${tr("Create account")}</button></div>
    <div class="stack">
    ${isNew ? `<div class="who2" role="group" aria-label="${tr("I am a")}">
        <button type="button" data-a="who" data-v="doctor" aria-pressed="${U.who === "doctor"}">${I.doctor}${tr("Doctor")}</button>
        <button type="button" data-a="who" data-v="student" aria-pressed="${U.who === "student"}">${I.stage}${tr("Dental student")}</button></div>
      ${U.who === "student" ? `<div><div class="note" style="color:#c8d6ea;margin-bottom:6px;font-weight:700">${tr("My stage")}</div><div class="stg" role="group">${STAGES.map(s => `<button type="button" data-a="ustage" data-v="${s}" aria-pressed="${U.stage === s}">${s}</button>`).join("")}</div></div>` : ""}
      <label class="f">${tr("Full name")}<input type="text" name="name" autocomplete="name" required></label>
      <label class="f">${tr("Mobile number")}<input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="0770 123 4567"></label>` : ""}
      <label class="f">${tr("Email")}<input type="email" name="email" autocomplete="${isNew ? "email" : "username"}" required dir="ltr"></label>
      <label class="f">${tr("Password")}<input type="password" name="pw" autocomplete="${isNew ? "new-password" : "current-password"}" required dir="ltr"></label>
      ${U.err ? `<div class="err" role="alert">${esc(U.err)}</div>` : ""}
      <button class="btn pri" type="submit">${isNew ? tr("Create account") : tr("Sign in")}</button>
    </div>
    <div class="authfoot"><span>Vertex Dental Supply</span><button type="button" data-a="lang">${lang === "ar" ? "English" : "العربية"}</button></div>
  </form></div>`;
}

/* ---------- Store (customers) ---------- */
function vShop() {
  const cats = ["All", ...new Set(D.products.filter(p => p.on).map(p => p.cat))];
  const first = ME.name.split(" ")[0] === "Dr." ? ME.name.split(" ").slice(0, 2).join(" ") : ME.name.split(" ")[0];
  return `<main class="wrap">
    <div class="head"><div><h1>${tr("Hello {0}", esc(first))} 👋</h1><p class="muted">${tr("Dental supplies for clinics and students. Delivery across Iraq, or pickup from the store.")}</p></div></div>
    <input type="search" data-i="q" value="${esc(U.q)}" placeholder="${tr("Search gloves, needles, trays…")}" aria-label="${tr("Search products")}">
    <div class="sub"><div class="chips" role="group">${cats.map(c => `<button class="chip" type="button" data-a="cat" data-v="${esc(c)}" aria-pressed="${U.cat === c}">${tr(c)}</button>`).join("")}</div></div>
    <div class="grid" id="sgrid">${itemCards()}</div></main>`;
}
function itemCards() {
  const q = U.q.trim().toLowerCase();
  const list = D.products.filter(p => p.on && (U.cat === "All" || p.cat === U.cat) && (!q || (p.name + " " + tr(p.cat)).toLowerCase().includes(q))).sort((a, b) => (b.stock > 0) - (a.stock > 0));
  if (!list.length) return `<div class="empty" style="grid-column:1/-1"><h3>${tr("Nothing matches")}</h3><p>${tr("Try another word.")}</p></div>`;
  return list.map(p => {
    const st = Math.max(0, p.stock);
    return `<article class="card"><button class="ph" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(p.name)}"><img src="${esc(p.img)}" alt="" loading="lazy">${st === 0 ? `<span class="tag">${tr("Out of stock")}</span>` : st <= 3 ? `<span class="tag">${tr("Only {0} left", st)}</span>` : ""}</button>
    <div class="bd"><span class="note">${tr(p.cat)}</span><h3><bdi>${esc(p.name)}</bdi></h3><div class="rw"><span class="price">${money(p.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="item:${p.id}" ${st ? "" : "disabled"}>${st ? tr("Add") : tr("Sold out")}</button></div></div></article>`;
  }).join("");
}
function courseCards(list) {
  if (!list.length) return `<div class="empty"><h3>${tr("No courses here yet")}</h3><p>${tr("New courses appear here as soon as they are added.")}</p></div>`;
  return `<div class="grid">${list.map(c => `<article class="card"><div class="cover cs"><span>${I.courses}<bdi>${esc(c.title)}</bdi></span></div>
    <div class="bd">${c.desc ? `<p class="muted">${esc(c.desc)}</p>` : ""}<div class="rw">${c.price ? `<span class="price">${money(c.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="course:${c.id}">${tr("Add")}</button>` : `<span class="pill p-done">${tr("Free")}</span>${okUrl(c.url) ? `<a class="btn sm pri" href="${esc(c.url)}" target="_blank" rel="noopener">${tr("Watch")} ↗</a>` : ""}`}</div></div></article>`).join("")}</div>`;
}
function vCourses() {
  return `<main class="wrap"><div class="head"><div><h1>${tr("Courses")}</h1><p class="muted">${tr("Courses and workshops for dentists.")}</p></div></div>${courseCards(D.courses.filter(c => c.on && c.aud === "doctor"))}</main>`;
}
function vStage() {
  const st = ME.role === "student" ? (U.sstage || ME.stage || 1) : (U.sstage || 1);
  const pk = D.packages.filter(p => p.on && p.stage === st);
  const cs = D.courses.filter(c => c.on && c.aud === "student" && (!c.stage || c.stage === st));
  return `<main class="wrap"><div class="head"><div><h1>${ME.role === "student" ? tr("Stage {0}", st) : tr("Students")}</h1><p class="muted">${tr("Your stage package and student courses, chosen by Vertex Dental.")}</p></div></div>
    <div class="seg" role="group" aria-label="${tr("Stage")}" style="margin-bottom:16px">${STAGES.map(s => `<button type="button" data-a="sstage" data-v="${s}" aria-pressed="${st === s}">${tr("Stage {0}", s)}</button>`).join("")}</div>
    <h2 style="margin-bottom:10px">${tr("Packages")}</h2>
    ${pk.length ? `<div class="grid" style="margin-bottom:22px">${pk.map(p => { const v = packValue(p), a = avail("pack", p.id); return `<article class="card"><button class="cover pk" type="button" data-a="kview" data-v="${p.id}"><span>${I.pack}<bdi>${esc(p.name)}</bdi></span></button>
      <div class="bd"><span class="note">${tr("{0} items", packCount(p))}${v > p.price ? ` · <b class="up">${tr("Save {0}", moneyT(v - p.price))}</b>` : ""}</span>${p.desc ? `<p class="muted">${esc(p.desc)}</p>` : ""}<div class="rw"><span class="price">${money(p.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="pack:${p.id}" ${a ? "" : "disabled"}>${a ? tr("Add") : tr("Sold out")}</button></div></div></article>`; }).join("")}</div>` : `<div class="empty" style="margin-bottom:22px"><h3>${tr("No package for this stage yet")}</h3></div>`}
    <h2 style="margin-bottom:10px">${tr("Student courses")}</h2>${courseCards(cs)}</main>`;
}
function vCommunity() {
  const room = isStaff(ME) ? U.croom : ME.role;
  const mine = D.posts.filter(p => p.room === room && p.status === "pending" && p.by === ME.id);
  const feed = D.posts.filter(p => p.room === room && p.status === "approved").sort((a, b) => b.at - a.at);
  return `<main class="wrap" style="max-width:760px"><div class="head"><div><h1>${room === "student" ? tr("Students community") : tr("Doctors community")}</h1><p class="muted">${room === "student" ? tr("Ask, share notes and help each other. Only dental students see this room.") : tr("Ask questions and share cases. Only doctors see this room.")}</p></div></div>
    ${isStaff(ME) ? `<div class="seg" style="margin-bottom:12px">${["student","doctor"].map(r => `<button type="button" data-a="croom" data-v="${r}" aria-pressed="${room === r}">${r === "student" ? tr("Students") : tr("Doctors")}</button>`).join("")}</div>` : ""}
    <form class="panel stack" id="postF"><label class="f">${tr("Write a post")}<textarea name="text" maxlength="1200" required placeholder="${tr("Share a question, a tip or a case…")}" dir="auto"></textarea></label><button class="btn pri" type="submit" style="justify-self:start">${tr("Post")}</button><p class="note">${tr("Posts appear after Vertex Dental approves them.")}</p></form>
    <div class="stack" style="margin-top:16px">${mine.map(p => `<article class="post" style="border-style:dashed">${pill("pending")}<p class="txt" dir="auto">${esc(p.text)}</p></article>`).join("")}
    ${feed.length ? feed.map(postCard).join("") : `<div class="empty"><h3>${tr("No posts yet")}</h3><p>${tr("Be the first to start a discussion.")}</p></div>`}</div></main>`;
}
function postCard(p) {
  const liked = p.likes.includes(ME.id), open = U.openCmt === p.id;
  return `<article class="post"><div><b dir="auto">${esc(p.author)}</b> <span class="muted">· ${fmtTime(p.at)}</span></div><p class="txt" dir="auto">${esc(p.text)}</p>
    <div class="row"><button class="btn sm" type="button" data-a="like" data-v="${p.id}" aria-pressed="${liked}">${liked ? "♥" : "♡"} ${p.likes.length}</button><button class="btn sm" type="button" data-a="cmt" data-v="${p.id}">${tr("Comments {0}", p.comments.length)}</button><button class="btn sm no" type="button" data-a="report" data-v="${p.id}">${tr("Report")}</button></div>
    ${open ? `<div class="stack" style="gap:8px">${p.comments.map(c => `<div class="cmt"><b dir="auto">${esc(c.author)}</b> <span class="muted">${fmtTime(c.at)}</span><br><span dir="auto">${esc(c.text)}</span></div>`).join("")}
      <form class="pick" data-cform="${p.id}" style="margin:0"><input type="text" name="c" maxlength="400" placeholder="${tr("Write a comment…")}" required dir="auto"><button class="btn pri sm" type="submit">${tr("Send")}</button></form></div>` : ""}</article>`;
}
function orderCard(t, staff) {
  const idx = FLOW.indexOf(t.status);
  return `<article class="ocard"><div class="row" style="justify-content:space-between"><div><b dir="ltr">${t.id}</b><div class="note">${fmtTime(t.at)}</div></div>${pill(t.status)}</div>
    ${t.status !== "rejected" ? `<div class="steps">${FLOW.map((s, i) => `<i class="${i <= idx ? "on" : ""}"></i>`).join("")}</div><div class="steps-l">${FLOW.map(s => `<span>${tr(FLOW_L[s])}</span>`).join("")}</div>` : ""}
    ${staff ? `<div class="muted" style="color:var(--ink)"><b><bdi>${esc(t.party)}</bdi></b>${t.phone ? ` · <a href="tel:${esc(t.phone.replace(/[^\d+]/g, ""))}" dir="ltr">${esc(t.phone)}</a>` : ""}<br>${esc(t.address || "")}${t.note ? `<br>${tr("Note")}: ${esc(t.note)}` : ""}</div>` : ""}
    <div class="olines">${t.lines.map(l => `<div><span>${l.qty} × <bdi>${esc(l.name)}</bdi></span><span>${moneyT(l.qty * l.price)}</span></div>`).join("")}${t.fee ? `<div><span>${tr("Delivery fee")}</span><span>${moneyT(t.fee)}</span></div>` : ""}</div>
    <div class="tot g"><span>${tr("Total")}</span><span>${moneyT(t.total + (t.fee || 0))}</span></div>
    ${t.msg ? `<p class="panel" style="padding:10px 12px"><b>Vertex Dental:</b> <span dir="auto">${esc(t.msg)}</span></p>` : ""}
    ${staff && NEXT[t.status] ? `${t.status === "pending" ? `<div class="two" style="gap:10px"><label class="f">${tr("Delivery fee (IQD)")}<input type="number" inputmode="numeric" min="0" step="500" data-i="ofee" data-v="${t.id}" value="${t.fee || 0}"></label><label class="f">${tr("Message to customer")}<input type="text" maxlength="200" data-i="omsg" data-v="${t.id}" value="${esc(t.msg || "")}" placeholder="${tr("Arrives tomorrow")}"></label></div>` : ""}
      <div class="row"><button class="btn pri" type="button" data-a="adv" data-v="${t.id}">${tr(NEXT[t.status])}</button>${t.status === "pending" ? `<button class="btn no" type="button" data-a="rej" data-v="${t.id}">${tr("Reject")}</button>` : ""}</div>` : ""}</article>`;
}
function vOrders() {
  const mine = D.tx.filter(t => t.channel === "online" && t.by === ME.id);
  return `<main class="wrap" style="max-width:760px"><div class="head"><div><h1>${tr("My orders")}</h1><p class="muted">${tr("Follow each order from approval to delivery.")}</p></div></div>
    <div class="stack">${mine.length ? mine.map(t => orderCard(t, false)).join("") : `<div class="empty"><h3>${tr("No orders yet")}</h3><p>${tr("Orders you place appear here with their progress.")}</p><a class="btn pri" href="#shop" style="margin-top:12px">${tr("Go to shop")}</a></div>`}</div></main>`;
}
function shopBar() {
  const n = cartCount(); if (!n) return "";
  return `<div class="bar-act"><div class="sum">${moneyT(cartLines().reduce((s, l) => s + l.qty * l.price, 0))}<small>${tr("{0} in cart", n)}</small></div><button class="btn pri" type="button" data-a="cart">${tr("View cart")}</button></div>`;
}

/* ---------- Control room ---------- */
const greet = () => { const h = new Date().getHours(); return h < 12 ? tr("Good morning") : h < 18 ? tr("Good afternoon") : tr("Good evening"); };
const reps = () => D.users.filter(u => u.role === "rep");
function repCard(u, m = som()) {
  const v = repMonth(u.id, m), left = Math.max(0, u.target - v);
  return `<div class="repcard rep">${ring(v, u.target)}<div style="flex:1"><b>${esc(u.name)}${u.on ? "" : ` <span class="pill p-off">${tr("Off")}</span>`}</b><div class="muted">${tr("Sold {0}", moneyT(v))}</div><div class="note">${tr("Target {0}", moneyT(u.target))} · ${left ? tr("{0} to go", moneyT(left)) : `<b class="up">${tr("Target reached")}</b>`}</div></div></div>`;
}
function rDash() {
  const m = som().getTime(), now = Date.now(), t0 = sod().getTime();
  const a = stats(m, now + 1), td = stats(t0, now + 1);
  const waiting = D.tx.filter(t => t.channel === "online" && t.status === "pending");
  const low = D.products.filter(p => p.on && p.stock <= LOW).sort((x, y) => x.stock - y.stock);
  const days = Array.from({length:14}, (_, i) => { const d = addDays(sod(), i - 13); return {d, ...stats(d.getTime(), addDays(d, 1).getTime())}; });
  const mx = Math.max(1, ...days.map(x => x.sales));
  return `<div class="head"><div><h1>${greet()}, ${esc(ME.name.split(" ")[0])}</h1><p class="muted">${new Date().toLocaleDateString(loc(), {weekday:"long", day:"numeric", month:"long"})} · ${tr("Here is your business this month.")}</p></div></div>
  <div class="big">
    ${fig(tr("Net profit this month"), a.net, `<small>${tr("Sales profit {0} − expenses {1}", num(a.gross), num(a.exp))}</small>`, "hero" + (a.net < 0 ? " neg" : ""))}
    ${fig(tr("Sales this month"), a.sales, `<small class="muted">${tr("{0} receipts", a.n)}</small>`)}
    ${fig(tr("Expenses this month"), a.exp, `<small class="muted">${tr("Rent, salaries, delivery…")}</small>`)}
    ${fig(tr("Sales today"), td.sales, `<small class="up">${tr("Profit {0}", moneyT(td.gross))}</small>`)}
  </div>
  <div class="quick">
    <a class="q1" href="#room/sell">${I.sell}${tr("New sale")}</a>
    <a class="q2" href="#room/buy">${I.buy}${tr("Buy stock")}</a>
    <button class="q3" type="button" data-a="expnew">${I.expenses}${tr("Add expense")}</button>
    <a class="q4" href="#room/orders">${I.orders}${tr("Orders")}${waiting.length ? ` (${waiting.length})` : ""}</a>
  </div>
  ${waiting.length ? `<section class="panel" style="margin-bottom:14px"><div class="row" style="justify-content:space-between;margin-bottom:10px"><h2>${tr("New online orders")}</h2><a class="btn sm" href="#room/orders">${tr("Open orders")}</a></div><div class="list">${waiting.slice(0, 4).map(txRow).join("")}</div></section>` : ""}
  <section style="margin-bottom:14px"><div class="row" style="justify-content:space-between;margin-bottom:10px"><h2>${tr("Representatives this month")}</h2><a class="btn sm" href="#room/team">${tr("Targets")}</a></div><div class="reps">${reps().filter(u => u.on).map(u => repCard(u)).join("") || `<p class="muted">${tr("No representatives yet.")}</p>`}</div></section>
  <div class="two">
    <section class="panel"><h2>${tr("Last 14 days")}</h2><div class="key" style="margin-top:6px"><span><i style="background:var(--blue)"></i>${tr("Sales")}</span><span><i style="background:var(--green)"></i>${tr("Profit")}</span></div>
      <div class="bars" style="grid-template-columns:repeat(14,minmax(0,1fr))">${days.map((x, i) => `<div class="bar" title="${fmtDate(x.d)}: ${moneyT(x.sales)}"><i class="s" style="height:${x.sales / mx * 100}%;animation-delay:${i * 30}ms"></i><i class="p" style="height:${Math.max(0, x.gross) / mx * 100}%;animation-delay:${i * 30 + 80}ms"></i></div>`).join("")}</div>
      <div class="bl" style="grid-template-columns:repeat(14,minmax(0,1fr))">${days.map((x, i) => `<span>${i % 2 ? "" : x.d.getDate()}</span>`).join("")}</div></section>
    <section class="panel"><div class="row" style="justify-content:space-between;margin-bottom:10px"><h2>${tr("Running low")}</h2><a class="btn sm" href="#room/stock">${tr("Stock")}</a></div>
      ${low.length ? `<div class="list">${low.slice(0, 6).map(p => `<div class="li">${thumb("item", p)}<div class="tx"><b><bdi>${esc(p.name)}</bdi></b><span class="note ${p.stock <= 0 ? "dn" : ""}">${p.stock <= 0 ? tr("Out of stock") : tr("{0} left", p.stock)}</span></div><button class="btn sm" type="button" data-a="restock" data-v="${p.id}">${tr("Buy")}</button></div>`).join("")}</div>` : `<p class="muted">${tr("Every product has more than {0} in stock.", LOW)}</p>`}</section>
  </div>`;
}
function txRow(t) {
  const who = t.channel === "rep" ? (user(t.by) || {}).name : "";
  const ch = t.type === "buy" ? tr("Purchase") : t.channel === "online" ? tr("Online") : t.channel === "rep" ? tr("Rep: {0}", who || "") : tr("Store");
  return `<button class="li" type="button" data-a="rc" data-v="${t.id}"><div class="tx"><b><span dir="ltr">${t.id}</span> ${pill(t.status)}</b><span class="note">${ch} · ${fmtTime(t.at)}${t.party ? ` · <bdi>${esc(t.party)}</bdi>` : ""}${COUNTS.has(t.status) && !t.paid ? ` · <b class="dn">${tr("Not paid")}</b>` : ""}</span></div>
    <div class="end"><b class="${t.type === "buy" ? "dn" : ""}">${money(t.total + (t.fee || 0))}</b>${counted(t) ? `<div class="note up">+${num(t.total - t.costTotal)}</div>` : ""}</div></button>`;
}
function rOrders() {
  const f = {pending:t => t.status === "pending", active:t => ["approved","preparing","out"].includes(t.status), delivered:t => t.status === "delivered", rejected:t => t.status === "rejected"};
  const all = D.tx.filter(t => t.channel === "online");
  const list = all.filter(f[U.of] || f.pending);
  return `<div class="head"><div><h1>${tr("Online orders")}</h1><p class="muted">${tr("Approve, prepare and deliver. Stock is taken when you approve.")}</p></div></div>
  <div class="seg" style="margin-bottom:14px">${[["pending","Waiting"],["active","In progress"],["delivered","Delivered"],["rejected","Rejected"]].map(([k, l]) => `<button type="button" data-a="of" data-v="${k}" aria-pressed="${U.of === k}">${tr(l)} · ${all.filter(f[k]).length}</button>`).join("")}</div>
  <div class="stack" style="max-width:760px">${list.length ? list.slice(0, 40).map(t => orderCard(t, true)).join("") : `<div class="empty"><h3>${tr("Nothing here")}</h3></div>`}</div>`;
}

/* Sell / Buy receipt editor (staff and representatives) */
function rDraft(m) {
  const sell = m === "sell", d = D2[m];
  return `<div class="head"><div><h1>${sell ? tr("New sale receipt") : tr("Buy stock")}</h1><p class="muted">${sell ? (ME.role === "rep" ? tr("Write the clinic's order. It counts toward your monthly target.") : tr("For customers in the store or on the phone. Stock goes down when you save.")) : tr("Record stock you bought from a supplier. Stock goes up and the cost price updates.")}</p></div></div>
  <div class="two"><div><label class="f">${sell ? tr("Add to the receipt") : tr("What did you buy?")}<input type="search" data-i="dq" data-m="${m}" placeholder="${sell ? tr("Search items or packages…") : tr("Search items…")}" autocomplete="off"></label>
      <div id="dres" style="margin-top:10px">${draftResults(m, "")}</div></div>
    <div class="panel"><h2>${tr("Receipt")}</h2><div id="dlines">${draftLines(m)}</div>
      <div class="stack" style="margin-top:14px">
        <label class="f">${sell ? tr("Customer or clinic") : tr("Supplier")}<input type="text" data-i="dset" data-m="${m}" data-k="party" value="${esc(d.party)}"></label>
        ${sell ? `<label class="f">${tr("Phone (optional)")}<input type="tel" inputmode="tel" data-i="dset" data-m="${m}" data-k="phone" value="${esc(d.phone)}"></label>` : ""}
        <label class="ck"><input type="checkbox" data-i="dpaid" data-m="${m}" ${d.paid ? "checked" : ""}> ${sell ? tr("Customer paid now") : tr("I paid the supplier")}</label>
      </div></div></div>`;
}
function draftResults(m, q) {
  q = q.trim().toLowerCase(); const sell = m === "sell"; let list = [];
  if (q) { D.products.filter(p => p.name.toLowerCase().includes(q)).forEach(p => list.push(["item", p])); if (sell) D.packages.filter(p => p.on && p.name.toLowerCase().includes(q)).forEach(p => list.push(["pack", p])); }
  else if (sell) D.packages.filter(p => p.on).forEach(p => list.push(["pack", p]));
  else D.products.filter(p => p.on && p.stock <= LOW).sort((a, b) => a.stock - b.stock).slice(0, 6).forEach(p => list.push(["item", p]));
  list = list.slice(0, 8);
  const hint = !q ? `<p class="note" style="margin-bottom:8px">${sell ? tr("Type a name to find an item. Packages:") : tr("Running low:")}</p>` : "";
  if (!list.length) return hint + `<p class="muted">${q ? tr("No results.") : ""}</p>`;
  return `${hint}<div class="list">${list.map(([k, r]) => `<button class="li" type="button" data-a="dadd" data-v="${m}|${k}|${r.id}">${thumb(k, r)}<div class="tx"><b><bdi>${esc(r.name)}</bdi></b><span class="note">${sell ? `${moneyT(r.price)} · ${tr("{0} in stock", avail(k, r.id))}` : `${tr("Cost now {0}", moneyT(r.cost))} · ${tr("{0} in stock", r.stock)}`}</span></div><b style="font-size:24px;color:var(--blue)">+</b></button>`).join("")}</div>`;
}
function draftLines(m) {
  const d = D2[m], sell = m === "sell";
  if (!d.lines.length) return `<div class="empty" style="margin-top:10px"><p>${tr("Tap an item to add it.")}</p></div>`;
  return `<div class="lines">${d.lines.map((l, i) => { const r = ref(l.kind, l.ref); return `<div class="ln"><div><b><bdi>${esc(r ? r.name : "?")}</bdi></b><div class="note">${sell ? tr("{0} in stock", avail(l.kind, l.ref)) : tr("Cost now {0}", moneyT(r ? r.cost : 0))}</div></div><button class="x" type="button" data-a="ddel" data-v="${m}|${i}" aria-label="${tr("Remove")}">×</button>
    <div class="ctl">${sell ? `<div class="qty"><button type="button" data-a="dqty" data-v="${m}|${i}|-1" aria-label="${tr("One less")}">−</button><span>${l.qty}</span><button type="button" data-a="dqty" data-v="${m}|${i}|1" aria-label="${tr("One more")}">+</button></div>` : `<input class="qin" type="number" inputmode="numeric" min="1" data-i="dline" data-m="${m}" data-n="${i}" data-k="qty" value="${l.qty}" aria-label="${tr("Quantity")}">`}
    <span class="note">×</span><input class="pin" type="number" inputmode="numeric" min="0" step="250" data-i="dline" data-m="${m}" data-n="${i}" data-k="price" value="${l.price}" aria-label="${sell ? tr("Unit price") : tr("Unit cost")}"><b class="lt" id="lt-${i}">${num(l.qty * l.price)}</b></div></div>`; }).join("")}</div>`;
}
function draftBar(m) {
  const d = D2[m], t = d.lines.reduce((s, l) => s + l.qty * l.price, 0);
  const subl = m === "sell" ? (ME.role === "rep" ? tr("{0} items", d.lines.reduce((s, l) => s + l.qty, 0)) : tr("Profit {0}", moneyT(t - d.lines.reduce((s, l) => s + l.qty * unitCost(l.kind, l.ref), 0)))) : tr("{0} lines", d.lines.length);
  return `<div class="sum">${moneyT(t)}<small>${subl}</small></div><button class="btn ${m === "sell" ? "go" : "pri"}" type="button" data-a="dsave" data-v="${m}" ${d.lines.length ? "" : "disabled"}>${tr("Save receipt")}</button>`;
}
function updDraft(m) { const b = $("#bar"); if (b) b.innerHTML = draftBar(m); D2[m].lines.forEach((l, i) => { const e = document.getElementById("lt-" + i); if (e) e.textContent = num(l.qty * l.price); }); }

function rReceipts() {
  const fl = {all:() => true, store:t => t.channel === "store", rep:t => t.channel === "rep", online:t => t.channel === "online", buy:t => t.type === "buy", unpaid:t => COUNTS.has(t.status) && !t.paid || t.type === "buy" && t.status === "done" && !t.paid, cancelled:t => t.status === "cancelled" || t.status === "rejected"};
  const lab = [["all","All"],["store","Store"],["rep","Representatives"],["online","Online"],["buy","Purchases"],["unpaid","Not paid"],["cancelled","Cancelled"]];
  const list = D.tx.filter(fl[U.rf] || fl.all);
  const owe = D.tx.filter(t => COUNTS.has(t.status) && !t.paid).reduce((s, t) => s + t.total + (t.fee || 0), 0);
  return `<div class="head"><div><h1>${tr("Receipts")}</h1><p class="muted">${tr("Every sale and purchase. Customers owe you {0}.", moneyT(owe))}</p></div><button class="btn" type="button" data-a="csv" data-v="tx">${tr("Download (Excel)")}</button></div>
  <div class="seg" style="margin-bottom:14px">${lab.map(([k, l]) => `<button type="button" data-a="rf" data-v="${k}" aria-pressed="${U.rf === k}">${tr(l)} · ${D.tx.filter(fl[k]).length}</button>`).join("")}</div>
  ${list.length ? `<div class="list">${list.slice(0, U.rn).map(txRow).join("")}</div>${list.length > U.rn ? `<button class="btn wide" type="button" data-a="more" style="margin-top:12px">${tr("Show more")}</button>` : ""}` : `<div class="empty"><p>${tr("No receipts here.")}</p></div>`}`;
}
function rcDlg(id) {
  const t = D.tx.find(x => x.id === id); if (!t) return;
  const sale = t.type === "sale", staff = isStaff(ME);
  const who = t.channel === "rep" ? (user(t.by) || {}).name : "";
  openDlg(`<div class="dlg">${dhead(sale ? (t.channel === "online" ? tr("Online order") : tr("Sale receipt")) : tr("Purchase receipt"))}
  <div class="in rc"><div class="hd"><img src="img/logo.jpg" alt="Vertex Dental Supply"><b style="font-size:18px" dir="ltr">${t.id}</b><span class="note">${fmtTime(t.at)}${who ? ` · ${tr("Rep: {0}", esc(who))}` : ""}</span><div>${pill(t.status)}</div></div>
    ${t.party || t.phone || t.address ? `<div>${t.party ? `<div><span class="muted">${sale ? tr("Customer") : tr("Supplier")}:</span> <b><bdi>${esc(t.party)}</bdi></b></div>` : ""}${t.phone ? `<div><a href="tel:${esc(t.phone.replace(/[^\d+]/g, ""))}" dir="ltr">${esc(t.phone)}</a></div>` : ""}${t.address ? `<div class="muted">${esc(t.address)}</div>` : ""}</div>` : ""}
    <table>${t.lines.map(l => `<tr><td><bdi>${esc(l.name)}</bdi><div class="note">${l.qty} × ${moneyT(l.price)}</div></td><td>${moneyT(l.qty * l.price)}</td></tr>`).join("")}${t.fee ? `<tr><td>${tr("Delivery fee")}</td><td>${moneyT(t.fee)}</td></tr>` : ""}</table>
    <div class="tot g"><span>${tr("Total")}</span><span>${money(t.total + (t.fee || 0))}</span></div>
    <div class="tot"><span>${tr("Payment")}</span><span>${t.paid ? tr("Paid") : `<b class="dn">${tr("Not paid")}</b>`}</span></div>
    ${sale && staff && t.status !== "cancelled" && t.status !== "rejected" ? `<div class="tot noprint"><span>${tr("Profit (only you see this)")}</span><b class="up">${moneyT(t.total - t.costTotal)}</b></div>` : ""}
  </div>
  <footer><button class="btn" type="button" data-a="print">${tr("Print")}</button>
    ${staff && t.status !== "cancelled" && t.status !== "rejected" ? `<button class="btn" type="button" data-a="paid" data-v="${t.id}">${t.paid ? tr("Mark not paid") : tr("Mark paid")}</button>${t.channel !== "online" ? `<button class="btn no" type="button" data-a="cancel" data-v="${t.id}">${tr("Cancel receipt")}</button>` : `<a class="btn pri" href="#room/orders">${tr("Open orders")}</a>`}` : ""}</footer></div>`);
}

function rStock() {
  const val = D.products.reduce((s, p) => s + Math.max(0, p.stock) * p.cost, 0), units = D.products.reduce((s, p) => s + Math.max(0, p.stock), 0);
  return `<div class="head"><div><h1>${tr("Stock")}</h1><p class="muted">${tr("{0} items · {1} units · worth {2} at cost", D.products.length, num(units), moneyT(val))}</p></div><a class="btn pri" href="#room/buy">${I.buy}${tr("Buy stock")}</a></div>
  <div class="pick"><input type="search" data-i="stq" value="${esc(U.stq)}" placeholder="${tr("Search stock…")}" aria-label="${tr("Search stock…")}"><button class="btn" type="button" data-a="inew">${tr("+ New item")}</button></div>
  <div class="list" id="stl">${stockRows()}</div>`;
}
function stockRows() {
  const q = U.stq.trim().toLowerCase();
  const list = D.products.filter(p => !q || p.name.toLowerCase().includes(q)).sort((a, b) => (a.stock > LOW) - (b.stock > LOW) || a.name.localeCompare(b.name));
  return list.map(p => { const mg = p.price ? Math.round((p.price - p.cost) / p.price * 100) : 0; const c = p.stock <= 0 ? "p-rejected" : p.stock <= LOW ? "p-pending" : "p-done";
    return `<button class="li" type="button" data-a="iedit" data-v="${p.id}">${thumb("item", p)}<div class="tx"><b><bdi>${esc(p.name)}</bdi></b><span class="note">${tr("Cost {0}", num(p.cost))} · ${tr("Price {0}", num(p.price))} · ${mg}%${p.on ? "" : " · " + tr("Hidden")}</span></div><div class="end"><span class="pill ${c}" style="font-size:15px">${p.stock}</span></div></button>`; }).join("") || `<p class="muted" style="padding:14px">${tr("No results.")}</p>`;
}
function itemDlg(id) {
  const p = id ? prod(id) : {id:"", name:"", cat:"Disposables", price:0, cost:0, stock:0, img:"", on:true, desc:""};
  const cats = [...new Set(D.products.map(x => x.cat))];
  PHOTO = null;
  openDlg(`<form class="dlg" id="itemF" data-id="${p.id}">${dhead(id ? tr("Edit item") : tr("New item"))}<div class="in">
    <img id="iprev" src="${esc(p.img)}" alt="" ${p.img ? "" : "hidden"} style="width:110px;height:110px;object-fit:contain;background:#fff;border-radius:12px;border:1px solid var(--line)">
    <label class="f">${tr("Name")}<input type="text" name="name" value="${esc(p.name)}"></label>
    <label class="f">${tr("Category")}<select name="cat">${cats.map(c => `<option value="${esc(c)}" ${c === p.cat ? "selected" : ""}>${tr(c)}</option>`).join("")}</select></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Selling price (IQD)")}<input type="number" inputmode="numeric" name="price" value="${p.price || ""}" min="0" step="250"></label><label class="f">${tr("Cost price (IQD)")}<input type="number" inputmode="numeric" name="cost" value="${p.cost || ""}" min="0" step="250"></label></div>
    <p class="note">${tr("Cost updates by itself each time you buy stock.")}</p>
    <label class="f">${tr("Stock count")}<input type="number" inputmode="numeric" name="stock" value="${p.stock}"></label>
    <p class="note">${tr("Use Buy stock to add stock you paid for. Change this only to correct a count.")}</p>
    <label class="f">${tr("Photo")}<input type="file" accept="image/*" data-i="photo"></label>
    <label class="ck"><input type="checkbox" name="on" ${p.on ? "checked" : ""}> ${tr("Show in the shop")}</label></div>
    <footer><button class="btn pri" type="button" data-a="isave">${tr("Save")}</button></footer></form>`);
}
let PHOTO = null;

function rExpenses() {
  const months = [0, 1, 2].map(i => addMonths(som(), -i));
  const m = months[U.em] || months[0], f = m.getTime(), t = addMonths(m, 1).getTime();
  const list = D.expenses.filter(e => e.at >= f && e.at < t).sort((a, b) => b.at - a.at);
  const tot = list.reduce((s, e) => s + e.amount, 0);
  const by = EXP_CATS.map(c => [c, list.filter(e => e.cat === c).reduce((s, e) => s + e.amount, 0)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const mx = Math.max(1, ...by.map(x => x[1]));
  return `<div class="head"><div><h1>${tr("Expenses")}</h1><p class="muted">${tr("Everything you spend to run the business. It is taken from your profit.")}</p></div><button class="btn pri" type="button" data-a="expnew">${I.plus}${tr("Add expense")}</button></div>
  <div class="seg" style="margin-bottom:14px">${months.map((x, i) => `<button type="button" data-a="em" data-v="${i}" aria-pressed="${U.em === i}">${fmtMonth(x)}</button>`).join("")}</div>
  <div class="two"><section class="panel"><span class="muted" style="font-weight:700">${tr("Total in {0}", fmtMonth(m))}</span><div style="font-size:30px;font-weight:800;color:var(--red);margin:2px 0 14px"><span data-count="${tot}">${num(tot)}</span> <small style="font-size:14px">${tr("IQD")}</small></div>
      <div class="hb">${by.map(([c, v]) => `<div class="r"><span>${tr(c)}</span><b>${num(v)}</b><div class="t"><i style="width:${v / mx * 100}%;background:var(--red)"></i></div></div>`).join("") || `<p class="muted">${tr("No expenses in this month.")}</p>`}</div></section>
    <section>${list.length ? `<div class="list">${list.map(e => `<button class="li" type="button" data-a="expedit" data-v="${e.id}"><span class="tb exp">${I.expenses}</span><div class="tx"><b>${tr(e.cat)}</b><span class="note">${fmtDate(e.at)}${e.note ? " · " + esc(e.note) : ""}</span></div><b class="dn">${num(e.amount)}</b></button>`).join("")}</div>` : `<div class="empty"><p>${tr("No expenses in this month.")}</p></div>`}</section></div>`;
}
function expDlg(id) {
  const e = id ? D.expenses.find(x => x.id === id) : {id:"", at:Date.now(), cat:EXP_CATS[0], amount:"", note:""};
  const d = new Date(e.at), dv = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  openDlg(`<form class="dlg" id="expF" data-id="${e.id}">${dhead(id ? tr("Edit expense") : tr("Add expense"))}<div class="in">
    <label class="f">${tr("Amount (IQD)")}<input type="number" inputmode="numeric" name="amount" value="${e.amount}" min="0" step="1000" placeholder="250000"></label>
    <label class="f">${tr("Type")}<select name="cat">${EXP_CATS.map(c => `<option value="${c}" ${c === e.cat ? "selected" : ""}>${tr(c)}</option>`).join("")}</select></label>
    <label class="f">${tr("Date")}<input type="date" name="date" value="${dv}"></label>
    <label class="f">${tr("Note (optional)")}<input type="text" name="note" value="${esc(e.note)}" placeholder="${tr("Generator, May")}"></label></div>
    <footer>${id ? `<button class="btn no" type="button" data-a="expdel" data-v="${id}">${tr("Delete")}</button>` : ""}<button class="btn pri" type="button" data-a="expsave">${tr("Save")}</button></footer></form>`);
}

function period() {
  const n = new Date(), m = som();
  return {month:[m, addMonths(m, 1), tr("This month")], last:[addMonths(m, -1), m, tr("Last month")], q:[addMonths(m, -2), addMonths(m, 1), tr("Last 3 months")], year:[new Date(n.getFullYear(), 0, 1), new Date(n.getFullYear() + 1, 0, 1), tr("This year")]}[U.per];
}
function rAnalytics() {
  const [f, t] = period(), F = f.getTime(), T = t.getTime();
  const a = stats(F, T);
  const byMonth = (T - F) > 40 * 864e5;
  const slots = [];
  if (byMonth) for (let d = new Date(f); d < t; d = addMonths(d, 1)) slots.push([d, addMonths(d, 1), d.toLocaleDateString(loc(), {month:"short"})]);
  else for (let d = new Date(f); d < t; d = addDays(d, 1)) slots.push([d, addDays(d, 1), String(d.getDate())]);
  const sl = slots.map(([x, y, l]) => ({l, ...stats(x.getTime(), y.getTime()), e:D.expenses.filter(e => e.at >= x.getTime() && e.at < y.getTime()).reduce((s, e) => s + e.amount, 0)}));
  const mx = Math.max(1, ...sl.map(x => Math.max(x.sales, x.e)));
  const ch = ["store","rep","online"].map(c => [c, stats(F, T, x => x.channel === c)]);
  const chm = Math.max(1, ...ch.map(x => x[1].sales));
  const cat = {};
  for (const x of D.tx) if (counted(x) && x.at >= F && x.at < T) for (const l of x.lines) { const k = l.kind === "item" ? (prod(l.ref) || {}).cat || "Other" : l.kind === "pack" ? "Packages" : "Courses"; cat[k] = (cat[k] || 0) + l.qty * (l.price - l.cost); }
  const cats = Object.entries(cat).sort((x, y) => y[1] - x[1]), cm = Math.max(1, ...cats.map(x => x[1]));
  const tp = {};
  for (const x of D.tx) if (counted(x) && x.at >= F && x.at < T) for (const l of x.lines) { const k = l.kind + l.ref; const o = tp[k] || (tp[k] = {name:l.name, kind:l.kind, ref:l.ref, q:0, s:0, p:0}); o.q += l.qty; o.s += l.qty * l.price; o.p += l.qty * (l.price - l.cost); }
  const top = Object.values(tp).sort((x, y) => y.p - x.p).slice(0, 8);
  const ex = EXP_CATS.map(c => [c, D.expenses.filter(e => e.cat === c && e.at >= F && e.at < T).reduce((s, e) => s + e.amount, 0)]).filter(x => x[1]).sort((x, y) => y[1] - x[1]), exm = Math.max(1, ...ex.map(x => x[1]));
  const cols = `grid-template-columns:repeat(${sl.length},minmax(0,1fr))`;
  return `<div class="head"><div><h1>${tr("Analytics")}</h1><p class="muted">${tr("Sales, profit and spending, all in one place.")}</p></div><button class="btn" type="button" data-a="csv" data-v="tx">${tr("Download (Excel)")}</button></div>
  <div class="seg" style="margin-bottom:14px">${[["month","This month"],["last","Last month"],["q","Last 3 months"],["year","This year"]].map(([k, l]) => `<button type="button" data-a="per" data-v="${k}" aria-pressed="${U.per === k}">${tr(l)}</button>`).join("")}</div>
  <div class="big">
    ${fig(tr("Net profit"), a.net, `<small>${tr("After all expenses")}</small>`, "hero" + (a.net < 0 ? " neg" : ""))}
    ${fig(tr("Sales"), a.sales, `<small class="muted">${tr("{0} receipts · average {1}", a.n, num(a.n ? a.sales / a.n : 0))}</small>`)}
    ${fig(tr("Sales profit"), a.gross, `<small class="up">${tr("Margin {0}%", a.sales ? Math.round(a.gross / a.sales * 100) : 0)}</small>`)}
    ${fig(tr("Expenses"), a.exp, `<small class="muted">${tr("Stock bought: {0}", num(a.buy))}</small>`)}
  </div>
  <section class="panel" style="margin-bottom:14px"><h2>${byMonth ? tr("Month by month") : tr("Day by day")}</h2><div class="key" style="margin-top:6px"><span><i style="background:var(--blue)"></i>${tr("Sales")}</span><span><i style="background:var(--green)"></i>${tr("Sales profit")}</span><span><i style="background:#f0a59c"></i>${tr("Expenses")}</span></div>
    <div class="bars" style="${cols}">${sl.map((x, i) => `<div class="bar" title="${x.l}: ${moneyT(x.sales)} / ${moneyT(x.gross)} / ${moneyT(x.e)}"><i class="s" style="height:${x.sales / mx * 100}%;animation-delay:${i * 15}ms"></i><i class="p" style="height:${Math.max(0, x.gross) / mx * 100}%;animation-delay:${i * 15 + 60}ms"></i>${x.e ? `<i class="e" style="height:${x.e / mx * 100}%;animation-delay:${i * 15 + 120}ms"></i>` : ""}</div>`).join("")}</div>
    <div class="bl" style="${cols}">${sl.map((x, i) => `<span>${byMonth || i % 3 === 0 ? x.l : ""}</span>`).join("")}</div></section>
  <div class="two" style="margin-bottom:14px">
    <section class="panel"><h2>${tr("Where sales come from")}</h2><div class="hb">${ch.map(([c, s]) => `<div class="r"><span>${tr({store:"Store", rep:"Representatives", online:"Online shop"}[c])}</span><b>${num(s.sales)}</b><div class="t"><i style="width:${s.sales / chm * 100}%"></i></div></div>`).join("")}</div></section>
    <section class="panel"><h2>${tr("Profit by category")}</h2><div class="hb">${cats.map(([c, v]) => `<div class="r"><span>${tr(c)}</span><b class="up">${num(v)}</b><div class="t"><i style="width:${Math.max(0, v) / cm * 100}%;background:var(--green)"></i></div></div>`).join("") || `<p class="muted">${tr("No sales in this period.")}</p>`}</div></section>
    <section class="panel"><h2>${tr("Most profitable")}</h2>${top.length ? `<div class="list">${top.map(x => `<div class="li">${thumb(x.kind, ref(x.kind, x.ref))}<div class="tx"><b><bdi>${esc(x.name)}</bdi></b><span class="note">${tr("{0} sold · {1}", x.q, moneyT(x.s))}</span></div><b class="up">+${num(x.p)}</b></div>`).join("")}</div>` : `<p class="muted">${tr("No sales in this period.")}</p>`}</section>
    <section class="panel"><h2>${tr("Where the money goes")}</h2><div class="hb">${ex.map(([c, v]) => `<div class="r"><span>${tr(c)}</span><b class="dn">${num(v)}</b><div class="t"><i style="width:${v / exm * 100}%;background:var(--red)"></i></div></div>`).join("") || `<p class="muted">${tr("No expenses in this period.")}</p>`}</div></section>
  </div>
  <section><h2 style="margin-bottom:10px">${tr("Representatives vs target")}</h2><div class="reps">${reps().map(u => { const v = stats(F, T, x => x.by === u.id && x.channel === "rep"); const months = Math.max(1, Math.round((T - F) / (30.4 * 864e5))); return `<div class="repcard rep">${ring(v.sales, u.target * months)}<div style="flex:1"><b>${esc(u.name)}</b><div class="muted">${tr("Sold {0}", moneyT(v.sales))}</div><div class="note">${tr("Target {0}", moneyT(u.target * months))} · ${tr("{0} receipts", v.n)} · <span class="up">${tr("Profit {0}", num(v.gross))}</span></div></div></div>`; }).join("")}</div></section>`;
}

function rTeam() {
  const staff = D.users.filter(u => isStaff(u)), rp = reps(), cust = D.users.filter(u => u.role === "doctor" || u.role === "student");
  const q = U.tq.trim().toLowerCase();
  const cl = cust.filter(u => !q || (u.name + " " + u.email).toLowerCase().includes(q));
  const row = u => `<button class="li" type="button" data-a="uedit" data-v="${u.id}"><span class="tb user">${esc(initials(u.name))}</span><div class="tx"><b>${esc(u.name)} ${u.on ? "" : `<span class="pill p-off">${tr("Off")}</span>`}</b><span class="note" dir="ltr" style="unicode-bidi:plaintext">${esc(u.email)}</span></div><span class="note">${roleName(u.role)}${u.role === "student" ? " " + u.stage : ""}</span></button>`;
  return `<div class="head"><div><h1>${tr("Team & targets")}</h1><p class="muted">${tr("Representatives, admins and customer accounts.")}</p></div><div class="row"><button class="btn pri" type="button" data-a="unew" data-v="rep">${I.plus}${tr("Add representative")}</button>${ME.role === "owner" ? `<button class="btn" type="button" data-a="unew" data-v="admin">${tr("Add admin")}</button>` : ""}</div></div>
  <h2 style="margin-bottom:10px">${tr("Representatives · {0}", fmtMonth(som()))}</h2>
  <div class="reps" style="margin-bottom:20px">${rp.map(u => `<button class="repcard rep" type="button" data-a="uedit" data-v="${u.id}" style="font:inherit;text-align:start;cursor:pointer;color:inherit">${ring(repMonth(u.id), u.target)}<div style="flex:1"><b>${esc(u.name)}${u.on ? "" : ` <span class="pill p-off">${tr("Off")}</span>`}</b><div class="muted">${tr("Sold {0}", moneyT(repMonth(u.id)))}</div><div class="note">${tr("Target {0}", moneyT(u.target))} · ${tr("Last month {0}", num(repMonth(u.id, addMonths(som(), -1))))}</div></div></button>`).join("") || `<p class="muted">${tr("No representatives yet.")}</p>`}</div>
  <div class="two"><section><h2 style="margin-bottom:10px">${tr("Owner & admins")}</h2><div class="list">${staff.map(row).join("")}</div></section>
  <section><h2 style="margin-bottom:10px">${tr("Customers · {0} doctors, {1} students", cust.filter(u => u.role === "doctor").length, cust.filter(u => u.role === "student").length)}</h2><input type="search" data-i="tq" value="${esc(U.tq)}" placeholder="${tr("Search name or email")}" style="margin-bottom:10px"><div class="list" id="cl">${cl.slice(0, 50).map(row).join("") || `<p class="muted" style="padding:14px">${tr("No results.")}</p>`}</div></section></div>`;
}
function userDlg(id, role) {
  const u = id ? user(id) : {id:"", name:"", email:"", phone:"", role, target:role === "rep" ? 1500000 : 0, on:true};
  const can = ME.role === "owner" || (u.role !== "owner" && u.role !== "admin") || u.id === ME.id;
  openDlg(`<form class="dlg" id="userF" data-id="${u.id}" data-role="${u.role}">${dhead(id ? esc(u.name) : u.role === "rep" ? tr("Add representative") : tr("Add admin"))}<div class="in">
    ${id ? `<p class="muted">${roleName(u.role)} · <span dir="ltr">${esc(u.email)}</span></p>` : ""}
    <label class="f">${tr("Full name")}<input type="text" name="name" value="${esc(u.name)}" ${can ? "" : "disabled"}></label>
    ${id ? "" : `<label class="f">${tr("Email")}<input type="email" name="email" dir="ltr"></label>`}
    <label class="f">${tr("Mobile number")}<input type="tel" name="phone" value="${esc(u.phone)}" ${can ? "" : "disabled"}></label>
    ${u.role === "rep" ? `<label class="f">${tr("Monthly target (IQD)")}<input type="number" inputmode="numeric" name="target" value="${u.target}" step="50000" min="0"></label>` : ""}
    ${can ? `<label class="f">${id ? tr("New password (leave empty to keep)") : tr("Password")}<input type="text" name="pw" autocomplete="off" dir="ltr" placeholder="${id ? "" : tr("At least 6 characters")}"></label>` : ""}
    ${id && u.role !== "owner" && can ? `<label class="ck"><input type="checkbox" name="on" ${u.on ? "checked" : ""}> ${tr("Account is active")}</label>` : ""}</div>
    <footer>${can ? `<button class="btn pri" type="button" data-a="usave">${tr("Save")}</button>` : `<p class="muted">${tr("Only the owner can change this account.")}</p>`}</footer></form>`);
}

function rContent() {
  const pend = D.posts.filter(p => p.status === "pending").length, rep = D.posts.filter(p => p.reports > 0 && p.status === "approved").length;
  const tabs = [["packs", tr("Student packages")], ["courses", tr("Courses")], ["posts", tr("Community") + (pend + rep ? ` (${pend + rep})` : "")]];
  let body = "";
  if (U.ctab === "packs") body = `<div class="row" style="justify-content:space-between;margin-bottom:10px"><p class="muted">${tr("Each stage sees only its own packages.")}</p><button class="btn pri sm" type="button" data-a="kedit" data-v="">${tr("+ New package")}</button></div>
    <div class="list">${D.packages.slice().sort((a, b) => a.stage - b.stage).map(p => `<button class="li" type="button" data-a="kedit" data-v="${p.id}">${thumb("pack")}<div class="tx"><b><bdi>${esc(p.name)}</bdi></b><span class="note">${tr("Stage {0}", p.stage)} · ${tr("{0} items", packCount(p))}${p.on ? "" : " · " + tr("Hidden")}</span></div><div class="end"><b>${money(p.price)}</b><div class="note up">${tr("Profit {0}", num(p.price - packCost(p)))}</div></div></button>`).join("")}</div>`;
  else if (U.ctab === "courses") body = `<div class="row" style="justify-content:space-between;margin-bottom:10px"><p class="muted">${tr("Doctors see doctor courses. Students see student courses for their stage.")}</p><button class="btn pri sm" type="button" data-a="cedit" data-v="">${tr("+ New course")}</button></div>
    <div class="list">${D.courses.map(c => `<button class="li" type="button" data-a="cedit" data-v="${c.id}">${thumb("course")}<div class="tx"><b><bdi>${esc(c.title)}</bdi></b><span class="note">${c.aud === "doctor" ? tr("Doctors") : c.stage ? tr("Students · Stage {0}", c.stage) : tr("All students")}${c.on ? "" : " · " + tr("Hidden")}</span></div><div class="end"><b>${c.price ? money(c.price) : tr("Free")}</b></div></button>`).join("")}</div>`;
  else {
    const ps = D.posts.filter(p => p.status === "pending" || p.reports > 0 && p.status === "approved");
    const live = D.posts.filter(p => p.status === "approved" && !p.reports).sort((a, b) => b.at - a.at).slice(0, 12);
    const row = (p, acts) => `<article class="post"><div><span class="pill ${p.room === "student" ? "p-approved" : "p-done"}">${p.room === "student" ? tr("Students") : tr("Doctors")}</span> <b dir="auto">${esc(p.author)}</b> <span class="muted">· ${fmtTime(p.at)}${p.reports ? " · " + tr("Reported {0}×", p.reports) : ""}</span></div><p class="txt" dir="auto">${esc(p.text)}</p><div class="row">${acts}</div></article>`;
    body = `<div class="stack" style="max-width:760px"><h2>${tr("Needs your decision")}</h2>${ps.length ? ps.map(p => row(p, p.status === "pending" ? `<button class="btn go sm" type="button" data-a="pset" data-v="${p.id}|approved">${tr("Approve")}</button><button class="btn no sm" type="button" data-a="pset" data-v="${p.id}|hidden">${tr("Decline")}</button>` : `<button class="btn no sm" type="button" data-a="pset" data-v="${p.id}|hidden">${tr("Hide post")}</button><button class="btn sm" type="button" data-a="pkeep" data-v="${p.id}">${tr("Keep it")}</button>`)).join("") : `<p class="muted">${tr("Nothing waiting.")}</p>`}
      <h2 style="margin-top:8px">${tr("Live posts")}</h2>${live.map(p => row(p, `<button class="btn no sm" type="button" data-a="pset" data-v="${p.id}|hidden">${tr("Hide")}</button>`)).join("") || `<p class="muted">${tr("No posts yet")}</p>`}</div>`;
  }
  return `<div class="head"><div><h1>${tr("Content")}</h1><p class="muted">${tr("What students and doctors see in the app.")}</p></div><a class="btn" href="#shop">${I.shop}${tr("See the store")}</a></div>
  <div class="seg" style="margin-bottom:14px">${tabs.map(([k, l]) => `<button type="button" data-a="ctab" data-v="${k}" aria-pressed="${U.ctab === k}">${l}</button>`).join("")}</div>${body}`;
}
let PD = null;
function packDlg(id) {
  if (id !== undefined) { const p = id ? pack(id) : null; PD = p ? JSON.parse(JSON.stringify(p)) : {id:"", name:"", stage:1, price:0, desc:"", on:true, items:[[D.products[0].id, 1]]}; }
  const opts = sel => D.products.map(x => `<option value="${x.id}" ${x.id === sel ? "selected" : ""}>${esc(x.name)}</option>`).join("");
  openDlg(`<form class="dlg" id="packF">${dhead(PD.id ? tr("Edit package") : tr("New package"))}<div class="in">
    <label class="f">${tr("Name")}<input type="text" data-i="pd" data-k="name" value="${esc(PD.name)}"></label>
    <label class="f">${tr("Stage")}<select data-i="pdst">${STAGES.map(s => `<option value="${s}" ${PD.stage === s ? "selected" : ""}>${tr("Stage {0}", s)}</option>`).join("")}</select></label>
    <label class="f">${tr("Price (IQD)")}<input type="number" inputmode="numeric" data-i="pd" data-k="price" value="${PD.price || ""}" min="0" step="500"></label>
    <label class="f">${tr("Short description")}<input type="text" data-i="pd" data-k="desc" value="${esc(PD.desc)}"></label>
    <h3>${tr("Contents")}</h3>
    ${PD.items.map(([pid, q], i) => `<div class="pick" style="margin:0"><select data-i="pdl" data-n="${i}" data-k="0" aria-label="${tr("Item")}">${opts(pid)}</select><input type="number" inputmode="numeric" min="1" data-i="pdl" data-n="${i}" data-k="1" value="${q}" style="width:76px;flex:none" aria-label="${tr("Quantity")}"><button class="x" type="button" data-a="pdrm" data-v="${i}" aria-label="${tr("Remove")}">×</button></div>`).join("")}
    <button class="btn" type="button" data-a="pdadd">${tr("+ Add an item")}</button>
    <p class="panel note" id="pdsum">${pdSum()}</p>
    <label class="ck"><input type="checkbox" data-i="pdon" ${PD.on ? "checked" : ""}> ${tr("Show to students")}</label></div>
    <footer>${PD.id ? `<button class="btn no" type="button" data-a="pdel">${tr("Delete")}</button>` : ""}<button class="btn pri" type="button" data-a="psave">${tr("Save")}</button></footer></form>`);
}
const pdSum = () => tr("Items at shop prices {0} · cost {1} · profit per package {2}", moneyT(packValue(PD)), moneyT(packCost(PD)), moneyT((+PD.price || 0) - packCost(PD)));
function courseDlg(id) {
  const c = id ? course(id) : {id:"", title:"", aud:"doctor", stage:0, price:0, cost:0, url:"", desc:"", on:true};
  openDlg(`<form class="dlg" id="courseF" data-id="${c.id}">${dhead(id ? tr("Edit course") : tr("New course"))}<div class="in">
    <label class="f">${tr("Title")}<input type="text" name="title" value="${esc(c.title)}"></label>
    <label class="f">${tr("Who is it for")}<select name="aud"><option value="doctor:0" ${c.aud === "doctor" ? "selected" : ""}>${tr("Doctors")}</option><option value="student:0" ${c.aud === "student" && !c.stage ? "selected" : ""}>${tr("All students")}</option>${STAGES.map(s => `<option value="student:${s}" ${c.aud === "student" && c.stage === s ? "selected" : ""}>${tr("Students · Stage {0}", s)}</option>`).join("")}</select></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Price (IQD, 0 = free)")}<input type="number" inputmode="numeric" name="price" value="${c.price}" min="0" step="500"></label><label class="f">${tr("Cost per student (IQD)")}<input type="number" inputmode="numeric" name="cost" value="${c.cost || 0}" min="0" step="500"></label></div>
    <label class="f">${tr("Video or group link")}<input type="url" name="url" value="${esc(c.url)}" placeholder="https://" dir="ltr"></label>
    <label class="f">${tr("Short description")}<textarea name="desc">${esc(c.desc)}</textarea></label>
    <label class="ck"><input type="checkbox" name="on" ${c.on ? "checked" : ""}> ${tr("Show in the app")}</label></div>
    <footer>${c.id ? `<button class="btn no" type="button" data-a="cdel" data-v="${c.id}">${tr("Delete")}</button>` : ""}<button class="btn pri" type="button" data-a="csave">${tr("Save")}</button></footer></form>`);
}

function rSettings() {
  return `<div class="head"><div><h1>${tr("Settings")}</h1><p class="muted">${tr("Data in this app is saved on this phone. Download a backup every week.")}</p></div></div>
  <div class="two"><section class="stack"><div class="list">
    <button class="li" type="button" data-a="csv" data-v="tx"><div class="tx"><b>${tr("Download all receipts (Excel)")}</b></div><span>↓</span></button>
    <button class="li" type="button" data-a="csv" data-v="exp"><div class="tx"><b>${tr("Download expenses (Excel)")}</b></div><span>↓</span></button>
    <button class="li" type="button" data-a="csv" data-v="stock"><div class="tx"><b>${tr("Download stock list (Excel)")}</b></div><span>↓</span></button>
    <button class="li" type="button" data-a="json"><div class="tx"><b>${tr("Download full backup")}</b></div><span>↓</span></button>
    <label class="li" style="cursor:pointer;position:relative"><div class="tx"><b>${tr("Restore from a backup file")}</b></div><span>↑</span><input type="file" accept=".json,application/json" data-i="restore" class="vh"></label>
    <button class="li" type="button" data-a="mypw"><div class="tx"><b>${tr("Change my password")}</b></div><span>›</span></button></div></section>
  ${ME.role === "owner" ? `<section class="panel stack"><h2>${tr("Start using it for real")}</h2><p>${tr("Start fresh deletes every receipt, order, expense and post, and sets all stock to 0. Products, prices, packages, courses and accounts stay. Then record your stock with Buy stock.")}</p>
    <div class="row"><button class="btn no" type="button" data-a="fresh">${tr("Start fresh")}</button><button class="btn" type="button" data-a="resample">${tr("Load sample data again")}</button></div></section>` : ""}</div>`;
}

/* ---------- Representative ---------- */
function repHome() {
  const v = repMonth(ME.id), t = ME.target, left = Math.max(0, t - v);
  const m = som(), dleft = Math.max(1, Math.ceil((addMonths(m, 1) - Date.now()) / 864e5));
  const mine = D.tx.filter(x => x.by === ME.id && x.channel === "rep" && x.at >= m.getTime());
  const unpaid = D.tx.filter(x => x.by === ME.id && x.channel === "rep" && COUNTS.has(x.status) && !x.paid);
  const hist = [3, 2, 1].map(i => addMonths(m, -i)).map(x => [x, repMonth(ME.id, x)]);
  const hm = Math.max(1, t, ...hist.map(x => x[1]));
  return `<div class="head"><div><h1>${greet()}, ${esc(ME.name.split(" ")[0])}</h1><p class="muted">${fmtMonth(m)}</p></div><a class="btn go" href="#rep/new">${I.plus}${tr("New receipt")}</a></div>
  <section class="panel" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin-bottom:14px">${ring(v, t, true)}<div style="flex:1;min-width:180px"><span class="muted" style="font-weight:700">${tr("Sold this month")}</span><div style="font-size:32px;font-weight:800;line-height:1.1"><span data-count="${v}">${num(v)}</span> <small style="font-size:14px">${tr("IQD")}</small></div>
    <div class="note" style="margin-top:4px">${tr("Target {0}", moneyT(t))}</div><div style="margin-top:8px;font-weight:700">${left ? tr("{0} to go · about {1} a day for {2} days", moneyT(left), num(left / dleft), dleft) : `<span class="up">🎉 ${tr("Target reached. Great work!")}</span>`}</div></div></section>
  <div class="big">
    <div class="fig"><span>${tr("Receipts this month")}</span><b>${mine.filter(x => COUNTS.has(x.status)).length}</b></div>
    ${fig(tr("Not paid yet"), unpaid.reduce((s, x) => s + x.total, 0), `<small class="muted">${tr("{0} receipts to collect", unpaid.length)}</small>`)}
  </div>
  <section class="panel"><h2>${tr("Last months")}</h2><div class="hb" style="margin-top:8px">${hist.map(([x, s]) => `<div class="r"><span>${fmtMonth(x)}</span><b>${num(s)}</b><div class="t"><i style="width:${s / hm * 100}%;background:${t && s >= t ? "var(--green)" : "var(--blue)"}"></i></div></div>`).join("")}</div></section>`;
}
function repList() {
  const mine = D.tx.filter(x => x.by === ME.id && x.channel === "rep");
  return `<div class="head"><div><h1>${tr("My receipts")}</h1><p class="muted">${tr("Tap a receipt to print it for the clinic.")}</p></div></div>${mine.length ? `<div class="list">${mine.slice(0, 80).map(txRow).join("")}</div>` : `<div class="empty"><h3>${tr("No receipts yet")}</h3><a class="btn go" href="#rep/new" style="margin-top:10px">${tr("New receipt")}</a></div>`}`;
}

/* ---------- Dialogs for customers ---------- */
function prodDlg(id) {
  const p = prod(id); if (!p) return; const st = Math.max(0, p.stock);
  openDlg(`<div class="dlg">${dhead(`<bdi>${esc(p.name)}</bdi>`)}<div class="in"><img src="${esc(p.img)}" alt="" style="width:100%;max-height:320px;object-fit:contain;background:#fff;border-radius:14px"><span class="note">${tr(p.cat)}</span>${p.desc ? `<p>${esc(p.desc)}</p>` : ""}<div class="tot g"><span>${tr("Price")}</span><span>${money(p.price)}</span></div><p class="note">${st ? (st <= 3 ? tr("Only {0} left", st) : tr("In stock")) : tr("Out of stock")}</p></div>
  <footer><button class="btn pri" type="button" data-a="cadd" data-v="item:${p.id}" ${st ? "" : "disabled"}>${tr("Add to cart")}</button></footer></div>`);
}
function kitDlg(id) {
  const p = pack(id); if (!p) return; const v = packValue(p), a = avail("pack", id);
  openDlg(`<div class="dlg">${dhead(`<bdi>${esc(p.name)}</bdi>`)}<div class="in"><div class="list">${p.items.map(([i, q]) => { const x = prod(i); return x ? `<div class="li">${thumb("item", x)}<div class="tx"><b><bdi>${esc(x.name)}</bdi></b><span class="note">${moneyT(x.price)}</span></div><b>× ${q}</b></div>` : ""; }).join("")}</div>
  <div class="tot"><span>${tr("Bought one by one")}</span><s>${moneyT(v)}</s></div><div class="tot g"><span>${tr("Package price")}</span><span>${money(p.price)}</span></div>${v > p.price ? `<div class="tot up"><b>${tr("You save")}</b><b>${moneyT(v - p.price)}</b></div>` : ""}</div>
  <footer><button class="btn pri" type="button" data-a="cadd" data-v="pack:${id}" ${a ? "" : "disabled"}>${a ? tr("Add package") : tr("Sold out")}</button></footer></div>`);
}
function cartDlg() {
  const lines = cartLines();
  if (!lines.length) return openDlg(`<div class="dlg">${dhead(tr("Your cart"))}<div class="in"><div class="empty"><h3>${tr("Your cart is empty")}</h3><p>${tr("Add items from the shop.")}</p></div></div></div>`);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  openDlg(`<div class="dlg">${dhead(tr("Your cart"))}<div class="in"><div class="list">${lines.map((l, i) => `<div class="li">${thumb(l.kind, l.r)}<div class="tx"><b><bdi>${esc(l.name)}</bdi></b><span class="note">${moneyT(l.qty * l.price)}</span></div><div class="qty"><button type="button" data-a="cq" data-v="${i}:-1" aria-label="${tr("One less")}">−</button><span>${l.qty}</span><button type="button" data-a="cq" data-v="${i}:1" aria-label="${tr("One more")}">+</button></div></div>`).join("")}</div>
    <div class="tot g"><span>${tr("Total")}</span><span>${money(total)}</span></div><p class="note">${tr("Any delivery fee is added when Vertex Dental approves the order.")}</p>
    <div class="seg">${["delivery","pickup"].map(m => `<button type="button" data-a="cmeth" data-v="${m}" aria-pressed="${CF.method === m}">${m === "delivery" ? tr("Delivery") : tr("Pickup from store")}</button>`).join("")}</div>
    ${CF.method === "delivery" ? `<label class="f">${tr("City and address")}<input type="text" data-i="cf" data-k="address" value="${esc(CF.address)}" placeholder="${tr("Baghdad, Al-Mansour, near…")}"></label>` : ""}
    <label class="f">${tr("Mobile number")}<input type="tel" data-i="cf" data-k="phone" value="${esc(CF.phone ?? ME.phone)}" inputmode="tel"></label>
    <label class="f">${tr("Note (optional)")}<input type="text" data-i="cf" data-k="note" value="${esc(CF.note)}"></label></div>
    <footer><button class="btn pri" type="button" data-a="send">${tr("Send order · {0}", moneyT(total))}</button></footer></div>`);
}
function menuDlg() {
  const staff = isStaff(ME);
  openDlg(`<div class="dlg menu">${dhead(esc(ME.name))}<div class="in"><p class="muted">${roleName(ME.role)}${ME.role === "student" ? " · " + tr("Stage {0}", ME.stage) : ""} · <span dir="ltr">${esc(ME.email)}</span></p>
    <div class="list">
      ${staff ? `<a class="li" href="#room/dash" data-a="close">${I.dash}<div class="tx"><b>${tr("Control room")}</b></div></a><a class="li" href="#shop" data-a="close">${I.shop}<div class="tx"><b>${tr("See the store")}</b></div></a>` : ""}
      ${ME.role === "student" ? `<div class="li">${I.stage}<div class="tx"><b>${tr("My stage")}</b></div><select data-i="mystage" style="width:90px">${STAGES.map(s => `<option value="${s}" ${ME.stage === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>` : ""}
      <button class="li" type="button" data-a="lang">${I.community}<div class="tx"><b>${lang === "ar" ? "English" : "العربية"}</b></div></button>
      <button class="li" type="button" data-a="mypw">${I.settings}<div class="tx"><b>${tr("Change my password")}</b></div></button>
      <button class="li" type="button" data-a="out" style="color:var(--red)">${I.home}<div class="tx"><b>${tr("Sign out")}</b></div></button>
    </div></div></div>`);
}
function pwDlg() {
  openDlg(`<form class="dlg" id="pwF">${dhead(tr("Change my password"))}<div class="in"><label class="f">${tr("Current password")}<input type="password" name="old" autocomplete="current-password" dir="ltr"></label><label class="f">${tr("New password")}<input type="password" name="pw" autocomplete="new-password" dir="ltr"></label></div><footer><button class="btn pri" type="button" data-a="pwsave">${tr("Save")}</button></footer></form>`);
}

/* ---------- Files ---------- */
function download(name, text, type) { const url = URL.createObjectURL(new Blob([text], {type})); const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); }
const csvCell = v => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const csv = rows => "﻿" + rows.map(r => r.map(csvCell).join(",")).join("\n");
const stamp = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const isoT = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
function shrink(file) {
  return new Promise((ok, no) => { const fr = new FileReader(); fr.onerror = no; fr.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => { const k = Math.min(1, 480 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL("image/jpeg", 0.82)); }; im.src = fr.result; }; fr.readAsDataURL(file); });
}

/* ---------- Actions ---------- */
const A = {
  close: closeDlg,
  lang() { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("vd-lang", lang); } catch {} applyLang(); closeDlg(); render(); },
  atab(v) { U.tab = v; U.err = ""; render(); },
  who(v) { U.who = v; render(); },
  ustage(v) { U.stage = +v; render(); },
  menu: menuDlg,
  out() { signOut(); U.who = "doctor"; U.tab = "in"; U.err = ""; CART = []; closeDlg(); location.hash = ""; render(); },
  mypw: pwDlg,
  async pwsave() { const f = $("#pwF"); if (await sha(ME.salt + ":" + f.elements.old.value) !== ME.hash) return toast(tr("Current password is wrong.")); if (f.elements.pw.value.length < 6) return toast(tr("Password needs at least 6 characters.")); await setPassword(ME, f.elements.pw.value); closeDlg(); toast(tr("Password changed")); },
  cat(v) { U.cat = v; render(); },
  pview: v => prodDlg(v),
  kview: v => kitDlg(v),
  sstage(v) { U.sstage = +v; render(); },
  croom(v) { U.croom = v; render(); },
  cart: cartDlg,
  cadd(v) {
    const [k, id] = v.split(":"), c = CART.find(x => x.kind === k && x.ref === id);
    const trial = CART.map(x => ({...x})); const t = trial.find(x => x.kind === k && x.ref === id); if (t) t.qty++; else trial.push({kind:k, ref:id, qty:1});
    const s = shortage(trial); if (s) return toast(s);
    if (c) c.qty++; else CART.push({kind:k, ref:id, qty:1});
    saveCart(); toast(`${tr("Added")} · ${refName(k, ref(k, id))}`); closeDlg(); render();
  },
  cq(v) { const [i, d] = v.split(":").map(Number), c = CART[i]; if (!c) return; if (d > 0) { const tr2 = CART.map(x => ({...x})); tr2[i].qty++; const s = shortage(tr2); if (s) return toast(s); } c.qty += d; if (c.qty <= 0) CART.splice(i, 1); saveCart(); cartDlg(); render(); },
  cmeth(v) { CF.method = v; cartDlg(); },
  send() {
    const lines = cartLines(); if (!lines.length) return;
    const phone = normPhone(CF.phone ?? ME.phone); if (!phone) return toast(tr("Enter a mobile number, such as 0770 123 4567."));
    if (CF.method === "delivery" && CF.address.trim().length < 4) return toast(tr("Enter your city and address."));
    const s = shortage(lines); if (s) return toast(s);
    const t = finalize({id:next("O"), type:"sale", channel:"online", by:ME.id, at:Date.now(), lines:lines.map(mkLine), party:ME.name, phone, address:CF.method === "delivery" ? CF.address.trim() : tr("Pickup from store"), note:CF.note.trim(), fee:0, paid:false, status:"pending"});
    D.tx.unshift(t); if (!ME.phone) ME.phone = phone; save(); CART = []; saveCart(); CF.note = "";
    openDlg(`<div class="dlg">${dhead(tr("Order sent"))}<div class="in" style="text-align:center;padding:28px 18px"><div style="font-size:46px;line-height:1;color:var(--green)">✓</div><h2 dir="ltr">${t.id}</h2><p class="muted">${tr("Thank you. Vertex Dental will review your order and confirm it soon.")}</p></div><footer><a class="btn pri" href="#orders" data-a="close">${tr("Track my order")}</a></footer></div>`);
    render();
  },
  like(v) { const p = D.posts.find(x => x.id === v); if (!p) return; const i = p.likes.indexOf(ME.id); if (i >= 0) p.likes.splice(i, 1); else p.likes.push(ME.id); save(); render(); },
  cmt(v) { U.openCmt = U.openCmt === v ? null : v; render(); },
  report(v) { const p = D.posts.find(x => x.id === v); if (!p) return; p.reports = (p.reports || 0) + 1; save(); toast(tr("Thanks. Vertex Dental will review this post.")); },
  // control room
  per(v) { U.per = v; render(); },
  of(v) { U.of = v; render(); },
  rf(v) { U.rf = v; U.rn = 50; render(); },
  more() { U.rn += 50; render(); },
  em(v) { U.em = +v; render(); },
  ctab(v) { U.ctab = v; render(); },
  rc: v => rcDlg(v),
  print() { window.print(); },
  paid(v) { const t = D.tx.find(x => x.id === v); if (!t) return; t.paid = !t.paid; save(); rcDlg(v); render(); },
  cancel(v, b) { if (!arm(b)) return; const t = D.tx.find(x => x.id === v); if (!t) return; setStatus(t, "cancelled"); save(); toast(tr("Receipt cancelled. Stock returned.")); rcDlg(v); render(); },
  adv(v) {
    const t = D.tx.find(x => x.id === v); if (!t || !NEXT[t.status]) return;
    const nx = FLOW[FLOW.indexOf(t.status) + 1];
    if (t.status === "pending") { const s = shortage(t.lines); if (s) return toast(s); }
    setStatus(t, nx); if (nx === "delivered") t.paid = true; save(); toast(tr(FLOW_L[nx])); render();
  },
  rej(v, b) { if (!arm(b)) return; const t = D.tx.find(x => x.id === v); if (!t) return; setStatus(t, "rejected"); save(); render(); },
  restock(v) { const p = prod(v); if (!p) return; if (!D2.buy.lines.some(l => l.ref === v)) D2.buy.lines.push({kind:"item", ref:v, qty:20, price:p.cost}); location.hash = "#room/buy"; },
  dadd(v) { const [m, k, id] = v.split("|"), d = D2[m], r = ref(k, id); if (!r) return; const ex = d.lines.find(l => l.kind === k && l.ref === id); if (ex) ex.qty++; else d.lines.push({kind:k, ref:id, qty:1, price:m === "sell" ? r.price : r.cost}); if (m === "sell") { const s = shortage(d.lines); if (s) toast(s); } $("#dlines").innerHTML = draftLines(m); updDraft(m); const q = document.querySelector('[data-i="dq"]'); if (q && q.value) { q.value = ""; $("#dres").innerHTML = draftResults(m, ""); } },
  ddel(v) { const [m, i] = v.split("|"); D2[m].lines.splice(+i, 1); $("#dlines").innerHTML = draftLines(m); updDraft(m); },
  dqty(v) { const [m, i, d] = v.split("|"), l = D2[m].lines[+i]; if (!l) return; l.qty = Math.max(1, l.qty + +d); if (+d > 0) { const s = shortage(D2[m].lines); if (s) { l.qty--; toast(s); } } $("#dlines").innerHTML = draftLines(m); updDraft(m); },
  dsave(m) {
    const d = D2[m]; if (!d.lines.length) return;
    let t;
    if (m === "sell") { const s = shortage(d.lines); if (s) return toast(s); t = finalize({id:next("S"), type:"sale", channel:ME.role === "rep" ? "rep" : "store", by:ME.id, at:Date.now(), lines:d.lines.map(mkLine), party:d.party.trim(), phone:d.phone.trim(), paid:d.paid, status:"done"}); }
    else t = finalize({id:next("B"), type:"buy", channel:"supplier", by:ME.id, at:Date.now(), lines:d.lines.filter(l => l.qty > 0).map(l => { const x = prod(l.ref); return {kind:"item", ref:l.ref, name:x.name, qty:l.qty, price:+l.price || 0, cost:+l.price || 0}; }), party:d.party.trim(), phone:"", paid:d.paid, status:"done"});
    moveStock(t, 1); D.tx.unshift(t); save(); D2[m] = {lines:[], party:"", phone:"", paid:true};
    render(); rcDlg(t.id); toast(tr("Receipt {0} saved", t.id));
  },
  inew() { itemDlg(""); },
  iedit(v) { itemDlg(v); },
  isave() {
    const f = $("#itemF"), g = n => f.elements[n];
    const name = g("name").value.trim(), price = +g("price").value || 0;
    if (!name || !price) return toast(tr("Enter a name and a price."));
    let p = f.dataset.id ? prod(f.dataset.id) : null;
    if (!p) { const n = D.products.reduce((m, x) => Math.max(m, +x.id.slice(1) || 0), 0) + 1; p = {id:"i" + n, img:"img/logo.jpg", desc:""}; D.products.push(p); }
    Object.assign(p, {name, cat:g("cat").value, price, cost:+g("cost").value || costOf(price), stock:Math.round(+g("stock").value || 0), on:g("on").checked});
    if (PHOTO) p.img = PHOTO;
    if (save()) { closeDlg(); toast(tr("Saved")); render(); }
  },
  expnew() { expDlg(""); },
  expedit(v) { expDlg(v); },
  expsave() {
    const f = $("#expF"), g = n => f.elements[n], amount = Math.round(+g("amount").value || 0);
    if (!amount) return toast(tr("Enter the amount."));
    const [y, mo, dd] = (g("date").value || "").split("-").map(Number); const at = y ? new Date(y, mo - 1, dd, 12).getTime() : Date.now();
    const o = {at, cat:g("cat").value, amount, note:g("note").value.trim()};
    if (f.dataset.id) Object.assign(D.expenses.find(x => x.id === f.dataset.id), o); else D.expenses.push({id:uid("e"), by:ME.id, ...o});
    save(); closeDlg(); toast(tr("Expense saved")); render();
  },
  expdel(v, b) { if (!arm(b)) return; D.expenses = D.expenses.filter(x => x.id !== v); save(); closeDlg(); toast(tr("Deleted")); render(); },
  unew(v) { userDlg("", v); },
  uedit(v) { userDlg(v); },
  async usave() {
    const f = $("#userF"), g = n => f.elements[n];
    if (f.dataset.id) {
      const u = user(f.dataset.id);
      if (g("name") && !g("name").disabled) u.name = g("name").value.trim() || u.name;
      if (g("phone") && !g("phone").disabled) u.phone = g("phone").value.trim();
      if (g("target")) u.target = Math.round(+g("target").value || 0);
      if (g("on")) u.on = g("on").checked;
      const pw = g("pw") ? g("pw").value : "";
      if (pw) { if (pw.length < 6) return toast(tr("Password needs at least 6 characters.")); await setPassword(u, pw); }
      save();
    } else {
      const [, err] = await createUser({name:g("name").value, email:g("email").value, phone:g("phone").value, pw:g("pw").value, role:f.dataset.role, target:g("target") ? g("target").value : 0});
      if (err) return toast(err);
    }
    closeDlg(); toast(tr("Saved")); render();
  },
  kedit(v) { packDlg(v || ""); },
  pdadd() { PD.items.push([D.products[0].id, 1]); packDlg(); },
  pdrm(v) { PD.items.splice(+v, 1); packDlg(); },
  psave() {
    PD.items = PD.items.filter(([i, q]) => prod(i) && q > 0);
    if (!PD.name.trim() || !(+PD.price > 0) || !PD.items.length) return toast(tr("Add a name, a price and at least one item."));
    const o = {...PD, name:PD.name.trim(), price:+PD.price};
    if (o.id) Object.assign(pack(o.id), o); else { o.id = uid("k"); D.packages.push(o); }
    save(); closeDlg(); toast(tr("Saved")); render();
  },
  pdel(v, b) { if (!arm(b)) return; D.packages = D.packages.filter(p => p.id !== PD.id); save(); closeDlg(); toast(tr("Deleted")); render(); },
  cedit(v) { courseDlg(v); },
  csave() {
    const f = $("#courseF"), g = n => f.elements[n], title = g("title").value.trim();
    if (!title) return toast(tr("Add a title."));
    const url = g("url").value.trim(); if (url && !okUrl(url)) return toast(tr("Use a link that starts with https://"));
    const [aud, st] = g("aud").value.split(":");
    const o = {title, aud, stage:+st, price:Math.round(+g("price").value || 0), cost:Math.round(+g("cost").value || 0), url, desc:g("desc").value.trim(), on:g("on").checked};
    if (f.dataset.id) Object.assign(course(f.dataset.id), o); else D.courses.push({id:uid("c"), ...o});
    save(); closeDlg(); toast(tr("Saved")); render();
  },
  cdel(v, b) { if (!arm(b)) return; D.courses = D.courses.filter(c => c.id !== v); save(); closeDlg(); toast(tr("Deleted")); render(); },
  pset(v) { const [id, st] = v.split("|"), p = D.posts.find(x => x.id === id); if (!p) return; p.status = st; if (st === "approved") p.reports = 0; save(); toast(st === "approved" ? tr("Post approved") : tr("Post hidden")); render(); },
  pkeep(v) { const p = D.posts.find(x => x.id === v); if (p) { p.reports = 0; save(); render(); } },
  csv(v) {
    if (v === "stock") return download(`vertex-stock-${stamp()}.csv`, csv([["Item","Category","Stock","Cost","Price","Stock value"], ...D.products.map(p => [p.name, p.cat, p.stock, p.cost, p.price, Math.max(0, p.stock) * p.cost])]), "text/csv");
    if (v === "exp") return download(`vertex-expenses-${stamp()}.csv`, csv([["Date","Type","Amount","Note"], ...D.expenses.slice().sort((a, b) => a.at - b.at).map(e => [isoT(e.at), e.cat, e.amount, e.note])]), "text/csv");
    const rows = [["Receipt","Date","Type","Channel","Representative","Status","Customer/Supplier","Paid","Item","Qty","Unit price","Unit cost","Line total","Line profit"]];
    for (const t of D.tx.slice().reverse()) for (const l of t.lines) rows.push([t.id, isoT(t.at), t.type, t.channel, t.channel === "rep" ? (user(t.by) || {}).name : "", t.status, t.party, t.paid ? "yes" : "no", l.name, l.qty, l.price, l.cost, l.qty * l.price, t.type === "sale" ? l.qty * (l.price - l.cost) : ""]);
    download(`vertex-receipts-${stamp()}.csv`, csv(rows), "text/csv");
  },
  json() { download(`vertex-backup-${stamp()}.json`, JSON.stringify(D), "application/json"); },
  fresh(v, b) { if (!arm(b)) return; D.tx = []; D.expenses = []; D.posts = []; D.seq = {S:0, B:0, O:0}; D.sample = false; D.products.forEach(p => { p.stock = 0; }); D.users = D.users.filter(u => !u.id.startsWith("u-c")); save(); toast(tr("Done. Everything starts from zero.")); render(); },
  resample(v, b) { if (!arm(b)) return; const keep = D.users.filter(u => !STAFF.some(s => s.id === u.id) && !u.id.startsWith("u-c")); D = sample(); D.users.push(...keep); ME = user(ME.id) || ME; save(); toast(tr("Sample data loaded")); render(); }
};

const IN = {
  q(e) { U.q = e.value; $("#sgrid").innerHTML = itemCards(); },
  stq(e) { U.stq = e.value; $("#stl").innerHTML = stockRows(); },
  tq(e) { U.tq = e.value; render(); },
  cf(e) { CF[e.dataset.k] = e.value; },
  dq(e) { $("#dres").innerHTML = draftResults(e.dataset.m, e.value); },
  dset(e) { D2[e.dataset.m][e.dataset.k] = e.value; },
  dpaid(e) { D2[e.dataset.m].paid = e.checked; },
  dline(e) { const m = e.dataset.m, l = D2[m].lines[+e.dataset.n]; if (!l) return; l[e.dataset.k] = Math.max(0, Math.round(+e.value || 0)); updDraft(m); },
  ofee(e) { const t = D.tx.find(x => x.id === e.dataset.v); if (t) { t.fee = Math.max(0, Math.round(+e.value || 0)); save(); } },
  omsg(e) { const t = D.tx.find(x => x.id === e.dataset.v); if (t) { t.msg = e.value; save(); } },
  pd(e) { PD[e.dataset.k] = e.dataset.k === "price" ? +e.value || 0 : e.value; $("#pdsum").textContent = pdSum(); },
  pdl(e) { const r = PD.items[+e.dataset.n]; if (!r) return; r[+e.dataset.k] = e.dataset.k === "1" ? Math.max(1, Math.round(+e.value || 1)) : e.value; $("#pdsum").textContent = pdSum(); },
  pdst(e) { PD.stage = +e.value; },
  pdon(e) { PD.on = e.checked; },
  mystage(e) { ME.stage = +e.value; U.sstage = 0; save(); render(); },
  async photo(e) { const f = e.files && e.files[0]; if (!f) return; if (f.size > 8e6) return toast(tr("Choose a photo under 8 MB.")); try { PHOTO = await shrink(f); const p = $("#iprev"); p.src = PHOTO; p.hidden = false; } catch { toast(tr("That photo could not be read.")); } },
  restore(e) { const f = e.files && e.files[0]; if (!f) return; f.text().then(t => { const j = JSON.parse(t); if (!j || j.v !== 3 || !Array.isArray(j.tx)) throw 0; D = j; ME = user(ME.id) || ME; save(); toast(tr("Backup restored")); render(); }).catch(() => toast(tr("That file is not a Vertex backup."))); }
};
const TYPING = new Set(["q","stq","tq","cf","dq","dset","dline","pd","pdl","omsg","ofee"]);

document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
  const f = A[b.dataset.a]; if (!f) return;
  if (b.tagName !== "A") e.preventDefault();
  f(b.dataset.v, b, e);
});
document.addEventListener("input", e => { const k = e.target.dataset && e.target.dataset.i; if (k && TYPING.has(k) && k !== "tq") IN[k](e.target); });
document.addEventListener("change", e => { const k = e.target.dataset && e.target.dataset.i; if (k && (!TYPING.has(k) || k === "tq") && IN[k]) IN[k](e.target); });
document.addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === "authF") {
    const g = n => f.elements[n] ? f.elements[n].value : "";
    const btn = f.querySelector('[type=submit]'); btn.disabled = true;
    if (U.tab === "in") { U.err = await signIn(g("email"), g("pw")); }
    else { const [u, err] = await createUser({name:g("name"), email:g("email"), phone:g("phone"), pw:g("pw"), role:U.who, stage:U.stage}); U.err = err; if (u) { ME = u; try { localStorage.setItem(KEY + "-me", u.id); } catch {} } }
    if (!U.err) { loadCart(); location.hash = isStaff(ME) ? "#room/dash" : ME.role === "rep" ? "#rep/home" : "#shop"; toast(tr("Welcome, {0}", ME.name.split(" ")[0])); }
    render(); return;
  }
  if (f.id === "postF") {
    const text = f.elements.text.value.trim(); if (!text) return;
    const room = isStaff(ME) ? U.croom : ME.role;
    D.posts.unshift({id:uid("p"), room, by:ME.id, author:ME.name, text, at:Date.now(), status:isStaff(ME) ? "approved" : "pending", likes:[], comments:[], reports:0});
    save(); toast(isStaff(ME) ? tr("Posted") : tr("Sent. It appears after approval.")); render(); return;
  }
  if (f.dataset.cform) { const p = D.posts.find(x => x.id === f.dataset.cform), text = f.elements.c.value.trim(); if (p && text) { p.comments.push({author:ME.name, text, at:Date.now()}); save(); render(); } }
});
$("#dlg").addEventListener("click", e => { if (e.target === e.currentTarget) closeDlg(); });
window.addEventListener("hashchange", () => { closeDlg(); render(); });
window.addEventListener("storage", e => { if (e.key === KEY) { D = load(); if (ME) ME = user(ME.id); render(); } });
function applyLang() { const h = document.documentElement; h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr"; document.title = tr("Vertex Dental Supply"); }

D = load(); save(); restoreSession(); loadCart(); applyLang(); render();
