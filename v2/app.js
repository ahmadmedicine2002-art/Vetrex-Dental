"use strict";
/* Vertex Dental, version 2: a shop (items, packages, courses) and a business book
   (sales, purchases, stock, profit). No accounts. Data is kept in this browser (localStorage "vx2"). */

const SEED = [[1,"Alwings Dental Bib Roll",7000,"Protection"],[2,"Barrier Film - Blue",13000,"Protection"],[3,"Barrier Film - White",13000,"Protection"],[4,"Chair Cover",8000,"Protection"],[5,"Cotton Roll - 600 pcs",5500,"Disposables"],[6,"Cotton Roll - 2,000 pcs",20000,"Disposables"],[7,"Disposable Hairnets - 100 pcs",3500,"Protection"],[8,"Dental Bib 3-Layer X125",5500,"Protection"],[9,"Disposable Apron Roll",7000,"Protection"],[10,"Disposable Gown X10",14000,"Protection"],[11,"Ear-Loop Mask",3500,"Protection"],[12,"Face Shield X10",6500,"Protection"],[13,"Inspir Gloves X300",19000,"Protection"],[14,"Non-Woven Sponges 2x2",3000,"Disposables"],[15,"Torna Dental Bib",5000,"Protection"],[16,"BMS Articulating Paper",9500,"Clinical"],[17,"Plastic Cheek Retractor",2500,"Clinical"],[18,"Dental Mirrors - 100 pcs",6500,"Disposables"],[19,"Disposable Mirrors - 50 pcs",7000,"Disposables"],[20,"DSP Probe - 50 pcs",5000,"Clinical"],[21,"DSP Tweezers - 50 pcs",7000,"Clinical"],[22,"Air/Water Tips - 250 pcs",12000,"Disposables"],[23,"Air Syringe Tips - 250 pcs",13000,"Disposables"],[24,"Endo Needle",14000,"Endodontics"],[25,"Alwings Needle - 1 Hole",14000,"Endodontics"],[26,"B-F Needle",8000,"Endodontics"],[27,"NOP Needle - G27",8500,"Endodontics"],[28,"Saliva Ejector",7500,"Disposables"],[29,"Saliva Ejector - ASA Dent",5000,"Disposables"],[30,"Saliva Ejector - ASA Fresh",6000,"Disposables"],[31,"Saliva Ejector - Plus IT",5000,"Disposables"],[32,"Micro Applicators",3000,"Clinical"],[33,"Micro Brushes",2000,"Clinical"],[34,"Mixing Tips - Yellow",8800,"Clinical"],[35,"Plastic Wedges with Holes",5000,"Clinical"],[36,"Plastic Wedges with Holes - Discount",4500,"Clinical"],[37,"Alwings Sensor Sleeves - Size 1 Small",11000,"Protection"],[38,"Alwings Sensor Sleeves - Size 2 Large",11000,"Protection"],[39,"Smart Dam Silk Blue - Blue Pack",17000,"Materials"],[40,"Smart Dam Silk Blue - Green Pack",15000,"Materials"],[41,"Tokuso Glass Ionomer",64000,"Materials"],[42,"Topical Anesthetic Gel",7700,"Materials"],[43,"Impression Tray",4000,"Trays"],[44,"Fara Dent Impression Trays",3000,"Trays"],[45,"Shark Impression Trays",4000,"Trays"],[46,"Disposable Tray - Medium",3000,"Trays"],[47,"Brilliant Tray",4000,"Trays"],[48,"Towel Tray",6000,"Trays"],[49,"Torna Pleat Night Guard",16000,"Materials"],[50,"Pouch - 57x130 mm",4500,"Sterilization"],[51,"Alwings Pouch - 70x260 mm",7500,"Sterilization"],[52,"Opti Med Pouch - 90x260 mm",9500,"Sterilization"]];
const CATS = ["Protection","Disposables","Clinical","Endodontics","Materials","Trays","Sterilization"];
const LOW = 5;
const KEY = "vx2";

