"use strict";
/* Vertex Dental Supply: data, accounts and business rules.
   Everything is stored in this browser (localStorage "vx3"). The store object D is the
   one place to swap for a shared online database later. */

const SEED = [[1,"Alwings Dental Bib Roll",7000,"Protection"],[2,"Barrier Film - Blue",13000,"Protection"],[3,"Barrier Film - White",13000,"Protection"],[4,"Chair Cover",8000,"Protection"],[5,"Cotton Roll - 600 pcs",5500,"Disposables"],[6,"Cotton Roll - 2,000 pcs",20000,"Disposables"],[7,"Disposable Hairnets - 100 pcs",3500,"Protection"],[8,"Dental Bib 3-Layer X125",5500,"Protection"],[9,"Disposable Apron Roll",7000,"Protection"],[10,"Disposable Gown X10",14000,"Protection"],[11,"Ear-Loop Mask",3500,"Protection"],[12,"Face Shield X10",6500,"Protection"],[13,"Inspir Gloves X300",19000,"Protection"],[14,"Non-Woven Sponges 2x2",3000,"Disposables"],[15,"Torna Dental Bib",5000,"Protection"],[16,"BMS Articulating Paper",9500,"Clinical"],[17,"Plastic Cheek Retractor",2500,"Clinical"],[18,"Dental Mirrors - 100 pcs",6500,"Disposables"],[19,"Disposable Mirrors - 50 pcs",7000,"Disposables"],[20,"DSP Probe - 50 pcs",5000,"Clinical"],[21,"DSP Tweezers - 50 pcs",7000,"Clinical"],[22,"Air/Water Tips - 250 pcs",12000,"Disposables"],[23,"Air Syringe Tips - 250 pcs",13000,"Disposables"],[24,"Endo Needle",14000,"Endodontics"],[25,"Alwings Needle - 1 Hole",14000,"Endodontics"],[26,"B-F Needle",8000,"Endodontics"],[27,"NOP Needle - G27",8500,"Endodontics"],[28,"Saliva Ejector",7500,"Disposables"],[29,"Saliva Ejector - ASA Dent",5000,"Disposables"],[30,"Saliva Ejector - ASA Fresh",6000,"Disposables"],[31,"Saliva Ejector - Plus IT",5000,"Disposables"],[32,"Micro Applicators",3000,"Clinical"],[33,"Micro Brushes",2000,"Clinical"],[34,"Mixing Tips - Yellow",8800,"Clinical"],[35,"Plastic Wedges with Holes",5000,"Clinical"],[36,"Plastic Wedges with Holes - Discount",4500,"Clinical"],[37,"Alwings Sensor Sleeves - Size 1 Small",11000,"Protection"],[38,"Alwings Sensor Sleeves - Size 2 Large",11000,"Protection"],[39,"Smart Dam Silk Blue - Blue Pack",17000,"Materials"],[40,"Smart Dam Silk Blue - Green Pack",15000,"Materials"],[41,"Tokuso Glass Ionomer",64000,"Materials"],[42,"Topical Anesthetic Gel",7700,"Materials"],[43,"Impression Tray",4000,"Trays"],[44,"Fara Dent Impression Trays",3000,"Trays"],[45,"Shark Impression Trays",4000,"Trays"],[46,"Disposable Tray - Medium",3000,"Trays"],[47,"Brilliant Tray",4000,"Trays"],[48,"Towel Tray",6000,"Trays"],[49,"Torna Pleat Night Guard",16000,"Materials"],[50,"Pouch - 57x130 mm",4500,"Sterilization"],[51,"Alwings Pouch - 70x260 mm",7500,"Sterilization"],[52,"Opti Med Pouch - 90x260 mm",9500,"Sterilization"]];
const STAFF = [{"id": "u-owner", "role": "owner", "name": "Yusf", "email": "owner@vertexdental.iq", "salt": "0c16f8876e6bf793", "hash": "d4bc035cacb0a3aa5234559df25021c02b128a2911f1b136e58fb884cb5cc33d"}, {"id": "u-a1", "role": "admin", "name": "Admin 1", "email": "admin1@vertexdental.iq", "salt": "ac9c944c3e9c73c6", "hash": "c545cf3b44624f83bee484f278c729fff1773c1ba5103e9b747b12c0de8792a0"}, {"id": "u-a2", "role": "admin", "name": "Admin 2", "email": "admin2@vertexdental.iq", "salt": "b64aa2c6628b18f2", "hash": "ac06c98042d2ac4c105524d429d2693dfcd7cf4328b1d01fd77d404348ce1832"}, {"id": "u-a3", "role": "admin", "name": "Admin 3", "email": "admin3@vertexdental.iq", "salt": "abe347e9050ca986", "hash": "3d5e8be6ca1c681ba02b20bc12b6dab12b18a47e8587e2cf6377b5f78e6ebeee"}, {"id": "u-r1", "role": "rep", "name": "Ali Kareem", "email": "ali.rep@vertexdental.iq", "salt": "37e45c76ca3a99d8", "hash": "8fd9faa2dbdf92c2693e5a88d40742479151f2ce12ed60d4cc084ad202128b99"}, {"id": "u-r2", "role": "rep", "name": "Zainab Hadi", "email": "zainab.rep@vertexdental.iq", "salt": "f4f743b17f82b54a", "hash": "c36b951bdb615f93f965a77e92c13989a2dc89780e4e1db4fcc7adbc1cba9202"}];
const KEY = "vx3";
const LOW = 5;
const STAGES = [1, 2, 3, 4, 5];
const EXP_CATS = ["Rent", "Salaries", "Delivery & transport", "Marketing", "Bills (power, internet)", "Office & cleaning", "Other"];
const FLOW = ["pending", "approved", "preparing", "out", "delivered"];
const FLOW_L = {pending:"Waiting", approved:"Approved", preparing:"Preparing", out:"On the way", delivered:"Delivered", rejected:"Rejected", done:"Done", cancelled:"Cancelled"};
const NEXT = {pending:"Approve", approved:"Start preparing", preparing:"Send out", out:"Mark delivered"};
const HOLD = new Set(["approved", "preparing", "out", "delivered", "done"]);   // stock is taken in these states
const COUNTS = new Set(["delivered", "done"]);                                   // counted as a sale