/* ---------- Language ---------- */
const AR = {
  "Shop":"المتجر","Business":"الأعمال","IQD":"د.ع","Cart":"السلة",
  "Protection":"الحماية","Disposables":"مستلزمات الاستخدام الواحد","Clinical":"أدوات سريرية","Endodontics":"علاج الجذور","Materials":"المواد","Trays":"الصواني والطبعات","Sterilization":"التعقيم",
  "Items":"المواد","Packages":"الحزم","Courses":"الدورات","Shop sections":"أقسام المتجر",
  "Dental supplies, packages and courses":"مستلزمات أسنان وحزم ودورات",
  "Order single items, a ready package, or a course. Delivery across Iraq or pickup from the store.":"اطلب مادة واحدة أو حزمة جاهزة أو دورة. توصيل لكل العراق أو استلام من المحل.",
  "Search gloves, needles, trays…":"ابحث عن قفازات، إبر، صواني…","Search items":"ابحث في المواد","Nothing matches":"لا توجد نتائج","Try another word.":"جرّب كلمة أخرى.",
  "Out of stock":"نفدت الكمية","Only {0} left":"بقي {0} فقط","Add":"أضف","Add {0}":"أضف {0}","Sold out":"نفدت","{0} items":"{0} مادة","Save {0}":"وفّر {0}","See what is inside":"شاهد محتوى الحزمة",
  "Nothing here yet":"لا يوجد شيء هنا بعد","Online course":"دورة أونلاين","Watch link is sent after payment.":"يُرسل رابط المشاهدة بعد الدفع.",
  "Package contents":"محتوى الحزمة","Bought one by one":"عند الشراء بشكل منفرد","Package price":"سعر الحزمة","You save":"توفّر","Add package":"أضف الحزمة","Close":"إغلاق",
  "Your cart":"سلتك","Your cart is empty":"سلتك فارغة","Add items, packages or courses from the shop.":"أضف مواد أو حزم أو دورات من المتجر.","Total":"المجموع",
  "Your details":"معلوماتك","Full name":"الاسم الكامل","Mobile number":"رقم الموبايل","Delivery":"توصيل","Pickup":"استلام من المحل","City and address":"المدينة والعنوان","Baghdad, Al-Mansour, near…":"بغداد، المنصور، قرب…","Note (optional)":"ملاحظة (اختياري)",
  "Send order · {0}":"إرسال الطلب · {0}","Enter your full name.":"أدخل اسمك الكامل.","Enter a mobile number, such as 770 123 4567.":"أدخل رقم موبايل، مثل 770 123 4567.","Enter your city and address.":"أدخل المدينة والعنوان.",
  "Order sent":"تم إرسال الطلب","Your order number is {0}. Vertex Dental will call you to confirm it.":"رقم طلبك {0}. ستتصل بك Vertex Dental لتأكيده.","Back to shop":"العودة للمتجر",
  "{0} in cart":"{0} في السلة","View cart":"عرض السلة","Added":"تمت الإضافة","One less":"أنقص واحد","One more":"زِد واحد",
  "Only {0} of {1} in stock.":"المتوفر من {1} هو {0} فقط.",
  "Overview":"نظرة عامة","Sell":"بيع","Buy":"شراء","Stock":"المخزون","Receipts":"الفواتير","Packages & courses":"الحزم والدورات","Backup":"النسخ الاحتياطي","Business sections":"أقسام الأعمال",
  "You are looking at sample data, so you can try everything safely.":"هذه بيانات تجريبية حتى تجرب كل شيء بأمان.","Start fresh":"ابدأ من جديد",
  "Hello Yusf":"مرحباً يوسف","Here is how the business is doing.":"هذا وضع العمل الآن.",
  "Today":"اليوم","7 days":"7 أيام","30 days":"30 يوم","All time":"كل الوقت","Period":"الفترة",
  "vs yesterday":"مقارنة بأمس","vs previous 7 days":"مقارنة بالـ 7 أيام السابقة","vs previous 30 days":"مقارنة بالـ 30 يوم السابقة",
  "Profit":"الربح","Margin {0}%":"هامش الربح {0}%","Sales":"المبيعات","{0} receipts":"{0} فاتورة","Bought":"المشتريات","Spent on stock":"صُرف على البضاعة","Stock value":"قيمة المخزون","{0} units at cost":"{0} قطعة بسعر الكلفة",
  "New shop orders":"طلبات جديدة من المتجر","Sales and profit, last 14 days":"المبيعات والربح، آخر 14 يوم","14 days: sales {0}, profit {1}":"14 يوم: مبيعات {0}، ربح {1}",
  "Best sellers":"الأكثر ربحاً","By profit in this period.":"حسب الربح في هذه الفترة.","{0} sold · {1}":"بيع {0} · {1}","No sales in this period.":"لا توجد مبيعات في هذه الفترة.",
  "Running low":"على وشك النفاد","{0} or fewer left.":"بقي {0} أو أقل.","All items have more than {0}.":"كل المواد أكثر من {0}.","Restock":"شراء","left":"متبقي",
  "Money owed":"الديون","Customers owe you":"ديون لك على الزبائن","You owe suppliers":"ديون عليك للموردين","{0} unpaid receipts":"{0} فاتورة غير مدفوعة","See unpaid":"عرض غير المدفوعة",
  "New sale":"بيع جديد","For customers in the store or on the phone. Stock goes down when you save.":"للزبائن في المحل أو على الهاتف. ينقص المخزون عند الحفظ.",
  "New purchase":"شراء جديد","Record stock you bought from a supplier. Stock goes up and the cost price updates.":"سجّل البضاعة التي اشتريتها من المورد. يزيد المخزون ويتحدث سعر الكلفة.",
  "Add to the receipt":"أضف إلى الفاتورة","Search items, packages, courses…":"ابحث عن مواد، حزم، دورات…","What did you buy?":"ماذا اشتريت؟","Search items…":"ابحث عن مادة…",
  "Type a name to find an item.":"اكتب اسماً للبحث عن مادة.","Suggested: running low":"مقترح: على وشك النفاد","No results.":"لا توجد نتائج.","+ New item":"+ مادة جديدة",
  "Receipt":"الفاتورة","Tap an item on the left to add it.":"اضغط على مادة لإضافتها.","Tap an item to add it.":"اضغط على مادة لإضافتها.","Remove":"حذف","Unit price":"سعر القطعة","Unit cost":"كلفة القطعة","Quantity":"الكمية",
  "Customer (optional)":"الزبون (اختياري)","Supplier (optional)":"المورد (اختياري)","Phone (optional)":"الهاتف (اختياري)","Customer paid now":"الزبون دفع الآن","I paid the supplier":"دفعت للمورد",
  "Profit {0}":"الربح {0}","{0} lines":"{0} سطر","Save sale":"حفظ البيع","Save purchase":"حفظ الشراء","Sale {0} saved":"تم حفظ البيع {0}","Purchase {0} saved":"تم حفظ الشراء {0}",
  "{0} in stock":"{0} متوفر","Cost now {0}":"الكلفة الآن {0}","Package":"حزمة","Course":"دورة",
  "Stock list":"قائمة المخزون","{0} items · {1} units · worth {2} at cost":"{0} مادة · {1} قطعة · قيمتها {2} بسعر الكلفة","Search stock…":"ابحث في المخزون…",
  "Cost {0}":"الكلفة {0}","Price {0}":"السعر {0}","Hidden":"مخفي","in stock":"متوفر",
  "New item":"مادة جديدة","Edit item":"تعديل المادة","Name":"الاسم","Category":"الفئة","Selling price (IQD)":"سعر البيع (د.ع)","Cost price (IQD)":"سعر الكلفة (د.ع)",
  "Updates by itself each time you record a purchase.":"يتحدث تلقائياً عند كل عملية شراء.","Stock count":"عدد المخزون","Use Buy to add stock you paid for. Change this only to correct a count.":"استخدم الشراء لإضافة بضاعة دفعت ثمنها. غيّر هنا فقط لتصحيح العدد.",
  "Photo":"الصورة","Show in the shop":"إظهار في المتجر","Save":"حفظ","Enter a name and a price.":"أدخل الاسم والسعر.","Saved":"تم الحفظ","Choose a photo under 8 MB.":"اختر صورة أصغر من 8 ميغابايت.","That photo could not be read.":"تعذرت قراءة الصورة.",
  "What you sell besides single items.":"ما تبيعه غير المواد المنفردة.","+ New package":"+ حزمة جديدة","+ New course":"+ دورة جديدة","{0} sold":"بيع {0}",
  "New package":"حزمة جديدة","Edit package":"تعديل الحزمة","Price (IQD)":"السعر (د.ع)","Short description":"وصف قصير","Contents":"المحتوى","+ Add an item":"+ أضف مادة",
  "At shop prices {0} · Cost {1} · Profit per package {2}":"بأسعار المتجر {0} · الكلفة {1} · الربح لكل حزمة {2}","Add a name, a price and at least one item.":"أضف اسماً وسعراً ومادة واحدة على الأقل.",
  "Delete":"حذف","Tap again to confirm":"اضغط مرة أخرى للتأكيد","Deleted":"تم الحذف",
  "New course":"دورة جديدة","Edit course":"تعديل الدورة","Cost per student (IQD)":"الكلفة لكل طالب (د.ع)","Teacher share, certificate, materials. Use 0 if none.":"حصة المدرّب، الشهادة، المواد. اكتب 0 إذا لا يوجد.","Video or group link":"رابط الفيديو أو المجموعة","Add a name and a price.":"أضف اسماً وسعراً.",
  "All":"الكل","Waiting":"بالانتظار","Not paid":"غير مدفوع","Cancelled":"ملغاة","Receipt filter":"تصفية الفواتير","Sale":"بيع","Purchase":"شراء","profit":"ربح","Show more":"عرض المزيد",
  "No receipts here.":"لا توجد فواتير هنا.","Shop order":"طلب من المتجر","Sale receipt":"فاتورة بيع","Purchase receipt":"فاتورة شراء","Customer":"الزبون","Supplier":"المورد","Payment":"الدفع","Paid":"مدفوع",
  "Profit (only you see this)":"الربح (يظهر لك فقط)","Confirm order":"تأكيد الطلب","Print":"طباعة","Mark paid":"تم الدفع","Mark not paid":"غير مدفوع","Cancel receipt":"إلغاء الفاتورة",
  "Order confirmed. Stock updated.":"تم تأكيد الطلب وتحديث المخزون.","Receipt cancelled. Stock returned.":"تم إلغاء الفاتورة وإرجاع المخزون.","Receipt cancelled.":"تم إلغاء الفاتورة.","Counter":"المحل","Online shop":"المتجر الإلكتروني",
  "Backup & export":"النسخ الاحتياطي والتصدير","Your data is saved in this browser on this phone. Download a backup every week, and before you clear Safari.":"بياناتك محفوظة في هذا المتصفح على هذا الهاتف. نزّل نسخة احتياطية كل أسبوع وقبل مسح بيانات سفاري.",
  "Download all receipts (opens in Excel)":"تنزيل كل الفواتير (يفتح في Excel)","Download stock list (opens in Excel)":"تنزيل قائمة المخزون (يفتح في Excel)","Download full backup":"تنزيل نسخة احتياطية كاملة","Restore from a backup file":"استرجاع من ملف نسخة احتياطية",
  "Start using it for real":"ابدأ الاستخدام الحقيقي","Start fresh deletes every receipt and sets all stock to 0. Your items, prices, packages and courses stay. Then record what you have with Buy.":"زر ابدأ من جديد يحذف كل الفواتير ويجعل كل المخزون 0. تبقى المواد والأسعار والحزم والدورات. بعدها سجّل ما عندك من خلال الشراء.",
  "Load sample data again":"تحميل البيانات التجريبية مرة أخرى","Done. Everything starts from zero.":"تم. كل شيء يبدأ من الصفر.","Sample data loaded":"تم تحميل البيانات التجريبية","Backup restored":"تمت استعادة النسخة الاحتياطية","That file is not a Vertex backup.":"هذا الملف ليس نسخة احتياطية من Vertex.",
  "Storage is full. Remove some photos or download a backup.":"المساحة ممتلئة. احذف بعض الصور أو نزّل نسخة احتياطية.",
  "Yusf":"يوسف","Vertex Dental Supply home":"الصفحة الرئيسية لـ Vertex Dental Supply","Switch to English":"التبديل إلى الإنجليزية","Switch to Arabic":"التبديل إلى العربية"
};
let lang = (() => { try { return localStorage.getItem("vd-lang") || ((navigator.language || "").startsWith("ar") ? "ar" : "en"); } catch { return "en"; } })();
const tr = (s, ...a) => ((lang === "ar" && AR[s]) || s).replace(/\{(\d)\}/g, (m, i) => a[i] ?? "");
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
const fmtDate = t => new Date(t).toLocaleDateString(loc(), {day:"numeric", month:"short"});
const fmtTime = t => new Date(t).toLocaleString(loc(), {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"});
const uid = p => p + Math.random().toString(36).slice(2, 8);
const IC = {
  pack: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg>`,
  course: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>`
};
const thumb = (k, r) => k === "item" && r ? `<img src="${esc(r.img)}" alt="" loading="lazy">` : `<span class="tb ${k}">${IC[k] || IC.pack}</span>`;

/* ---------- Data ---------- */
let S;
const costOf = p => Math.round(p * 0.68 / 250) * 250;
const item = id => S.items.find(x => x.id === id);
const pack = id => S.packs.find(x => x.id === id);
const course = id => S.courses.find(x => x.id === id);
const ref = (k, id) => k === "item" ? item(id) : k === "pack" ? pack(id) : course(id);
const packCount = p => p.lines.reduce((s, l) => s + l.qty, 0);
const packValue = p => p.lines.reduce((s, l) => { const it = item(l.item); return s + (it ? it.price * l.qty : 0); }, 0);
const packCost = p => p.lines.reduce((s, l) => { const it = item(l.item); return s + (it ? it.cost * l.qty : 0); }, 0);
const unitCost = (k, id) => { const r = ref(k, id); return !r ? 0 : k === "item" ? r.cost : k === "pack" ? packCost(r) : (r.cost || 0); };
function avail(k, id) {
  if (k === "course") return Infinity;
  if (k === "item") { const it = item(id); return it ? Math.max(0, it.stock) : 0; }
  const p = pack(id); if (!p || !p.lines.length) return 0;
  return Math.max(0, Math.min(...p.lines.map(l => { const it = item(l.item); return it ? Math.floor(it.stock / l.qty) : 0; })));
}
function mkLine(l) {
  const r = ref(l.kind, l.ref);
  const o = {kind:l.kind, ref:l.ref, name:r ? r.name : l.name, qty:l.qty, price:Math.max(0, +l.price || 0), cost:r ? unitCost(l.kind, l.ref) : (l.cost || 0)};
  if (l.kind === "pack") o.parts = r ? r.lines.map(x => [x.item, x.qty * l.qty]) : (l.parts || []);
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
    else if (l.kind === "pack") { const p = pack(l.ref); if (p) for (const x of p.lines) m[x.item] = (m[x.item] || 0) + x.qty * l.qty; }
  }
  return m;
}
function shortage(lines) {
  const m = need(lines);
  for (const id in m) { const it = item(id); const have = it ? Math.max(0, it.stock) : 0; if (m[id] > have) return tr("Only {0} of {1} in stock.", have, it ? it.name : id); }
  return "";
}
const parts = t => t.lines.flatMap(l => l.kind === "item" ? [[l.ref, l.qty]] : l.kind === "pack" ? (l.parts || []) : []);
function applyTx(t, dir) {
  if (t.type === "sale") { for (const [id, q] of parts(t)) { const it = item(id); if (it) it.stock -= q * dir; } return; }
  for (const l of t.lines) {
    const it = item(l.ref); if (!it) continue;
    if (dir > 0) { const old = Math.max(it.stock, 0); it.cost = old + l.qty > 0 ? Math.round((old * it.cost + l.qty * l.price) / (old + l.qty)) : l.price; }
    it.stock += l.qty * dir;
  }
}
function next(p) { S.seq[p] = (S.seq[p] || 0) + 1; return `${p}-${String(S.seq[p]).padStart(4, "0")}`; }

function blank() {
  return {
    v:1, sample:false, seq:{S:0, B:0},
    items: SEED.map(([id, name, price, cat]) => ({id:"i" + id, name, cat, price, cost:costOf(price), stock:0, img:`../img/${pad(id)}.jpg`, on:true})),
    packs: [
      {id:"p1", name:"Clinic Starter Pack", desc:"Everyday protection for one dental chair.", on:true, lines:[{item:"i13",qty:1},{item:"i11",qty:2},{item:"i8",qty:1},{item:"i5",qty:1},{item:"i28",qty:1},{item:"i4",qty:1}]},
      {id:"p2", name:"Student Kit · Stage 3", desc:"The basic tools for clinic sessions.", on:true, lines:[{item:"i18",qty:1},{item:"i20",qty:1},{item:"i21",qty:1},{item:"i17",qty:1},{item:"i43",qty:2},{item:"i14",qty:1}]},
      {id:"p3", name:"Sterilization Pack", desc:"Three pouch sizes for the autoclave.", on:true, lines:[{item:"i50",qty:1},{item:"i51",qty:1},{item:"i52",qty:1}]}
    ],
    courses: [
      {id:"c1", name:"Rubber Dam in 5 Minutes", price:15000, cost:0, url:"", desc:"Short video course with a printable guide.", on:true},
      {id:"c2", name:"Endodontics Basics · 4 Lessons", price:35000, cost:8000, url:"", desc:"Access, files, irrigation and obturation, step by step.", on:true},
      {id:"c3", name:"Composite Layering Workshop", price:60000, cost:22000, url:"", desc:"One-day hands-on workshop in Baghdad. Materials included.", on:true}
    ],
    tx: []
  };
}
function blankPriced() { const s = blank(); setPackPrices(s); return s; }
function setPackPrices(s) {
  const prev = S; S = s;
  for (const p of s.packs) if (!p.price) p.price = Math.round(packValue(p) * 0.9 / 500) * 500;
  S = prev;
}
function sample() {
  const s = blankPriced(); s.sample = true;
  const prev = S; S = s;
  let a = 20261208;
  const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const pick = arr => arr[Math.floor(rnd() * arr.length)];
  const today = sod(); const nowT = Date.now();
  const at = (d, h) => { const x = addDays(today, -d); x.setHours(h, Math.floor(rnd() * 60)); return Math.min(x.getTime(), nowT - 60000 * (1 + d)); };
  const buy = (d, list, party, paid, f) => {
    const lines = list.map(it => { const price = Math.round(it.cost * f() / 250) * 250; return {kind:"item", ref:it.id, name:it.name, qty:it.q, price, cost:price}; });
    const t = finalize({id:next("B"), type:"buy", at:at(d, 10), lines, party, phone:"", paid, status:"done", channel:"supplier"});
    applyTx(t, 1); s.tx.push(t);
  };
  const popular = ["i13","i11","i5","i8","i28","i22","i33"].map(item);
  buy(34, s.items.map(it => Object.assign(it, {q:12 + Math.floor(rnd() * 22)})), "Al-Rafidain Dental Trading", true, () => 0.95 + rnd() * 0.08);
  const people = ["Dr. Ali Hassan","Dr. Sara Kareem","Dr. Mustafa Adel","Noor (Stage 3)","Dr. Zainab Hadi","Ahmed (Stage 2)","Al-Shifa Clinic","Dr. Hiba Salim","Smile Dental Center","Yousif (Stage 4)"];
  const hourNow = new Date().getHours();
  for (let d = 33; d >= 0; d--) {
    if (d === 3) buy(3, ["i18","i43","i50","i14"].map(item).map(it => Object.assign(it, {q:10 + Math.floor(rnd() * 10)})), "Al-Rafidain Dental Trading", true, () => 0.97 + rnd() * 0.06);
    if (d === 15) buy(15, popular.map(it => Object.assign(it, {q:15 + Math.floor(rnd() * 12)})), "Baghdad Medical Supplies", false, () => 1 + rnd() * 0.07);
    const n = 1 + Math.floor(rnd() * 3) + (d % 7 === 4 ? 2 : 0);
    for (let k = 0; k < n; k++) {
      const h = 9 + Math.floor(rnd() * 11);
      if (d === 0 && h > Math.max(hourNow, 10)) continue;
      const lines = [];
      const m = 1 + Math.floor(rnd() * 3);
      for (let j = 0; j < m; j++) {
        const r = rnd(); let L;
        if (r < 0.1) { const p = pick(s.packs); L = {kind:"pack", ref:p.id, qty:1, price:p.price}; }
        else if (r < 0.17) { const c = pick(s.courses); L = {kind:"course", ref:c.id, qty:1, price:c.price}; }
        else { const it = rnd() < 0.55 ? pick(popular) : pick(s.items); L = {kind:"item", ref:it.id, qty:1 + Math.floor(rnd() * 3), price:it.price}; }
        if (!lines.some(x => x.kind === L.kind && x.ref === L.ref)) lines.push(L);
      }
      if (shortage(lines)) continue;
      const t = finalize({id:next("S"), type:"sale", at:at(d, h), lines:lines.map(mkLine), party:rnd() < 0.6 ? pick(people) : "", phone:"", paid:rnd() > 0.12, status:"done", channel:rnd() < 0.35 ? "shop" : "counter"});
      applyTx(t, 1); s.tx.push(t);
    }
  }
  s.items.forEach(it => delete it.q);
  const orders = [["Dr. Rusul Ahmed","+964 770 123 4567","Baghdad, Al-Karrada, near Babil Hotel",[["item","i13",2],["item","i11",3]]],["Hussein (Stage 3)","+964 780 987 6543","Pickup from store",[["pack","p2",1],["course","c1",1]]]];
  orders.forEach(([party, phone, address, ls], i) => {
    const t = finalize({id:next("S"), type:"sale", at:nowT - (i + 1) * 47 * 60000, lines:ls.map(([k, r, q]) => mkLine({kind:k, ref:r, qty:q, price:ref(k, r).price})), party, phone, address, paid:false, status:"new", channel:"shop"});
    s.tx.push(t);
  });
  s.tx.sort((x, y) => y.at - x.at);
  S = prev;
  return s;
}
function load() {
  try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && Array.isArray(j.items) && Array.isArray(j.tx)) return j; } catch {}
  return sample();
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch { toast(tr("Storage is full. Remove some photos or download a backup.")); return false; }
}

/* ---------- Cart (shop) ---------- */
let CART = (() => { try { return JSON.parse(localStorage.getItem(KEY + "-cart")) || []; } catch { return []; } })();
const saveCart = () => { try { localStorage.setItem(KEY + "-cart", JSON.stringify(CART)); } catch {} };
const CF = {name:"", phone:"", mode:"delivery", address:"", note:""};
function cartLines() {
  CART = CART.filter(c => { const r = ref(c.kind, c.ref); return r && r.on !== false; });
  return CART.map(c => { const r = ref(c.kind, c.ref); return {kind:c.kind, ref:c.ref, qty:c.qty, price:r.price, name:r.name, r}; });
}
const cartCount = () => CART.reduce((s, c) => s + c.qty, 0);
const cartTotal = () => cartLines().reduce((s, l) => s + l.qty * l.price, 0);

/* ---------- UI state ---------- */
let SHOPQ = "", STQ = "", PER = "7", RF = "all", RN = 60, FROMBUY = false;
const D = {sell:{lines:[], party:"", phone:"", paid:true}, buy:{lines:[], party:"", phone:"", paid:true}};
const dlg = () => $("#dlg");
function openDlg(html) { const d = dlg(); d.innerHTML = html; if (!d.open) d.showModal(); }
function closeDlg() { const d = dlg(); if (d.open) d.close(); }
let toastT;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2600); }
function route() { const [m, s] = (location.hash.slice(1) || "shop").split("/"); return m === "biz" ? ["biz", s || "overview"] : ["shop", s || "items"]; }
function go(h) { if (location.hash === h) render(); else location.hash = h; }