/* ---------- Language ---------- */
let lang = (() => { try { return localStorage.getItem("vd-lang") || ((navigator.language || "").startsWith("ar") ? "ar" : "en"); } catch { return "en"; } })();
const tr = (s, ...a) => ((lang === "ar" && typeof AR !== "undefined" && AR[s]) || s).replace(/\{(\d)\}/g, (m, i) => a[i] ?? "");
const loc = () => lang === "ar" ? "ar-IQ-u-nu-latn" : "en-GB";

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num = n => Math.round(n || 0).toLocaleString("en-US");
const moneyT = n => `${num(n)} ${tr("IQD")}`;
const money = n => `<span class="nowrap">${num(n)}</span> <small>${tr("IQD")}</small>`;
const pad = n => String(n).padStart(2, "0");
const sod = (d = new Date()) => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const som = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), 1);
const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const fmtDate = t => new Date(t).toLocaleDateString(loc(), {day:"numeric", month:"short"});
const fmtTime = t => new Date(t).toLocaleString(loc(), {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"});
const fmtMonth = t => new Date(t).toLocaleDateString(loc(), {month:"long", year:"numeric"});
const uid = p => p + "-" + Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 6);
const initials = n => String(n || "?").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
const normPhone = v => { let d = String(v || "").replace(/[٠-٩]/g, c => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/\D/g, ""); if (d.startsWith("00964")) d = d.slice(5); else if (d.startsWith("964")) d = d.slice(3); else if (d.startsWith("0")) d = d.slice(1); return /^7\d{9}$/.test(d) ? "+964 " + d.slice(0,3) + " " + d.slice(3,6) + " " + d.slice(6) : ""; };
const okUrl = u => /^https:\/\/[^\s<>"']+$/i.test(String(u || ""));
async function sha(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
const salt = () => [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, "0")).join("");

/* ---------- Store ---------- */
let D;
const costOf = p => Math.round(p * 0.68 / 250) * 250;
const prod = id => D.products.find(x => x.id === id);
const pack = id => D.packages.find(x => x.id === id);
const course = id => D.courses.find(x => x.id === id);
const user = id => D.users.find(x => x.id === id);
const ref = (k, id) => k === "item" ? prod(id) : k === "pack" ? pack(id) : course(id);
const refName = (k, r) => !r ? "?" : k === "course" ? r.title : r.name;
const packValue = p => p.items.reduce((s, [id, q]) => { const x = prod(id); return s + (x ? x.price * q : 0); }, 0);
const packCost = p => p.items.reduce((s, [id, q]) => { const x = prod(id); return s + (x ? x.cost * q : 0); }, 0);
const packCount = p => p.items.reduce((s, [, q]) => s + q, 0);
const unitCost = (k, id) => { const r = ref(k, id); return !r ? 0 : k === "item" ? r.cost : k === "pack" ? packCost(r) : (r.cost || 0); };
const isStaff = u => u && (u.role === "owner" || u.role === "admin");
function avail(k, id) {
  if (k === "course") return Infinity;
  if (k === "item") { const x = prod(id); return x ? Math.max(0, x.stock) : 0; }
  const p = pack(id); if (!p || !p.items.length) return 0;
  return Math.max(0, Math.min(...p.items.map(([i, q]) => { const x = prod(i); return x ? Math.floor(x.stock / q) : 0; })));
}
function mkLine(l) {
  const r = ref(l.kind, l.ref);
  const o = {kind:l.kind, ref:l.ref, name:r ? refName(l.kind, r) : l.name, qty:l.qty, price:Math.max(0, +l.price || 0), cost:r ? unitCost(l.kind, l.ref) : (l.cost || 0)};
  if (l.kind === "pack") o.parts = r ? r.items.map(([i, q]) => [i, q * l.qty]) : (l.parts || []);
  return o;
}
function finalize(t) {
  t.total = t.lines.reduce((s, l) => s + l.qty * l.price, 0);
  t.costTotal = t.type === "sale" ? t.lines.reduce((s, l) => s + l.qty * l.cost, 0) : t.total;
  return t;
}
function need(lines) {
  const m = {};
  for (const l of lines) {
    if (l.kind === "item") m[l.ref] = (m[l.ref] || 0) + l.qty;
    else if (l.kind === "pack") { const p = pack(l.ref); if (p) for (const [i, q] of p.items) m[i] = (m[i] || 0) + q * l.qty; }
  }
  return m;
}
function shortage(lines) {
  const m = need(lines);
  for (const id in m) { const x = prod(id); const have = x ? Math.max(0, x.stock) : 0; if (m[id] > have) return tr("Only {0} of {1} in stock.", have, x ? x.name : id); }
  return "";
}
const parts = t => t.lines.flatMap(l => l.kind === "item" ? [[l.ref, l.qty]] : l.kind === "pack" ? (l.parts || []) : []);
function moveStock(t, dir) {
  if (t.type === "sale") { for (const [id, q] of parts(t)) { const x = prod(id); if (x) x.stock -= q * dir; } return; }
  for (const l of t.lines) {
    const x = prod(l.ref); if (!x) continue;
    if (dir > 0) { const old = Math.max(x.stock, 0); x.cost = old + l.qty > 0 ? Math.round((old * x.cost + l.qty * l.price) / (old + l.qty)) : l.price; }
    x.stock += l.qty * dir;
  }
}
/* Change a receipt's status and keep stock right */
function setStatus(t, st) {
  const was = HOLD.has(t.status), now = HOLD.has(st);
  if (t.type === "sale" && !was && now) { t.lines = t.lines.map(mkLine); finalize(t); }
  if (!was && now) moveStock(t, 1);
  if (was && !now) moveStock(t, -1);
  t.status = st;
  if (st === "delivered") t.doneAt = Date.now();
}
function next(p) { D.seq[p] = (D.seq[p] || 0) + 1; return `${p}-${String(D.seq[p]).padStart(4, "0")}`; }
const counted = t => t.type === "sale" && COUNTS.has(t.status);

/* Money in a period */
function stats(f, t, filter) {
  let sales = 0, cost = 0, n = 0, buy = 0, exp = 0;
  for (const x of D.tx) {
    if (x.at < f || x.at >= t || (filter && !filter(x))) continue;
    if (counted(x)) { sales += x.total; cost += x.costTotal; n++; }
    else if (x.type === "buy" && x.status === "done") buy += x.total;
  }
  if (!filter) for (const e of D.expenses) if (e.at >= f && e.at < t) exp += e.amount;
  const gross = sales - cost;
  return {sales, cost, gross, n, buy, exp, net:gross - exp};
}
const repMonth = (id, m = som()) => stats(m.getTime(), addMonths(m, 1).getTime(), x => x.by === id && x.channel === "rep").sales;

/* ---------- Sample data ---------- */
function blank() {
  return {
    v:3, sample:false, seq:{S:0, B:0, O:0},
    products: SEED.map(([id, name, price, cat]) => ({id:"i" + id, name, cat, price, cost:costOf(price), stock:0, img:`img/${pad(id)}.jpg`, on:true, desc:""})),
    packages: [
      {id:"k1", name:"Stage 1 Starter Kit", stage:1, desc:"Gloves, masks, bibs and cotton for your first clinic days.", on:true, items:[["i13",1],["i11",2],["i8",1],["i5",1]]},
      {id:"k2", name:"Stage 2 Lab Kit", stage:2, desc:"Trays, wedges and brushes for the preclinical lab.", on:true, items:[["i43",2],["i35",1],["i33",1],["i32",1]]},
      {id:"k3", name:"Stage 3 Clinic Kit", stage:3, desc:"Mirror, probe, tweezers and retractor for clinic sessions.", on:true, items:[["i18",1],["i20",1],["i21",1],["i17",1],["i14",1]]},
      {id:"k4", name:"Stage 4 Endo Kit", stage:4, desc:"Irrigation needles, rubber dam and sensor sleeves.", on:true, items:[["i24",1],["i39",1],["i37",1],["i42",1]]},
      {id:"k5", name:"Stage 5 Final Year Kit", stage:5, desc:"Everything for your final clinical cases.", on:true, items:[["i13",1],["i11",1],["i50",1],["i51",1],["i28",1],["i16",1]]}
    ],
    courses: [
      {id:"c1", title:"Rubber Dam in 5 Minutes", aud:"doctor", stage:0, price:0, cost:0, url:"https://www.youtube.com/results?search_query=rubber+dam+placement", desc:"Short video with a printable guide.", on:true},
      {id:"c2", title:"Endodontics Masterclass · 4 Lessons", aud:"doctor", stage:0, price:35000, cost:8000, url:"", desc:"Access, files, irrigation and obturation, step by step.", on:true},
      {id:"c3", title:"Composite Layering Workshop", aud:"doctor", stage:0, price:60000, cost:22000, url:"", desc:"One-day hands-on workshop in Baghdad. Materials included.", on:true},
      {id:"c4", title:"Your First Clinic Day", aud:"student", stage:3, price:0, cost:0, url:"https://www.youtube.com/results?search_query=dental+student+first+clinic", desc:"What to bring, how to set up, how to talk to patients.", on:true},
      {id:"c5", title:"Cavity Preparation Basics", aud:"student", stage:2, price:10000, cost:2000, url:"", desc:"Class I and II preparations on typodont teeth.", on:true},
      {id:"c6", title:"Root Canal for Students", aud:"student", stage:4, price:15000, cost:3000, url:"", desc:"Working length, files and irrigation for your first cases.", on:true},
      {id:"c7", title:"Exam Revision · Oral Surgery", aud:"student", stage:5, price:12000, cost:2000, url:"", desc:"The topics that come every year, explained simply.", on:true},
      {id:"c8", title:"Dental Anatomy in Pictures", aud:"student", stage:1, price:0, cost:0, url:"https://www.youtube.com/results?search_query=dental+anatomy", desc:"Learn every tooth with clear pictures.", on:true}
    ],
    tx: [], expenses: [], posts: [],
    users: STAFF.map(s => ({...s, phone:"", target:s.role === "rep" ? 6000000 : 0, on:true, at:Date.now()}))
  };
}
function sample() {
  const s = blank(); s.sample = true;
  const prev = D; D = s;
  for (const p of s.packages) p.price = Math.round(packValue(p) * 0.9 / 500) * 500;
  let a = 20261208;
  const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = arr => arr[Math.floor(rnd() * arr.length)];
  const today = sod(), nowT = Date.now(), hourNow = new Date().getHours();
  const at = (d, h) => { const x = addDays(today, -d); x.setHours(h, Math.floor(rnd() * 60)); return Math.min(x.getTime(), nowT - 60000 * (2 + d)); };
  const buy = (d, list, party, paid) => {
    const lines = list.map(([x, q]) => { const price = Math.round(x.cost * (0.95 + rnd() * 0.1) / 250) * 250; return {kind:"item", ref:x.id, name:x.name, qty:q, price, cost:price}; });
    const t = finalize({id:next("B"), type:"buy", at:at(d, 10), lines, party, by:"u-owner", paid, status:"done", channel:"supplier"});
    moveStock(t, 1); s.tx.push(t);
  };
  const popular = ["i13","i11","i5","i8","i28","i22","i33","i50"].map(prod);
  buy(70, s.products.map(x => [x, (popular.includes(x) ? 260 : 70) + Math.floor(rnd() * 50)]), "Al-Rafidain Dental Trading", true);
  const people = ["Dr. Ali Hassan","Dr. Sara Kareem","Al-Shifa Clinic","Dr. Mustafa Adel","Smile Dental Center","Dr. Zainab Hadi","Noor Dental Clinic","Dr. Hiba Salim","Al-Amal Specialist Center","Dr. Omar Faris"];
  const students = ["Noor (Stage 3)","Ahmed (Stage 2)","Yousif (Stage 4)","Maryam (Stage 5)","Hussein (Stage 1)"];
  const mkSale = (d, channel, by) => {
    const h = 9 + Math.floor(rnd() * 11);
    if (d === 0 && h > Math.max(hourNow, 10)) return;
    const lines = [], m = 1 + Math.floor(rnd() * (channel === "rep" ? 4 : 3));
    for (let j = 0; j < m; j++) {
      const r = rnd(); let L;
      if (r < 0.1) { const p = pick(s.packages); L = {kind:"pack", ref:p.id, qty:1, price:p.price}; }
      else if (r < 0.16 && channel !== "rep") { const c = pick(s.courses.filter(c => c.price)); L = {kind:"course", ref:c.id, qty:1, price:c.price}; }
      else { const x = rnd() < 0.55 ? pick(popular) : pick(s.products); L = {kind:"item", ref:x.id, qty:(channel === "rep" ? 4 : 1) + Math.floor(rnd() * (channel === "rep" ? 10 : 4)), price:x.price}; }
      if (!lines.some(z => z.kind === L.kind && z.ref === L.ref)) lines.push(L);
    }
    if (shortage(lines)) return;
    const party = channel === "online" ? pick([...people, ...students]) : rnd() < 0.7 ? pick(people) : "";
    const t = finalize({id:next(channel === "online" ? "O" : "S"), type:"sale", channel, by, at:at(d, h), lines:lines.map(mkLine), party, phone:"", paid:rnd() > 0.12, status:channel === "online" ? "delivered" : "done"});
    moveStock(t, 1); s.tx.push(t);
  };
  for (let d = 69; d >= 0; d--) {
    if (d === 40) buy(40, popular.map(x => [x, 120 + Math.floor(rnd() * 40)]), "Baghdad Medical Supplies", true);
    if (d === 18) buy(18, popular.concat(s.products.filter((x, i) => i % 5 === 0)).map(x => [x, 60 + Math.floor(rnd() * 30)]), "Baghdad Medical Supplies", false);
    if (d === 30 || d === 9) buy(d, s.products.filter(x => x.stock < 45).map(x => [x, 90 - Math.max(0, x.stock)]), "Al-Rafidain Dental Trading", d === 30);
    if (d === 4) buy(4, ["i18","i43","i14","i24"].map(i => [prod(i), 12]), "Al-Rafidain Dental Trading", true);
    const k = 2 + Math.floor(rnd() * 4) + (d % 7 === 4 ? 2 : 0);
    for (let i = 0; i < k; i++) mkSale(d, "store", pick(["u-owner","u-a1","u-a2"]));
    if (rnd() < 0.85) mkSale(d, "rep", "u-r1"); if (rnd() < 0.4) mkSale(d, "rep", "u-r1");
    if (rnd() < 0.8) mkSale(d, "rep", "u-r2"); if (rnd() < 0.3) mkSale(d, "rep", "u-r2");
    if (rnd() < 0.8) mkSale(d, "online", ""); if (rnd() < 0.4) mkSale(d, "online", "");
  }
  // monthly expenses for the last three months
  for (let m = 2; m >= 0; m--) {
    const base = addMonths(som(), -m);
    const e = (day, cat, amount, note) => { const t = new Date(base); t.setDate(day); t.setHours(11); if (t.getTime() <= nowT) s.expenses.push({id:uid("e"), at:t.getTime(), cat, amount, note, by:"u-owner"}); };
    e(1, "Rent", 750000, "Store rent"); e(28, "Salaries", 1200000, "Two shop staff");
    e(3, "Bills (power, internet)", 95000 + Math.round(rnd() * 40) * 1000, "Generator and internet");
    e(6, "Marketing", 150000, "Instagram ads"); e(9, "Delivery & transport", 85000 + Math.round(rnd() * 30) * 1000, "Delivery driver");
    e(15, "Office & cleaning", 40000, "Cleaning and bags"); e(22, "Delivery & transport", 70000 + Math.round(rnd() * 30) * 1000, "Delivery driver");
  }
  // online orders waiting now
  const ordr = [["Dr. Rusul Ahmed","+964 770 123 4567","Baghdad, Al-Karrada, near Babil Hotel",[["item","i13",2],["item","i11",3]],"pending"],
                ["Hussein (Stage 3)","+964 780 987 6543","Pickup from store",[["pack","k3",1],["course","c5",1]],"pending"],
                ["Dr. Layla Nasser","+964 750 222 3344","Erbil, 100m street",[["item","i50",4],["item","i51",2]],"preparing"]];
  ordr.forEach(([party, phone, address, ls, st], i) => {
    const t = finalize({id:next("O"), type:"sale", channel:"online", by:"", at:nowT - (i + 1) * 53 * 60000, lines:ls.map(([k, r, q]) => mkLine({kind:k, ref:r, qty:q, price:ref(k, r).price})), party, phone, address, fee:i === 2 ? 5000 : 0, paid:false, status:"pending"});
    if (st !== "pending") setStatus(t, st);
    s.tx.push(t);
  });
  // sample customers and posts
  const cu = [["Dr. Sara Kareem","sara@example.com","doctor",0],["Dr. Ali Hassan","ali@example.com","doctor",0],["Noor Jabbar","noor@example.com","student",3],["Ahmed Salman","ahmed@example.com","student",2],["Maryam Adel","maryam@example.com","student",5]];
  cu.forEach(([name, email, role, stage], i) => s.users.push({id:"u-c" + i, name, email, role, stage, phone:"", salt:"", hash:"", on:true, at:nowT - (30 - i * 5) * 864e5}));
  const post = (room, by, author, text, d, likes, comments) => s.posts.push({id:uid("p"), room, by, author, text, at:at(d, 14), status:"approved", likes, comments:comments.map(([au, tx]) => ({author:au, text:tx, at:at(d, 18)})), reports:0});
  post("doctor", "u-c1", "Dr. Ali Hassan", "Which irrigation needle do you prefer for curved canals, side-vent 30G or 27G?", 3, ["u-c0"], [["Dr. Sara Kareem", "30G side-vent, always. Less risk of extrusion."]]);
  post("doctor", "u-c0", "Dr. Sara Kareem", "Tip: put the rubber dam clamp on the dam first, then carry both together. Saves a lot of time.", 9, ["u-c1"], []);
  post("student", "u-c2", "Noor Jabbar", "Stage 3 friends: what do you bring on the first clinic day? I feel lost 😅", 2, ["u-c3", "u-c4"], [["Maryam Adel", "Mirror, probe, tweezers, gloves, masks and a lot of cotton rolls. The Stage 3 kit has all of it."]]);
  post("student", "u-c3", "Ahmed Salman", "Does anyone have good notes for the dental materials exam?", 6, [], []);
  s.posts.push({id:uid("p"), room:"student", by:"u-c4", author:"Maryam Adel", text:"Selling my old Stage 4 typodont, message me.", at:nowT - 3600e3, status:"pending", likes:[], comments:[], reports:0});
  s.tx.sort((x, y) => y.at - x.at);
  D = prev;
  return s;
}

/* ---------- Load / save ---------- */
function load() {
  try {
    const j = JSON.parse(localStorage.getItem(KEY));
    if (j && j.v === 3 && Array.isArray(j.tx)) {
      for (const s of STAFF) { const u = j.users.find(x => x.id === s.id); if (!u) j.users.push({...s, phone:"", target:s.role === "rep" ? 1500000 : 0, on:true, at:Date.now()}); }
      return j;
    }
  } catch {}
  return sample();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(D)); return true; }
  catch { toast(tr("Storage is full. Remove some photos or download a backup.")); return false; }
}