/* ---------- Shop views ---------- */
function vShop(sub) {
  const tabs = [["items", tr("Items"), S.items.filter(x => x.on).length], ["packs", tr("Packages"), S.packs.filter(x => x.on).length], ["courses", tr("Courses"), S.courses.filter(x => x.on).length]];
  return `<main class="wrap">
  <div class="head"><div><h1>${tr("Dental supplies, packages and courses")}</h1><p class="muted" style="margin-top:6px">${tr("Order single items, a ready package, or a course. Delivery across Iraq or pickup from the store.")}</p></div></div>
  <div class="sub"><nav class="chips" aria-label="${tr("Shop sections")}">${tabs.map(([k, l, n]) => `<a class="chip" href="#shop/${k}" ${sub === k ? 'aria-current="page"' : ""}>${l} · ${n}</a>`).join("")}</nav></div>
  ${sub === "packs" ? shopPacks() : sub === "courses" ? shopCourses() : `<input type="search" data-i="shopq" value="${esc(SHOPQ)}" placeholder="${tr("Search gloves, needles, trays…")}" aria-label="${tr("Search items")}" style="margin-bottom:14px"><div class="grid" id="sgrid">${itemCards()}</div>`}
  </main>${shopBar()}`;
}
function itemCards() {
  const q = SHOPQ.trim().toLowerCase();
  const list = S.items.filter(x => x.on && (!q || x.name.toLowerCase().includes(q) || tr(x.cat).toLowerCase().includes(q)));
  if (!list.length) return `<div class="empty" style="grid-column:1/-1"><h3>${tr("Nothing matches")}</h3><p>${tr("Try another word.")}</p></div>`;
  return list.map(it => {
    const st = Math.max(0, it.stock);
    return `<article class="card"><div class="ph"><img src="${esc(it.img)}" alt="" loading="lazy">${st === 0 ? `<span class="tag">${tr("Out of stock")}</span>` : st <= 3 ? `<span class="tag">${tr("Only {0} left", st)}</span>` : ""}</div>
    <div class="bd"><span class="note">${tr(it.cat)}</span><h3><bdi>${esc(it.name)}</bdi></h3>
    <div class="rw"><span class="price">${money(it.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="item:${it.id}" ${st ? "" : "disabled"} aria-label="${esc(tr("Add {0}", it.name))}">${tr("Add")}</button></div></div></article>`;
  }).join("");
}
function shopPacks() {
  const list = S.packs.filter(p => p.on);
  if (!list.length) return `<div class="empty"><h3>${tr("Nothing here yet")}</h3></div>`;
  return `<div class="grid">${list.map(p => {
    const v = packValue(p), a = avail("pack", p.id);
    return `<article class="card"><button class="cover pk" type="button" data-a="pview" data-v="${p.id}" aria-label="${esc(tr("See what is inside"))}: ${esc(p.name)}"><span>${IC.pack}<bdi>${esc(p.name)}</bdi></span></button>
    <div class="bd"><span class="note">${tr("{0} items", packCount(p))}${v > p.price ? ` · <b class="up">${tr("Save {0}", moneyT(v - p.price))}</b>` : ""}</span>${p.desc ? `<p class="muted">${esc(p.desc)}</p>` : ""}
    <div class="rw"><span class="price">${money(p.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="pack:${p.id}" ${a ? "" : "disabled"}>${a ? tr("Add") : tr("Sold out")}</button></div></div></article>`;
  }).join("")}</div>`;
}
function shopCourses() {
  const list = S.courses.filter(c => c.on);
  if (!list.length) return `<div class="empty"><h3>${tr("Nothing here yet")}</h3></div>`;
  return `<div class="grid">${list.map(c => `<article class="card"><div class="cover cs"><span>${IC.course}<bdi>${esc(c.name)}</bdi></span></div>
    <div class="bd"><span class="note">${tr("Online course")}</span>${c.desc ? `<p class="muted">${esc(c.desc)}</p>` : ""}
    <div class="rw"><span class="price">${money(c.price)}</span><button class="btn sm pri" type="button" data-a="cadd" data-v="course:${c.id}">${tr("Add")}</button></div></div></article>`).join("")}</div>`;
}
function shopBar() {
  const n = cartCount(); if (!n) return "";
  return `<div class="bar-act"><div class="sum">${moneyT(cartTotal())}<small>${tr("{0} in cart", n)}</small></div><button class="btn pri" type="button" data-a="cart">${tr("View cart")}</button></div>`;
}
function packDlg(id) {
  const p = pack(id); if (!p) return;
  const v = packValue(p), a = avail("pack", p.id);
  openDlg(`<div class="dlg"><header><h2><bdi>${esc(p.name)}</bdi></h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header>
  <div class="in"><h3>${tr("Package contents")}</h3><div class="list">${p.lines.map(l => { const it = item(l.item); return it ? `<div class="li">${thumb("item", it)}<div class="tx"><b><bdi>${esc(it.name)}</bdi></b><span class="note">${moneyT(it.price)}</span></div><div class="end"><b>× ${l.qty}</b></div></div>` : ""; }).join("")}</div>
  <div><div class="tot"><span>${tr("Bought one by one")}</span><s>${moneyT(v)}</s></div><div class="tot g"><span>${tr("Package price")}</span><span>${money(p.price)}</span></div>${v > p.price ? `<div class="tot up"><b>${tr("You save")}</b><b>${moneyT(v - p.price)}</b></div>` : ""}</div></div>
  <footer><button class="btn pri" type="button" data-a="cadd" data-v="pack:${p.id}" ${a ? "" : "disabled"}>${a ? tr("Add package") : tr("Sold out")}</button></footer></div>`);
}
function cartDlg() {
  const lines = cartLines();
  if (!lines.length) {
    openDlg(`<div class="dlg"><header><h2>${tr("Your cart")}</h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header><div class="in"><div class="empty"><h3>${tr("Your cart is empty")}</h3><p>${tr("Add items, packages or courses from the shop.")}</p></div></div></div>`);
    return;
  }
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  openDlg(`<div class="dlg"><header><h2>${tr("Your cart")}</h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header>
  <div class="in"><div class="list">${lines.map((l, i) => `<div class="li">${thumb(l.kind, l.r)}<div class="tx"><b><bdi>${esc(l.name)}</bdi></b><span class="note">${moneyT(l.qty * l.price)}</span></div>
    <div class="qty"><button type="button" data-a="cq" data-v="${i}:-1" aria-label="${tr("One less")}">−</button><span>${l.qty}</span><button type="button" data-a="cq" data-v="${i}:1" aria-label="${tr("One more")}">+</button></div></div>`).join("")}</div>
  <div class="tot g"><span>${tr("Total")}</span><span>${money(total)}</span></div>
  <h3>${tr("Your details")}</h3>
  <label class="f">${tr("Full name")}<input type="text" data-i="cf" data-k="name" value="${esc(CF.name)}" autocomplete="name"></label>
  <label class="f">${tr("Mobile number")}<input type="tel" data-i="cf" data-k="phone" value="${esc(CF.phone)}" inputmode="tel" autocomplete="tel" placeholder="0770 123 4567"></label>
  <div class="seg" role="group">${["delivery","pickup"].map(m => `<button type="button" data-a="cmode" data-v="${m}" aria-pressed="${CF.mode === m}">${m === "delivery" ? tr("Delivery") : tr("Pickup")}</button>`).join("")}</div>
  ${CF.mode === "delivery" ? `<label class="f">${tr("City and address")}<input type="text" data-i="cf" data-k="address" value="${esc(CF.address)}" placeholder="${tr("Baghdad, Al-Mansour, near…")}"></label>` : ""}
  <label class="f">${tr("Note (optional)")}<input type="text" data-i="cf" data-k="note" value="${esc(CF.note)}"></label></div>
  <footer><button class="btn pri" type="button" data-a="send">${tr("Send order · {0}", moneyT(total))}</button></footer></div>`);
}

/* ---------- Business views ---------- */
const bizHead = (t, s) => `<div class="head"><div><h1>${t}</h1>${s ? `<p class="muted" style="margin-top:6px">${s}</p>` : ""}</div></div>`;
function vBiz(sub) {
  const w = S.tx.filter(t => t.status === "new").length;
  const tabs = [["overview","Overview"],["sell","Sell"],["buy","Buy"],["stock","Stock"],["receipts","Receipts"],["offers","Packages & courses"],["backup","Backup"]];
  const body = {overview:vOverview, sell:() => vDraft("sell"), buy:() => vDraft("buy"), stock:vStock, receipts:vReceipts, offers:vOffers, backup:vBackup}[sub] || vOverview;
  return `<main class="wrap"><div class="sub"><nav class="chips" aria-label="${tr("Business sections")}">${tabs.map(([k, l]) => `<a class="chip" href="#biz/${k}" ${sub === k ? 'aria-current="page"' : ""}>${tr(l)}${k === "receipts" && w ? ` <span class="pill p-new">${w}</span>` : ""}</a>`).join("")}</nav></div>
  ${S.sample ? `<div class="banner"><span>${tr("You are looking at sample data, so you can try everything safely.")}</span><a class="btn sm" href="#biz/backup">${tr("Start fresh")}</a></div>` : ""}
  ${body()}</main>${sub === "sell" || sub === "buy" ? `<div class="bar-act" id="bar">${draftBar(sub)}</div>` : ""}`;
}
function stats(f, t) {
  let sales = 0, cost = 0, n = 0, buy = 0;
  for (const x of S.tx) {
    if (x.status !== "done" || x.at < f || x.at >= t) continue;
    if (x.type === "sale") { sales += x.total; cost += x.costTotal; n++; } else buy += x.total;
  }
  return {sales, profit:sales - cost, n, buy};
}
function range(p) {
  if (p === "all") return [0, Infinity, 0, 0];
  const n = p === "today" ? 1 : +p;
  const from = addDays(sod(), -(n - 1)), pf = addDays(from, -n);
  return [from.getTime(), Infinity, pf.getTime(), from.getTime()];
}
function vOverview() {
  const [f, t, pf, pt] = range(PER);
  const a = stats(f, t), b = PER === "all" ? null : stats(pf, pt);
  const cmp = {today:"vs yesterday", "7":"vs previous 7 days", "30":"vs previous 30 days"}[PER];
  const ch = (x, y) => { if (!b || !y) return ""; const pc = Math.round((x - y) / Math.abs(y) * 100); return `<small class="chg ${pc >= 0 ? "up" : "dn"}">${pc >= 0 ? "▲" : "▼"} ${Math.abs(pc)}% ${tr(cmp)}</small>`; };
  const val = S.items.reduce((s, i) => s + Math.max(0, i.stock) * i.cost, 0);
  const units = S.items.reduce((s, i) => s + Math.max(0, i.stock), 0);
  const waiting = S.tx.filter(x => x.status === "new");
  const unpaidS = S.tx.filter(x => x.status === "done" && !x.paid && x.type === "sale");
  const unpaidB = S.tx.filter(x => x.status === "done" && !x.paid && x.type === "buy");
  const low = S.items.filter(i => i.on && i.stock <= LOW).sort((x, y) => x.stock - y.stock);
  const best = topSellers(f, t);
  const per = [["today","Today"],["7","7 days"],["30","30 days"],["all","All time"]];
  return `${bizHead(tr("Hello Yusf"), tr("Here is how the business is doing."))}
  <div class="seg" role="group" aria-label="${tr("Period")}" style="margin-bottom:14px">${per.map(([k, l]) => `<button type="button" data-a="per" data-v="${k}" aria-pressed="${PER === k}">${tr(l)}</button>`).join("")}</div>
  <div class="big">
    <div class="fig hero"><span>${tr("Profit")}</span><b>${money(a.profit)}</b>${ch(a.profit, b && b.profit)}<small>${tr("Margin {0}%", a.sales ? Math.round(a.profit / a.sales * 100) : 0)}</small></div>
    <div class="fig"><span>${tr("Sales")}</span><b>${money(a.sales)}</b>${ch(a.sales, b && b.sales)}<small class="muted">${tr("{0} receipts", a.n)}</small></div>
    <div class="fig"><span>${tr("Bought")}</span><b>${money(a.buy)}</b><small class="muted">${tr("Spent on stock")}</small></div>
    <div class="fig"><span>${tr("Stock value")}</span><b>${money(val)}</b><small class="muted">${tr("{0} units at cost", num(units))}</small></div>
  </div>
  ${waiting.length ? `<section class="panel" style="margin-bottom:14px"><div class="head" style="margin-bottom:10px"><h2>${tr("New shop orders")}</h2><span class="pill p-new">${waiting.length}</span></div><div class="list">${waiting.map(txRow).join("")}</div></section>` : ""}
  <div class="two">
    <section class="panel"><h2>${tr("Sales and profit, last 14 days")}</h2>${bars()}</section>
    <section class="panel"><h2>${tr("Best sellers")}</h2><p class="note" style="margin:2px 0 10px">${tr("By profit in this period.")}</p>
      ${best.length ? `<div class="list">${best.map(x => `<div class="li">${thumb(x.kind, ref(x.kind, x.ref))}<div class="tx"><b><bdi>${esc(x.name)}</bdi></b><span class="note">${tr("{0} sold · {1}", x.q, moneyT(x.s))}</span></div><div class="end"><b class="up">+${num(x.p)}</b></div></div>`).join("")}</div>` : `<p class="muted">${tr("No sales in this period.")}</p>`}</section>
    <section class="panel"><h2>${tr("Running low")}</h2><p class="note" style="margin:2px 0 10px">${tr("{0} or fewer left.", LOW)}</p>
      ${low.length ? `<div class="list">${low.slice(0, 8).map(i => `<div class="li">${thumb("item", i)}<div class="tx"><b><bdi>${esc(i.name)}</bdi></b><span class="note ${i.stock <= 0 ? "dn" : ""}">${i.stock <= 0 ? tr("Out of stock") : `${i.stock} ${tr("left")}`}</span></div><button class="btn sm" type="button" data-a="restock" data-v="${i.id}">${tr("Restock")}</button></div>`).join("")}</div>` : `<p class="muted">${tr("All items have more than {0}.", LOW)}</p>`}</section>
    <section class="panel"><h2>${tr("Money owed")}</h2>
      <div class="list" style="margin-top:10px">
        <button class="li" type="button" data-a="rf" data-v="unpaid"><div class="tx"><b>${tr("Customers owe you")}</b><span class="note">${tr("{0} unpaid receipts", unpaidS.length)}</span></div><div class="end"><b class="up">${money(unpaidS.reduce((s, x) => s + x.total, 0))}</b></div></button>
        <button class="li" type="button" data-a="rf" data-v="unpaid"><div class="tx"><b>${tr("You owe suppliers")}</b><span class="note">${tr("{0} unpaid receipts", unpaidB.length)}</span></div><div class="end"><b class="dn">${money(unpaidB.reduce((s, x) => s + x.total, 0))}</b></div></button>
      </div></section>
  </div>`;
}
function bars() {
  const s = sod(), days = [];
  for (let i = 13; i >= 0; i--) { const d = addDays(s, -i); days.push({d, ...stats(d.getTime(), addDays(d, 1).getTime())}); }
  const mx = Math.max(1, ...days.map(x => x.sales));
  const ts = days.reduce((q, x) => q + x.sales, 0), tp = days.reduce((q, x) => q + x.profit, 0);
  return `<div class="key" style="margin-top:8px"><span><i style="background:var(--blue2);outline:1px solid var(--blue)"></i>${tr("Sales")}</span><span><i style="background:var(--green)"></i>${tr("Profit")}</span></div>
  <div class="bars" role="img" aria-label="${esc(tr("14 days: sales {0}, profit {1}", moneyT(ts), moneyT(tp)))}">${days.map((x, i) => `<div class="bar${i === 13 ? " today" : ""}" title="${fmtDate(x.d)} · ${moneyT(x.sales)} · ${tr("Profit {0}", moneyT(x.profit))}"><i style="height:${Math.max(2, x.sales / mx * 100)}%"><em style="height:${x.sales ? Math.max(0, x.profit) / x.sales * 100 : 0}%"></em></i></div>`).join("")}</div>
  <div class="bl" aria-hidden="true">${days.map(x => `<span>${x.d.getDate()}</span>`).join("")}</div>
  <p class="note" style="margin-top:8px">${tr("14 days: sales {0}, profit {1}", moneyT(ts), moneyT(tp))}</p>`;
}
function topSellers(f, t) {
  const m = {};
  for (const x of S.tx) {
    if (x.type !== "sale" || x.status !== "done" || x.at < f || x.at >= t) continue;
    for (const l of x.lines) { const k = l.kind + l.ref; const o = m[k] || (m[k] = {name:l.name, kind:l.kind, ref:l.ref, q:0, s:0, p:0}); o.q += l.qty; o.s += l.qty * l.price; o.p += l.qty * (l.price - l.cost); }
  }
  return Object.values(m).sort((a, b) => b.p - a.p).slice(0, 5);
}
function pillOf(t) {
  if (t.status === "new") return `<span class="pill p-new">${tr("Waiting")}</span>`;
  if (t.status === "cancelled") return `<span class="pill p-off">${tr("Cancelled")}</span>`;
  return t.type === "sale" ? `<span class="pill p-sale">${tr("Sale")}</span>` : `<span class="pill p-buy">${tr("Purchase")}</span>`;
}
function txRow(t) {
  const p = t.total - t.costTotal;
  return `<button class="li" type="button" data-a="rc" data-v="${t.id}"><div class="tx"><b>${t.id} ${pillOf(t)}</b><span class="note">${fmtTime(t.at)}${t.party ? ` · <bdi>${esc(t.party)}</bdi>` : ""}${t.status === "done" && !t.paid ? ` · <b class="dn">${tr("Not paid")}</b>` : ""}</span></div>
  <div class="end"><b class="${t.type === "buy" ? "dn" : ""}">${money(t.total)}</b>${t.type === "sale" && t.status === "done" ? `<div class="note up">+${num(p)} ${tr("profit")}</div>` : ""}</div></button>`;
}

/* Sell and Buy share one receipt editor */
function vDraft(m) {
  const sell = m === "sell", d = D[m];
  return `${bizHead(sell ? tr("New sale") : tr("New purchase"), sell ? tr("For customers in the store or on the phone. Stock goes down when you save.") : tr("Record stock you bought from a supplier. Stock goes up and the cost price updates."))}
  <div class="two">
    <div><label class="f">${sell ? tr("Add to the receipt") : tr("What did you buy?")}<input type="search" data-i="dq" data-m="${m}" placeholder="${sell ? tr("Search items, packages, courses…") : tr("Search items…")}" autocomplete="off"></label>
      <div id="dres" style="margin-top:10px">${draftResults(m, "")}</div>
      ${sell ? "" : `<button class="btn" type="button" data-a="inew" data-v="buy" style="margin-top:10px">${tr("+ New item")}</button>`}</div>
    <div class="panel"><h2>${tr("Receipt")}</h2><div id="dlines">${draftLines(m)}</div>
      <div style="display:grid;gap:10px;margin-top:14px">
        <label class="f">${sell ? tr("Customer (optional)") : tr("Supplier (optional)")}<input type="text" data-i="dset" data-m="${m}" data-k="party" value="${esc(d.party)}"></label>
        ${sell ? `<label class="f">${tr("Phone (optional)")}<input type="tel" inputmode="tel" data-i="dset" data-m="${m}" data-k="phone" value="${esc(d.phone)}"></label>` : ""}
        <label class="ck"><input type="checkbox" data-i="dpaid" data-m="${m}" ${d.paid ? "checked" : ""}> ${sell ? tr("Customer paid now") : tr("I paid the supplier")}</label>
      </div></div>
  </div>`;
}
function draftResults(m, q) {
  q = q.trim().toLowerCase();
  const sell = m === "sell";
  let list = [];
  const add = (kind, r) => list.push([kind, r]);
  if (q) {
    S.items.filter(i => i.name.toLowerCase().includes(q) && (i.on || !sell)).forEach(i => add("item", i));
    if (sell) { S.packs.filter(p => p.on && p.name.toLowerCase().includes(q)).forEach(p => add("pack", p)); S.courses.filter(c => c.on && c.name.toLowerCase().includes(q)).forEach(c => add("course", c)); }
  } else if (sell) { S.packs.filter(p => p.on).forEach(p => add("pack", p)); S.courses.filter(c => c.on).forEach(c => add("course", c)); }
  else S.items.filter(i => i.on && i.stock <= LOW).sort((a, b) => a.stock - b.stock).slice(0, 6).forEach(i => add("item", i));
  list = list.slice(0, 8);
  const hint = !q ? `<p class="note" style="margin-bottom:8px">${sell ? tr("Type a name to find an item.") : (list.length ? tr("Suggested: running low") : tr("Type a name to find an item."))}</p>` : "";
  if (!list.length) return hint || `<p class="muted">${tr("No results.")}</p>`;
  return `${hint}<div class="list">${list.map(([k, r]) => {
    const info = sell ? `${moneyT(r.price)}${k === "course" ? "" : ` · ${tr("{0} in stock", avail(k, r.id))}`}` : `${tr("Cost now {0}", moneyT(r.cost))} · ${tr("{0} in stock", r.stock)}`;
    return `<button class="li" type="button" data-a="dadd" data-v="${m}|${k}|${r.id}">${thumb(k, r)}<div class="tx"><b><bdi>${esc(r.name)}</bdi></b><span class="note">${k !== "item" ? (k === "pack" ? tr("Package") : tr("Course")) + " · " : ""}${info}</span></div><div class="end"><b style="font-size:22px;color:var(--blue)">+</b></div></button>`;
  }).join("")}</div>`;
}
function draftLines(m) {
  const d = D[m], sell = m === "sell";
  if (!d.lines.length) return `<div class="empty" style="margin-top:10px"><p>${tr("Tap an item to add it.")}</p></div>`;
  return `<div class="lines">${d.lines.map((l, i) => {
    const r = ref(l.kind, l.ref);
    const info = sell ? (l.kind === "course" ? tr("Course") : tr("{0} in stock", avail(l.kind, l.ref))) : tr("Cost now {0}", moneyT(r ? r.cost : 0));
    return `<div class="ln"><div><b><bdi>${esc(r ? r.name : "?")}</bdi></b><div class="note">${info}</div></div><button class="x" type="button" data-a="ddel" data-v="${m}|${i}" aria-label="${tr("Remove")}">×</button>
    <div class="ctl">${sell ? `<div class="qty"><button type="button" data-a="dqty" data-v="${m}|${i}|-1" aria-label="${tr("One less")}">−</button><span>${l.qty}</span><button type="button" data-a="dqty" data-v="${m}|${i}|1" aria-label="${tr("One more")}">+</button></div>`
      : `<input type="number" inputmode="numeric" min="1" data-i="dline" data-m="${m}" data-n="${i}" data-k="qty" value="${l.qty}" aria-label="${tr("Quantity")}" class="qin">`}
      <span class="note">×</span><input type="number" inputmode="numeric" min="0" step="250" data-i="dline" data-m="${m}" data-n="${i}" data-k="price" value="${l.price}" aria-label="${sell ? tr("Unit price") : tr("Unit cost")}" class="pin">
      <b class="lt" id="lt-${i}">${num(l.qty * l.price)}</b></div></div>`;
  }).join("")}</div>`;
}
function draftBar(m) {
  const d = D[m];
  const t = d.lines.reduce((s, l) => s + l.qty * l.price, 0);
  const sub = m === "sell" ? tr("Profit {0}", moneyT(t - d.lines.reduce((s, l) => s + l.qty * unitCost(l.kind, l.ref), 0))) : tr("{0} lines", d.lines.length);
  return `<div class="sum">${moneyT(t)}<small>${sub}</small></div><button class="btn ${m === "sell" ? "go" : "pri"}" type="button" data-a="dsave" data-v="${m}" ${d.lines.length ? "" : "disabled"}>${m === "sell" ? tr("Save sale") : tr("Save purchase")}</button>`;
}
function draftAdd(m, k, id) {
  const d = D[m], r = ref(k, id); if (!r) return;
  const ex = d.lines.find(l => l.kind === k && l.ref === id);
  if (ex) ex.qty++;
  else d.lines.push({kind:k, ref:id, qty:1, price:m === "sell" ? r.price : r.cost});
  if (m === "sell") { const s = shortage(d.lines); if (s) toast(s); }
}

function vStock() {
  const val = S.items.reduce((s, i) => s + Math.max(0, i.stock) * i.cost, 0);
  const units = S.items.reduce((s, i) => s + Math.max(0, i.stock), 0);
  return `${bizHead(tr("Stock list"), tr("{0} items · {1} units · worth {2} at cost", S.items.length, num(units), moneyT(val)))}
  <div class="pick"><input type="search" data-i="stq" value="${esc(STQ)}" placeholder="${tr("Search stock…")}" aria-label="${tr("Search stock…")}"><button class="btn pri" type="button" data-a="inew">${tr("+ New item")}</button></div>
  <div class="list" id="stl">${stockRows()}</div>`;
}
function stockRows() {
  const q = STQ.trim().toLowerCase();
  const list = S.items.filter(i => !q || i.name.toLowerCase().includes(q)).sort((a, b) => (a.stock > LOW) - (b.stock > LOW) || a.name.localeCompare(b.name));
  if (!list.length) return `<p class="muted" style="padding:14px">${tr("No results.")}</p>`;
  return list.map(i => {
    const mg = i.price ? Math.round((i.price - i.cost) / i.price * 100) : 0;
    const cls = i.stock <= 0 ? "p-buy" : i.stock <= LOW ? "p-new" : "p-sale";
    return `<button class="li" type="button" data-a="iedit" data-v="${i.id}">${thumb("item", i)}<div class="tx"><b><bdi>${esc(i.name)}</bdi></b><span class="note">${tr("Cost {0}", num(i.cost))} · ${tr("Price {0}", num(i.price))} · ${mg}%${i.on ? "" : " · " + tr("Hidden")}</span></div>
    <div class="end"><span class="pill ${cls}" style="font-size:15px">${i.stock}</span><div class="note">${tr("in stock")}</div></div></button>`;
  }).join("");
}
function itemDlg(id, fromBuy) {
  const it = id ? item(id) : {id:"", name:"", cat:CATS[0], price:0, cost:0, stock:0, img:"", on:true};
  FROMBUY = !!fromBuy;
  openDlg(`<form class="dlg" id="itemF" data-id="${it.id}"><header><h2>${id ? tr("Edit item") : tr("New item")}</h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header>
  <div class="in">
    ${it.img ? `<img id="iprev" src="${esc(it.img)}" alt="" style="width:110px;height:110px;object-fit:contain;background:#fff;border-radius:12px;border:1px solid var(--line)">` : `<img id="iprev" alt="" hidden style="width:110px;height:110px;object-fit:contain;background:#fff;border-radius:12px">`}
    <label class="f">${tr("Name")}<input type="text" name="name" value="${esc(it.name)}" required></label>
    <label class="f">${tr("Category")}<select name="cat">${CATS.map(c => `<option value="${c}" ${c === it.cat ? "selected" : ""}>${tr(c)}</option>`).join("")}</select></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Selling price (IQD)")}<input type="number" inputmode="numeric" name="price" value="${it.price || ""}" min="0" step="250"></label>
    <label class="f">${tr("Cost price (IQD)")}<input type="number" inputmode="numeric" name="cost" value="${it.cost || ""}" min="0" step="250"></label></div>
    <p class="note">${tr("Updates by itself each time you record a purchase.")}</p>
    <label class="f">${tr("Stock count")}<input type="number" inputmode="numeric" name="stock" value="${it.stock}" step="1"></label>
    <p class="note">${tr("Use Buy to add stock you paid for. Change this only to correct a count.")}</p>
    <label class="f">${tr("Photo")}<input type="file" accept="image/*" data-i="photo"></label>
    <label class="ck"><input type="checkbox" name="on" ${it.on ? "checked" : ""}> ${tr("Show in the shop")}</label>
  </div>
  <footer><button class="btn pri" type="button" data-a="isave">${tr("Save")}</button></footer></form>`);
}
let PHOTO = null;

function vOffers() {
  const sold = (k, id) => S.tx.reduce((s, t) => t.type === "sale" && t.status === "done" ? s + t.lines.reduce((q, l) => q + (l.kind === k && l.ref === id ? l.qty : 0), 0) : s, 0);
  return `${bizHead(tr("Packages & courses"), tr("What you sell besides single items."))}
  <div class="two">
    <section><div class="head" style="align-items:center"><h2>${tr("Packages")}</h2><button class="btn sm pri" type="button" data-a="pedit" data-v="">${tr("+ New package")}</button></div>
      <div class="list">${S.packs.map(p => `<button class="li" type="button" data-a="pedit" data-v="${p.id}">${thumb("pack")}<div class="tx"><b><bdi>${esc(p.name)}</bdi></b><span class="note">${tr("{0} items", packCount(p))} · ${tr("{0} sold", sold("pack", p.id))}${p.on ? "" : " · " + tr("Hidden")}</span></div>
        <div class="end"><b>${money(p.price)}</b><div class="note up">${tr("Profit {0}", num(p.price - packCost(p)))}</div></div></button>`).join("") || `<p class="muted" style="padding:14px">${tr("Nothing here yet")}</p>`}</div></section>
    <section><div class="head" style="align-items:center"><h2>${tr("Courses")}</h2><button class="btn sm pri" type="button" data-a="cedit" data-v="">${tr("+ New course")}</button></div>
      <div class="list">${S.courses.map(c => `<button class="li" type="button" data-a="cedit" data-v="${c.id}">${thumb("course")}<div class="tx"><b><bdi>${esc(c.name)}</bdi></b><span class="note">${tr("{0} sold", sold("course", c.id))}${c.on ? "" : " · " + tr("Hidden")}</span></div>
        <div class="end"><b>${money(c.price)}</b><div class="note up">${tr("Profit {0}", num(c.price - (c.cost || 0)))}</div></div></button>`).join("") || `<p class="muted" style="padding:14px">${tr("Nothing here yet")}</p>`}</div></section>
  </div>`;
}
let PD = null;
function packEditDlg(id) {
  if (id !== undefined) { const p = id ? pack(id) : null; PD = p ? JSON.parse(JSON.stringify(p)) : {id:"", name:"", price:0, desc:"", on:true, lines:[{item:S.items[0].id, qty:1}]}; }
  const opts = sel => S.items.map(i => `<option value="${i.id}" ${i.id === sel ? "selected" : ""}>${esc(i.name)}</option>`).join("");
  openDlg(`<form class="dlg" id="packF"><header><h2>${PD.id ? tr("Edit package") : tr("New package")}</h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header>
  <div class="in">
    <label class="f">${tr("Name")}<input type="text" data-i="pd" data-k="name" value="${esc(PD.name)}"></label>
    <label class="f">${tr("Price (IQD)")}<input type="number" inputmode="numeric" data-i="pd" data-k="price" value="${PD.price || ""}" min="0" step="500"></label>
    <label class="f">${tr("Short description")}<input type="text" data-i="pd" data-k="desc" value="${esc(PD.desc)}"></label>
    <h3>${tr("Contents")}</h3>
    ${PD.lines.map((l, i) => `<div class="pick" style="margin:0"><select data-i="pdl" data-n="${i}" data-k="item" aria-label="${tr("Name")}">${opts(l.item)}</select><input type="number" inputmode="numeric" min="1" data-i="pdl" data-n="${i}" data-k="qty" value="${l.qty}" style="width:76px;flex:none" aria-label="${tr("Quantity")}"><button class="x" type="button" data-a="pdrm" data-v="${i}" aria-label="${tr("Remove")}">×</button></div>`).join("")}
    <button class="btn" type="button" data-a="pdadd">${tr("+ Add an item")}</button>
    <p class="panel note" id="pdsum">${pdSum()}</p>
    <label class="ck"><input type="checkbox" data-i="pdon" ${PD.on ? "checked" : ""}> ${tr("Show in the shop")}</label>
  </div>
  <footer>${PD.id ? `<button class="btn no" type="button" data-a="pdel">${tr("Delete")}</button>` : ""}<button class="btn pri" type="button" data-a="psave">${tr("Save")}</button></footer></form>`);
}
function pdSum() { const v = packValue(PD), c = packCost(PD); return tr("At shop prices {0} · Cost {1} · Profit per package {2}", moneyT(v), moneyT(c), moneyT((+PD.price || 0) - c)); }
function courseDlg(id) {
  const c = id ? course(id) : {id:"", name:"", price:0, cost:0, url:"", desc:"", on:true};
  openDlg(`<form class="dlg" id="courseF" data-id="${c.id}"><header><h2>${id ? tr("Edit course") : tr("New course")}</h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header>
  <div class="in">
    <label class="f">${tr("Name")}<input type="text" name="name" value="${esc(c.name)}"></label>
    <div class="two" style="gap:10px"><label class="f">${tr("Price (IQD)")}<input type="number" inputmode="numeric" name="price" value="${c.price || ""}" min="0" step="500"></label>
    <label class="f">${tr("Cost per student (IQD)")}<input type="number" inputmode="numeric" name="cost" value="${c.cost || 0}" min="0" step="500"></label></div>
    <p class="note">${tr("Teacher share, certificate, materials. Use 0 if none.")}</p>
    <label class="f">${tr("Video or group link")}<input type="url" name="url" value="${esc(c.url)}" placeholder="https://"></label>
    <label class="f">${tr("Short description")}<textarea name="desc">${esc(c.desc)}</textarea></label>
    <label class="ck"><input type="checkbox" name="on" ${c.on ? "checked" : ""}> ${tr("Show in the shop")}</label>
  </div>
  <footer>${c.id ? `<button class="btn no" type="button" data-a="cdel" data-v="${c.id}">${tr("Delete")}</button>` : ""}<button class="btn pri" type="button" data-a="csave">${tr("Save")}</button></footer></form>`);
}

function vReceipts() {
  const fl = {all:() => true, sale:t => t.type === "sale" && t.status === "done", buy:t => t.type === "buy" && t.status === "done", new:t => t.status === "new", unpaid:t => t.status === "done" && !t.paid, cancelled:t => t.status === "cancelled"};
  const labels = [["all","All"],["sale","Sales"],["buy","Bought"],["new","Waiting"],["unpaid","Not paid"],["cancelled","Cancelled"]];
  const list = S.tx.filter(fl[RF] || fl.all);
  return `${bizHead(tr("Receipts"))}
  <div class="seg" role="group" aria-label="${tr("Receipt filter")}" style="margin-bottom:14px">${labels.map(([k, l]) => `<button type="button" data-a="rf" data-v="${k}" aria-pressed="${RF === k}">${tr(l)} · ${S.tx.filter(fl[k]).length}</button>`).join("")}</div>
  ${list.length ? `<div class="list">${list.slice(0, RN).map(txRow).join("")}</div>${list.length > RN ? `<button class="btn wide" type="button" data-a="more" style="margin-top:12px">${tr("Show more")}</button>` : ""}` : `<div class="empty"><p>${tr("No receipts here.")}</p></div>`}`;
}
function rcDlg(id) {
  const t = S.tx.find(x => x.id === id); if (!t) return;
  const sale = t.type === "sale";
  openDlg(`<div class="dlg"><header><h2>${sale ? (t.channel === "shop" && t.status === "new" ? tr("Shop order") : tr("Sale receipt")) : tr("Purchase receipt")}</h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header>
  <div class="in rc">
    <div class="hd"><img src="../img/logo.jpg" alt="Vertex Dental Supply"><b style="font-size:18px">${t.id}</b><span class="note">${fmtTime(t.at)}${sale ? ` · ${t.channel === "shop" ? tr("Online shop") : tr("Counter")}` : ""}</span><div>${pillOf(t)}</div></div>
    ${t.party || t.phone || t.address || t.note ? `<div>${t.party ? `<div><span class="muted">${sale ? tr("Customer") : tr("Supplier")}:</span> <b><bdi>${esc(t.party)}</bdi></b></div>` : ""}${t.phone ? `<div><a href="tel:${esc(t.phone.replace(/[^\d+]/g, ""))}" dir="ltr">${esc(t.phone)}</a></div>` : ""}${t.address ? `<div class="muted">${esc(t.address)}</div>` : ""}${t.note ? `<div class="muted">${esc(t.note)}</div>` : ""}</div>` : ""}
    <table>${t.lines.map(l => `<tr><td><bdi>${esc(l.name)}</bdi><div class="note">${l.qty} × ${moneyT(l.price)}</div></td><td>${moneyT(l.qty * l.price)}</td></tr>`).join("")}</table>
    <div class="tot g"><span>${tr("Total")}</span><span>${money(t.total)}</span></div>
    <div class="tot"><span>${tr("Payment")}</span><span>${t.paid ? tr("Paid") : `<b class="dn">${tr("Not paid")}</b>`}</span></div>
    ${sale && t.status !== "cancelled" ? `<div class="tot noprint"><span>${tr("Profit (only you see this)")}</span><b class="up">${moneyT(t.total - t.costTotal)}</b></div>` : ""}
  </div>
  <footer>${t.status === "new" ? `<button class="btn go" type="button" data-a="confirm" data-v="${t.id}" style="flex-basis:100%">${tr("Confirm order")}</button>` : ""}
    <button class="btn" type="button" data-a="print">${tr("Print")}</button>
    ${t.status !== "cancelled" ? `<button class="btn" type="button" data-a="paid" data-v="${t.id}">${t.paid ? tr("Mark not paid") : tr("Mark paid")}</button><button class="btn no" type="button" data-a="cancel" data-v="${t.id}">${tr("Cancel receipt")}</button>` : ""}</footer></div>`);
}

function vBackup() {
  return `${bizHead(tr("Backup & export"), tr("Your data is saved in this browser on this phone. Download a backup every week, and before you clear Safari."))}
  <div class="list">
    <button class="li" type="button" data-a="csv" data-v="rc"><div class="tx"><b>${tr("Download all receipts (opens in Excel)")}</b></div><span aria-hidden="true">↓</span></button>
    <button class="li" type="button" data-a="csv" data-v="st"><div class="tx"><b>${tr("Download stock list (opens in Excel)")}</b></div><span aria-hidden="true">↓</span></button>
    <button class="li" type="button" data-a="json"><div class="tx"><b>${tr("Download full backup")}</b></div><span aria-hidden="true">↓</span></button>
    <label class="li" style="cursor:pointer;position:relative"><div class="tx"><b>${tr("Restore from a backup file")}</b></div><span aria-hidden="true">↑</span><input type="file" accept=".json,application/json" data-i="restore" class="vh"></label>
  </div>
  <h2 style="margin:26px 0 10px">${tr("Start using it for real")}</h2>
  <div class="panel" style="display:grid;gap:12px"><p>${tr("Start fresh deletes every receipt and sets all stock to 0. Your items, prices, packages and courses stay. Then record what you have with Buy.")}</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn no" type="button" data-a="fresh">${tr("Start fresh")}</button><button class="btn" type="button" data-a="resample">${tr("Load sample data again")}</button></div></div>`;
}
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], {type}));
  const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
const csvCell = v => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const csv = rows => "﻿" + rows.map(r => r.map(csvCell).join(",")).join("\n");
const stamp = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

/* ---------- Render ---------- */
let lastRoute = "";
function render() {
  const [m, s] = route();
  $("#mode").innerHTML = `<a href="#shop" ${m === "shop" ? 'aria-current="page"' : ""}>${tr("Shop")}</a><a href="#biz" ${m === "biz" ? 'aria-current="page"' : ""}>${tr("Business")}</a>`;
  $("#view").innerHTML = m === "biz" ? vBiz(s) : vShop(s);
  $("#cartBtn").hidden = m === "biz";
  const n = cartCount(), b = $("#cartN"); b.hidden = !n; b.textContent = n;
  const r = m + "/" + s; if (r !== lastRoute) { if (lastRoute) window.scrollTo(0, 0); lastRoute = r; }
}
function applyLang() {
  const h = document.documentElement; h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
  const b = $("#langBtn"); b.textContent = lang === "ar" ? "EN" : "ع"; b.lang = lang === "ar" ? "en" : "ar";
  b.setAttribute("aria-label", lang === "ar" ? tr("Switch to English") : tr("Switch to Arabic"));
  $("#cartBtn").setAttribute("aria-label", tr("Cart"));
  document.querySelector(".logo").setAttribute("aria-label", tr("Vertex Dental Supply home"));
}
function updateDraftTotals(m) {
  const bar = $("#bar"); if (bar) bar.innerHTML = draftBar(m);
  D[m].lines.forEach((l, i) => { const e = document.getElementById("lt-" + i); if (e) e.textContent = num(l.qty * l.price); });
}
function arm(b) {
  if (b.dataset.armed) return true;
  b.dataset.armed = "1"; const old = b.textContent; b.textContent = tr("Tap again to confirm");
  setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = old; } }, 3500);
  return false;
}
function shrink(file) {
  return new Promise((ok, no) => {
    const fr = new FileReader();
    fr.onerror = no;
    fr.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => {
      const k = Math.min(1, 480 / Math.max(im.width, im.height)); const c = document.createElement("canvas");
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      ok(c.toDataURL("image/jpeg", 0.82)); }; im.src = fr.result; };
    fr.readAsDataURL(file);
  });
}