/* ---------- Accounts ---------- */
let ME = null;
function restoreSession() { try { const id = localStorage.getItem(KEY + "-me"); const u = id && user(id); if (u && u.on) ME = u; } catch {} }
async function signIn(email, pw) {
  const u = D.users.find(x => x.email.toLowerCase() === email.trim().toLowerCase());
  if (!u || !u.hash || !u.on) return tr("Wrong email or password.");
  if (await sha(u.salt + ":" + pw) !== u.hash) return tr("Wrong email or password.");
  ME = u; try { localStorage.setItem(KEY + "-me", u.id); } catch {}
  return "";
}
async function createUser({name, email, phone, pw, role, stage, target}) {
  email = email.trim().toLowerCase();
  if (name.trim().length < 2) return [null, tr("Enter your full name.")];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return [null, tr("Enter a valid email.")];
  if (D.users.some(x => x.email.toLowerCase() === email)) return [null, tr("This email already has an account.")];
  if ((pw || "").length < 6) return [null, tr("Password needs at least 6 characters.")];
  const s = salt();
  const u = {id:uid("u"), name:name.trim(), email, phone:normPhone(phone) || phone.trim(), role, stage:role === "student" ? (+stage || 1) : 0, target:role === "rep" ? (+target || 0) : 0, salt:s, hash:await sha(s + ":" + pw), on:true, at:Date.now()};
  D.users.push(u); save();
  return [u, ""];
}
async function setPassword(u, pw) { u.salt = salt(); u.hash = await sha(u.salt + ":" + pw); save(); }
function signOut() { ME = null; try { localStorage.removeItem(KEY + "-me"); } catch {} }
const roleName = r => tr({owner:"Owner", admin:"Admin", rep:"Representative", doctor:"Doctor", student:"Student"}[r] || r);