/* ---------- Actions ---------- */
const A = {
  close: closeDlg,
  cart: cartDlg,
  pview: v => packDlg(v),
  cadd(v) {
    const [k, id] = v.split(":");
    const c = CART.find(x => x.kind === k && x.ref === id);
    const trial = cartLines().map(l => ({...l})); const t = trial.find(l => l.kind === k && l.ref === id);
    if (t) t.qty++; else trial.push({kind:k, ref:id, qty:1});
    const s = shortage(trial); if (s) return toast(s);
    if (c) c.qty++; else CART.push({kind:k, ref:id, qty:1});
    saveCart(); toast(`${tr("Added")} · ${ref(k, id).name}`);
    if (dlg().open) closeDlg();
    render();
  },
  cq(v) {
    const [i, d] = v.split(":").map(Number); const c = CART[i]; if (!c) return;
    if (d > 0) { const trial = CART.map(x => ({...x})); trial[i].qty++; const s = shortage(trial); if (s) return toast(s); }
    c.qty += d; if (c.qty <= 0) CART.splice(i, 1);
    saveCart(); cartDlg(); render();
  },
  cmode(v) { CF.mode = v; cartDlg(); },
  send() {
    const lines = cartLines(); if (!lines.length) return;
    if (CF.name.trim().length < 2) return toast(tr("Enter your full name."));
    if (CF.phone.replace(/\D/g, "").length < 10) return toast(tr("Enter a mobile number, such as 770 123 4567."));
    if (CF.mode === "delivery" && CF.address.trim().length < 4) return toast(tr("Enter your city and address."));
    const s = shortage(lines); if (s) return toast(s);
    const t = finalize({id:next("S"), type:"sale", at:Date.now(), lines:lines.map(mkLine), party:CF.name.trim(), phone:CF.phone.trim(), address:CF.mode === "delivery" ? CF.address.trim() : tr("Pickup"), note:CF.note.trim(), paid:false, status:"new", channel:"shop"});
    S.tx.unshift(t); save(); CART = []; saveCart(); CF.note = "";
    openDlg(`<div class="dlg"><header><h2>${tr("Order sent")}</h2><button class="x" type="button" data-a="close" aria-label="${tr("Close")}">×</button></header><div class="in" style="text-align:center;padding:28px 18px"><div style="font-size:44px;line-height:1;color:var(--green)">✓</div><h2>${t.id}</h2><p class="muted">${tr("Your order number is {0}. Vertex Dental will call you to confirm it.", t.id)}</p></div><footer><button class="btn pri" type="button" data-a="close">${tr("Back to shop")}</button></footer></div>`);
    render();
  },
  per(v) { PER = v; render(); },
  rf(v) { RF = v; RN = 60; if (route()[1] !== "receipts") go("#biz/receipts"); else render(); },
  more() { RN += 60; render(); },
  rc: v => rcDlg(v),
  print() { window.print(); },
  paid(v) { const t = S.tx.find(x => x.id === v); if (!t) return; t.paid = !t.paid; save(); rcDlg(v); render(); },
  confirm(v) {
    const t = S.tx.find(x => x.id === v); if (!t || t.status !== "new") return;
    const s = shortage(t.lines); if (s) return toast(s);
    t.lines = t.lines.map(mkLine); finalize(t); applyTx(t, 1); t.status = "done"; save();
    toast(tr("Order confirmed. Stock updated.")); rcDlg(v); render();
  },
  cancel(v, b) {
    if (!arm(b)) return;
    const t = S.tx.find(x => x.id === v); if (!t || t.status === "cancelled") return;
    if (t.status === "done") applyTx(t, -1);
    const was = t.status; t.status = "cancelled"; save();
    toast(was === "done" ? tr("Receipt cancelled. Stock returned.") : tr("Receipt cancelled.")); rcDlg(v); render();
  },
  restock(v) { const it = item(v); if (!it) return; if (!D.buy.lines.some(l => l.ref === v)) D.buy.lines.push({kind:"item", ref:v, qty:Math.max(10, LOW * 2), price:it.cost}); go("#biz/buy"); },
  dadd(v) {
    const [m, k, id] = v.split("|"); draftAdd(m, k, id);
    $("#dlines").innerHTML = draftLines(m); updateDraftTotals(m);
    const q = document.querySelector('[data-i="dq"]'); if (q && q.value) { q.value = ""; $("#dres").innerHTML = draftResults(m, ""); }
  },
  ddel(v) { const [m, i] = v.split("|"); D[m].lines.splice(+i, 1); $("#dlines").innerHTML = draftLines(m); updateDraftTotals(m); },
  dqty(v) {
    const [m, i, d] = v.split("|"); const l = D[m].lines[+i]; if (!l) return;
    l.qty = Math.max(1, l.qty + +d);
    if (+d > 0 && m === "sell") { const s = shortage(D[m].lines); if (s) { l.qty--; toast(s); } }
    $("#dlines").innerHTML = draftLines(m); updateDraftTotals(m);
  },
  dsave(m) {
    const d = D[m]; if (!d.lines.length) return;
    let t;
    if (m === "sell") {
      const s = shortage(d.lines); if (s) return toast(s);
      t = finalize({id:next("S"), type:"sale", at:Date.now(), lines:d.lines.map(mkLine), party:d.party.trim(), phone:d.phone.trim(), paid:d.paid, status:"done", channel:"counter"});
    } else {
      t = finalize({id:next("B"), type:"buy", at:Date.now(), lines:d.lines.filter(l => l.qty > 0).map(l => { const it = item(l.ref); return {kind:"item", ref:l.ref, name:it.name, qty:l.qty, price:+l.price || 0, cost:+l.price || 0}; }), party:d.party.trim(), phone:"", paid:d.paid, status:"done", channel:"supplier"});
    }
    applyTx(t, 1); S.tx.unshift(t); save();
    D[m] = {lines:[], party:"", phone:"", paid:true};
    render(); rcDlg(t.id);
    toast(m === "sell" ? tr("Sale {0} saved", t.id) : tr("Purchase {0} saved", t.id));
  },
  inew(v) { PHOTO = null; itemDlg("", v === "buy"); },
  iedit(v) { PHOTO = null; itemDlg(v); },
  isave() {
    const f = $("#itemF"); const g = n => f.elements[n];
    const name = g("name").value.trim(), price = +g("price").value || 0;
    if (!name || !price) return toast(tr("Enter a name and a price."));
    let it = f.dataset.id ? item(f.dataset.id) : null;
    const isNew = !it;
    if (isNew) { const n = S.items.reduce((m, i) => Math.max(m, +i.id.slice(1) || 0), 0) + 1; it = {id:"i" + n, img:"../img/logo.jpg"}; S.items.push(it); }
    Object.assign(it, {name, cat:g("cat").value, price, cost:+g("cost").value || costOf(price), stock:Math.round(+g("stock").value || 0), on:g("on").checked});
    if (PHOTO) it.img = PHOTO;
    if (!save()) return;
    closeDlg(); toast(tr("Saved"));
    if (isNew && FROMBUY) draftAdd("buy", "item", it.id);
    render();
  },
  pdadd() { PD.lines.push({item:S.items[0].id, qty:1}); packEditDlg(); },
  pdrm(v) { PD.lines.splice(+v, 1); packEditDlg(); },
  psave() {
    PD.lines = PD.lines.filter(l => item(l.item) && l.qty > 0);
    if (!PD.name.trim() || !(+PD.price > 0) || !PD.lines.length) return toast(tr("Add a name, a price and at least one item."));
    const o = {...PD, name:PD.name.trim(), price:+PD.price};
    if (o.id) Object.assign(pack(o.id), o); else { o.id = uid("p"); S.packs.push(o); }
    save(); closeDlg(); toast(tr("Saved")); render();
  },
  pdel(v, b) { if (!arm(b)) return; S.packs = S.packs.filter(p => p.id !== PD.id); CART = CART.filter(c => c.ref !== PD.id); saveCart(); save(); closeDlg(); toast(tr("Deleted")); render(); },
  pedit: v => packEditDlg(v || ""),
  cedit: v => courseDlg(v),
  csave() {
    const f = $("#courseF"); const g = n => f.elements[n];
    const name = g("name").value.trim(), price = +g("price").value || 0;
    if (!name || !price) return toast(tr("Add a name and a price."));
    const o = {name, price, cost:+g("cost").value || 0, url:g("url").value.trim(), desc:g("desc").value.trim(), on:g("on").checked};
    if (f.dataset.id) Object.assign(course(f.dataset.id), o); else S.courses.push({id:uid("c"), ...o});
    save(); closeDlg(); toast(tr("Saved")); render();
  },
  cdel(v, b) { if (!arm(b)) return; S.courses = S.courses.filter(c => c.id !== v); CART = CART.filter(c => c.ref !== v); saveCart(); save(); closeDlg(); toast(tr("Deleted")); render(); },
  csv(v) {
    if (v === "st") return download(`vertex-stock-${stamp()}.csv`, csv([["Item","Category","Stock","Cost price","Selling price","Stock value at cost","Shown in shop"], ...S.items.map(i => [i.name, i.cat, i.stock, i.cost, i.price, Math.max(0, i.stock) * i.cost, i.on ? "yes" : "no"])]), "text/csv");
    const rows = [["Receipt","Date","Type","Status","Channel","Customer or supplier","Phone","Paid","Line","Kind","Qty","Unit price","Unit cost","Line total","Line profit"]];
    for (const t of [...S.tx].reverse()) for (const l of t.lines) rows.push([t.id, new Date(t.at).toISOString().slice(0, 16).replace("T", " "), t.type, t.status, t.channel, t.party, t.phone, t.paid ? "yes" : "no", l.name, l.kind, l.qty, l.price, t.type === "sale" ? l.cost : l.price, l.qty * l.price, t.type === "sale" ? l.qty * (l.price - l.cost) : ""]);
    download(`vertex-receipts-${stamp()}.csv`, csv(rows), "text/csv");
  },
  json() { download(`vertex-backup-${stamp()}.json`, JSON.stringify(S), "application/json"); },
  fresh(v, b) {
    if (!arm(b)) return;
    S.tx = []; S.seq = {S:0, B:0}; S.sample = false; S.items.forEach(i => { i.stock = 0; });
    save(); toast(tr("Done. Everything starts from zero.")); render();
  },
  resample(v, b) { if (!arm(b)) return; S = sample(); save(); toast(tr("Sample data loaded")); render(); }
};

/* Typing: update data without redrawing, so the keyboard stays open */
const I = {
  shopq(e) { SHOPQ = e.value; $("#sgrid").innerHTML = itemCards(); },
  stq(e) { STQ = e.value; $("#stl").innerHTML = stockRows(); },
  cf(e) { CF[e.dataset.k] = e.value; },
  dq(e) { $("#dres").innerHTML = draftResults(e.dataset.m, e.value); },
  dset(e) { D[e.dataset.m][e.dataset.k] = e.value; },
  dpaid(e) { D[e.dataset.m].paid = e.checked; },
  dline(e) { const m = e.dataset.m, l = D[m].lines[+e.dataset.n]; if (!l) return; l[e.dataset.k] = Math.max(e.dataset.k === "qty" ? 0 : 0, Math.round(+e.value || 0)); updateDraftTotals(m); },
  pd(e) { PD[e.dataset.k] = e.dataset.k === "price" ? +e.value || 0 : e.value; $("#pdsum").textContent = pdSum(); },
  pdl(e) { const l = PD.lines[+e.dataset.n]; if (!l) return; l[e.dataset.k] = e.dataset.k === "qty" ? Math.max(1, Math.round(+e.value || 1)) : e.value; $("#pdsum").textContent = pdSum(); },
  pdon(e) { PD.on = e.checked; },
  async photo(e) {
    const f = e.files && e.files[0]; if (!f) return;
    if (f.size > 8e6) return toast(tr("Choose a photo under 8 MB."));
    try { PHOTO = await shrink(f); const p = $("#iprev"); if (p) { p.src = PHOTO; p.hidden = false; } } catch { toast(tr("That photo could not be read.")); }
  },
  restore(e) {
    const f = e.files && e.files[0]; if (!f) return;
    f.text().then(t => { const j = JSON.parse(t); if (!j || !Array.isArray(j.items) || !Array.isArray(j.tx)) throw 0; S = j; save(); toast(tr("Backup restored")); render(); })
      .catch(() => toast(tr("That file is not a Vertex backup.")));
  }
};
const TYPING = new Set(["shopq","stq","cf","dq","dset","dline","pd","pdl"]);

document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b || b.disabled) return;
  const f = A[b.dataset.a]; if (!f) return;
  e.preventDefault(); f(b.dataset.v, b, e);
});
document.addEventListener("input", e => { const k = e.target.dataset && e.target.dataset.i; if (k && TYPING.has(k)) I[k](e.target); });
document.addEventListener("change", e => { const k = e.target.dataset && e.target.dataset.i; if (k && !TYPING.has(k) && I[k]) I[k](e.target); });
$("#dlg").addEventListener("click", e => { if (e.target === e.currentTarget) closeDlg(); });
$("#cartBtn").addEventListener("click", cartDlg);
$("#langBtn").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("vd-lang", lang); } catch {} applyLang(); render(); if (dlg().open) closeDlg(); });
window.addEventListener("hashchange", () => { closeDlg(); render(); });
window.addEventListener("storage", e => { if (e.key === KEY) { S = load(); render(); } });

S = load(); save();
applyLang(); render();
