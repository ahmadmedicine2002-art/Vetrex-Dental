{
/* ---------- Catalogue that ships with the app (from the original Vertex Dental list) ---------- */
const SEED = [[1,"Alwings Dental Bib Roll",7000,"Protection"],[2,"Barrier Film - Blue",13000,"Protection"],[3,"Barrier Film - White",13000,"Protection"],[4,"Chair Cover",8000,"Protection"],[5,"Cotton Roll - 600 pcs",5500,"Disposables"],[6,"Cotton Roll - 2,000 pcs",20000,"Disposables"],[7,"Disposable Hairnets - 100 pcs",3500,"Protection"],[8,"Dental Bib 3-Layer X125",5500,"Protection"],[9,"Disposable Apron Roll",7000,"Protection"],[10,"Disposable Gown X10",14000,"Protection"],[11,"Ear-Loop Mask",3500,"Protection"],[12,"Face Shield X10",6500,"Protection"],[13,"Inspir Gloves X300",19000,"Protection"],[14,"Non-Woven Sponges 2x2",3000,"Disposables"],[15,"Torna Dental Bib",5000,"Protection"],[16,"BMS Articulating Paper",9500,"Clinical"],[17,"Plastic Cheek Retractor",2500,"Clinical"],[18,"Dental Mirrors - 100 pcs",6500,"Disposables"],[19,"Disposable Mirrors - 50 pcs",7000,"Disposables"],[20,"DSP Probe - 50 pcs",5000,"Clinical"],[21,"DSP Tweezers - 50 pcs",7000,"Clinical"],[22,"Air/Water Tips - 250 pcs",12000,"Disposables"],[23,"Air Syringe Tips - 250 pcs",13000,"Disposables"],[24,"Endo Needle",14000,"Endodontics"],[25,"Alwings Needle - 1 Hole",14000,"Endodontics"],[26,"B-F Needle",8000,"Endodontics"],[27,"NOP Needle - G27",8500,"Endodontics"],[28,"Saliva Ejector",7500,"Disposables"],[29,"Saliva Ejector - ASA Dent",5000,"Disposables"],[30,"Saliva Ejector - ASA Fresh",6000,"Disposables"],[31,"Saliva Ejector - Plus IT",5000,"Disposables"],[32,"Micro Applicators",3000,"Clinical"],[33,"Micro Brushes",2000,"Clinical"],[34,"Mixing Tips - Yellow",8800,"Clinical"],[35,"Plastic Wedges with Holes",5000,"Clinical"],[36,"Plastic Wedges with Holes - Discount",4500,"Clinical"],[37,"Alwings Sensor Sleeves - Size 1 Small",11000,"Protection"],[38,"Alwings Sensor Sleeves - Size 2 Large",11000,"Protection"],[39,"Smart Dam Silk Blue - Blue Pack",17000,"Materials"],[40,"Smart Dam Silk Blue - Green Pack",15000,"Materials"],[41,"Tokuso Glass Ionomer",64000,"Materials"],[42,"Topical Anesthetic Gel",7700,"Materials"],[43,"Impression Tray",4000,"Trays"],[44,"Fara Dent Impression Trays",3000,"Trays"],[45,"Shark Impression Trays",4000,"Trays"],[46,"Disposable Tray - Medium",3000,"Trays"],[47,"Brilliant Tray",4000,"Trays"],[48,"Towel Tray",6000,"Trays"],[49,"Torna Pleat Night Guard",16000,"Materials"],[50,"Pouch - 57x130 mm",4500,"Sterilization"],[51,"Alwings Pouch - 70x260 mm",7500,"Sterilization"],[52,"Opti Med Pouch - 90x260 mm",9500,"Sterilization"]];

/* ---------- Language: English keys, Arabic translations ---------- */
const AR = {
  "Shop":"المتجر","Students":"الطلاب","Courses":"الدورات","Community":"المجتمع","Orders":"الطلبات","Owner":"المالك","Cart":"السلة","Open cart":"فتح السلة",
  "Protection":"الحماية","Disposables":"مستلزمات الاستخدام الواحد","Clinical":"أدوات سريرية","Endodontics":"علاج الجذور","Materials":"المواد","Trays":"الصواني والطبعات","Sterilization":"التعقيم",
  "Stage {0}":"المرحلة {0}","IQD":"د.ع",
  "Waiting":"قيد الانتظار","Approved":"تمت الموافقة","Preparing":"قيد التجهيز","Out for delivery":"خرج للتوصيل","On the way":"في الطريق","Delivered":"تم التسليم","Rejected":"مرفوض",
  "Approve":"موافقة","Start preparing":"بدء التجهيز","Send out / ready":"إرسال / جاهز","Mark delivered":"تم التسليم",
  "Out of stock":"نفدت الكمية","Only {0} left":"بقي {0} فقط","In stock":"متوفر","Sold out":"نفدت","Add":"أضف","View {0}":"عرض {0}","Save to favourites":"حفظ في المفضلة",
  "{0} products":"{0} منتج","1 product":"منتج واحد","No favourites yet":"لا توجد مفضلة بعد","Nothing matches":"لا توجد نتائج","Tap the heart on a product to keep it here.":"اضغط على القلب في أي منتج لحفظه هنا.","Try another word or category.":"جرّب كلمة أو فئة أخرى.",
  "Dental supplies":"مستلزمات طب الأسنان","{0} products for clinics and dental students. Delivery across Iraq, or pick up from the store.":"{0} منتج للعيادات وطلاب طب الأسنان. توصيل لكل العراق أو استلام من المحل.",
  "Search gloves, needles, trays…":"ابحث عن قفازات، إبر، صواني…","Search products":"ابحث في المنتجات","Categories":"الفئات","All":"الكل","Favourites ({0})":"المفضلة ({0})","Sort products":"ترتيب المنتجات",
  "In stock first":"المتوفر أولاً","Price: low to high":"السعر: من الأقل للأعلى","Price: high to low":"السعر: من الأعلى للأقل","Name A–Z":"الاسم أ–ي",
  "Dental students":"طلاب طب الأسنان","Each stage has its own supply package and course videos, chosen by Vertex Dental.":"لكل مرحلة حزمة مستلزمات ودورات فيديو خاصة بها، تختارها Vertex Dental.","Stage":"المرحلة",
  "{0} package":"حزمة {0}","Add all {0} items · {1}":"أضف كل الـ {0} منتجات · {1}","No items in this package yet":"لا توجد منتجات في هذه الحزمة بعد",
  "Vertex Dental will add the right supplies for {0}. Owners add them in Owner → Student packages.":"ستضيف Vertex Dental المستلزمات المناسبة لـ {0}. يضيفها المالك من المالك ← حزم الطلاب.",
  "{0} courses":"دورات {0}","No {0} courses yet.":"لا توجد دورات لـ {0} بعد.","New lessons appear here as soon as they are added.":"تظهر الدروس الجديدة هنا فور إضافتها.","Doctors":"الأطباء","Watch lesson ↗":"شاهد الدرس ↗",
  "Short video lessons for doctors and for each student stage. Lessons open on YouTube.":"دروس فيديو قصيرة للأطباء ولكل مرحلة دراسية. تُفتح الدروس على يوتيوب.","Audience":"الفئة","No lessons here yet":"لا توجد دروس هنا بعد",
  "Ask questions and share cases with other doctors and students. Posts appear after Vertex Dental approves them.":"اسأل وشارك الحالات مع الأطباء والطلاب. تظهر المنشورات بعد موافقة Vertex Dental.",
  "Your name":"اسمك","Dr. Sara":"د. سارة","I am a":"أنا","Doctor":"طبيب","Dental student":"طالب طب أسنان","Student":"طالب","Post":"المنشور","Share a question, a tip or a case…":"شارك سؤالاً أو نصيحة أو حالة…","Send for approval":"إرسال للموافقة",
  "Waiting for approval":"بانتظار الموافقة","No posts yet":"لا توجد منشورات بعد","Be the first to start a discussion.":"كن أول من يبدأ النقاش.","Comments {0}":"التعليقات {0}","Report":"إبلاغ","Write a comment…":"اكتب تعليقاً…","Comment":"تعليق","Send":"إرسال",
  "Counter sale":"بيع مباشر","Call":"اتصال","Pickup from store":"استلام من المحل","Delivery: {0}, {1}":"توصيل: {0}، {1}","Note: {0}":"ملاحظة: {0}","Customer: {0}":"الزبون: {0}","Paid":"مدفوع","Not paid yet":"غير مدفوع بعد","Not paid":"غير مدفوع",
  "Delivery fee":"أجور التوصيل","Total":"المجموع","Vertex Dental:":"Vertex Dental:","Delivery fee (IQD)":"أجور التوصيل (د.ع)","Message to customer":"رسالة للزبون","Arrives tomorrow":"يصل غداً","Tap again to reject":"اضغط مرة أخرى للرفض","Reject":"رفض",
  "My orders":"طلباتي","Follow each order from approval to delivery.":"تابع كل طلب من الموافقة حتى التسليم.","No orders yet":"لا توجد طلبات بعد","Orders you place appear here with their progress.":"تظهر طلباتك هنا مع حالتها.","Browse products":"تصفح المنتجات",
  "Run orders, stock, sales and content in one place.":"أدر الطلبات والمخزون والمبيعات والمحتوى من مكان واحد.","Saved online, updates live":"محفوظ على الإنترنت ويتحدث مباشرة","Saved on this device only":"محفوظ على هذا الجهاز فقط","Owner sections":"أقسام المالك",
  "Overview":"نظرة عامة","Orders ({0})":"الطلبات ({0})","Products & stock":"المنتجات والمخزون","Student packages":"حزم الطلاب","Community ({0})":"المجتمع ({0})",
  "Orders waiting":"طلبات بالانتظار","Orders in progress":"طلبات قيد التنفيذ","Low stock ({0} or fewer)":"مخزون منخفض ({0} أو أقل)","Sales today · {0} all time":"مبيعات اليوم · {0} الإجمالي",
  "Waiting for you":"بانتظارك","Review":"مراجعة","No orders are waiting. New ones appear here instantly.":"لا توجد طلبات بالانتظار. تظهر الطلبات الجديدة هنا فوراً.","Running low":"على وشك النفاد","Out":"نفد","{0} left":"بقي {0}","Every product has more than {0} in stock.":"كل المنتجات متوفرة بأكثر من {0}.",
  "In progress":"قيد التنفيذ","Order filter":"تصفية الطلبات","Nothing here":"لا يوجد شيء هنا","Orders move through Waiting, In progress and Delivered.":"تنتقل الطلبات من الانتظار إلى التنفيذ ثم التسليم.",
  "+ Add product":"+ إضافة منتج","Starting stock is a sample of 10 for each product. Enter your real counts before selling. Customers only see exact stock when 1 or 2 are left.":"المخزون الابتدائي 10 لكل منتج كمثال. أدخل الكميات الحقيقية قبل البيع. يرى الزبائن الكمية فقط عندما يتبقى 1 أو 2.",
  "Edit":"تعديل","Price of {0}":"سعر {0}","Stock of {0}":"مخزون {0}","One less":"أنقص واحد","One more":"زِد واحد","Shown":"ظاهر",
  "New counter sale":"بيع مباشر جديد","For customers who buy in the store. Stock goes down as soon as you save.":"للزبائن الذين يشترون من المحل. ينقص المخزون فور الحفظ.","Product":"المنتج","Quantity":"الكمية","{0} in stock":"{0} متوفر","Remove":"حذف",
  "Customer name (optional)":"اسم الزبون (اختياري)","Paid now":"مدفوع الآن","Save sale · {0}":"حفظ البيع · {0}","Add products to start the receipt.":"أضف منتجات لبدء الفاتورة.","Today's counter sales":"مبيعات اليوم المباشرة","No counter sales yet today.":"لا توجد مبيعات مباشرة اليوم.",
  "Tick the products that belong in the {0} package. Students can add the whole package to their cart in one tap.":"اختر المنتجات الخاصة بحزمة {0}. يستطيع الطلاب إضافة الحزمة كاملة للسلة بضغطة واحدة.",
  "Add a lesson":"إضافة درس","Title":"العنوان","Rubber dam placement in 5 minutes":"تركيب الحاجز المطاطي في 5 دقائق","YouTube or video link":"رابط يوتيوب أو فيديو","Who is it for":"لمن هذا الدرس","{0} students":"طلاب {0}","Short description":"وصف قصير","Add lesson":"إضافة الدرس",
  "Hidden":"مخفي","Hide":"إخفاء","Show":"إظهار","Tap again":"اضغط مرة أخرى","Delete":"حذف","No lessons yet":"لا توجد دروس بعد","Add your first lesson with the form.":"أضف أول درس من النموذج.",
  "Reported {0}×":"تم الإبلاغ {0} مرة","Waiting for approval ({0})":"بانتظار الموافقة ({0})","Decline":"رفض","Nothing waiting.":"لا يوجد شيء بالانتظار.","Reported ({0})":"المُبلَّغ عنها ({0})","Hide post":"إخفاء المنشور","Keep it":"إبقاؤه","No reports.":"لا توجد بلاغات.","Live posts":"المنشورات المنشورة","No live posts yet.":"لا توجد منشورات بعد.",
  "Close":"إغلاق","Add to cart":"أضف إلى السلة","Order sent":"تم إرسال الطلب","Thank you. Vertex Dental will review your order and confirm it soon. You can follow every step in My orders.":"شكراً لك. ستراجع Vertex Dental طلبك وتؤكده قريباً. يمكنك متابعة كل خطوة من طلباتي.","Track my order":"تتبع طلبي",
  "Your cart":"سلتك","Only {0} available":"المتوفر {0} فقط","Subtotal":"المجموع الفرعي","Any delivery fee is added by Vertex Dental when the order is approved.":"تضيف Vertex Dental أجور التوصيل عند الموافقة على الطلب.","Your details":"معلوماتك","Full name":"الاسم الكامل",
  "Mobile number":"رقم الموبايل","Delivery or pickup":"توصيل أو استلام","Delivery":"توصيل","Pickup":"استلام","City":"المدينة","Baghdad":"بغداد","Address":"العنوان","Area, street, nearest landmark":"المنطقة، الشارع، أقرب نقطة دالة","Note (optional)":"ملاحظة (اختياري)","Clinic hours, preferred time…":"أوقات العيادة، الوقت المناسب…",
  "Your cart is empty":"سلتك فارغة","Add products from the shop or a student package.":"أضف منتجات من المتجر أو من حزمة طلاب.","Place order · {0}":"تأكيد الطلب · {0}","Go to shop":"اذهب إلى المتجر",
  "Add product":"إضافة منتج","Edit product":"تعديل المنتج","Name":"الاسم","Category":"الفئة","Price (IQD)":"السعر (د.ع)","Stock":"المخزون","Photo (JPG, PNG or WEBP)":"صورة (JPG أو PNG أو WEBP)","Description":"الوصف","Show in the shop":"إظهار في المتجر","Save changes":"حفظ التغييرات",
  "Choose a photo under 8 MB.":"اختر صورة أصغر من 8 ميغابايت.","That photo could not be read.":"تعذرت قراءة الصورة.","Enter a name and category.":"أدخل الاسم والفئة.","Product added":"تمت إضافة المنتج","Product saved":"تم حفظ المنتج",
  "This product is out of stock.":"هذا المنتج نفد.","Only {0} available.":"المتوفر {0} فقط.","Added {0} × {1}":"تمت إضافة {0} × {1}","Enter your full name.":"أدخل اسمك الكامل.","Enter an Iraqi mobile number, such as 770 123 4567.":"أدخل رقم موبايل عراقي، مثل 770 123 4567.",
  "Enter your city and address for delivery.":"أدخل المدينة والعنوان للتوصيل.","Only {0} of {1} available. Lower the quantity.":"المتوفر من {1} هو {0} فقط. قلل الكمية.","Added {0} items to the cart":"تمت إضافة {0} منتجات إلى السلة","Order rejected. Stock returned.":"تم رفض الطلب وإرجاع المخزون.",
  "Only {0} in stock.":"المتوفر {0} فقط.","Sale {0} saved":"تم حفظ البيع {0}","Lesson deleted":"تم حذف الدرس","Post approved":"تمت الموافقة على المنشور","Post hidden":"تم إخفاء المنشور","You already reported this post.":"لقد أبلغت عن هذا المنشور مسبقاً.","Thanks. The owner will review this post.":"شكراً. سيراجع المالك هذا المنشور.",
  "Shown in the shop":"ظاهر في المتجر","Hidden from the shop":"مخفي من المتجر","Add your name and a message.":"أضف اسمك ورسالة.","Sent. It appears after approval.":"تم الإرسال. سيظهر بعد الموافقة.","Use a link that starts with https://":"استخدم رابطاً يبدأ بـ https://","Lesson added":"تمت إضافة الدرس",
  "Could not save the catalogue. Check your connection.":"تعذر حفظ المنتجات. تحقق من الاتصال.","Storage is full. Delete old items first.":"المساحة ممتلئة. احذف عناصر قديمة أولاً.","Could not save. Check your connection.":"تعذر الحفظ. تحقق من الاتصال.","Could not delete. Try again.":"تعذر الحذف. حاول مرة أخرى.",
  "Member":"عضو","Yusf":"يوسف","Vertex Dental Supply home":"الصفحة الرئيسية لـ Vertex Dental Supply","Main":"القائمة الرئيسية"
};
let lang = (() => { try { return localStorage.getItem("vd-lang") || ((navigator.language||"").startsWith("ar") ? "ar" : "en"); } catch { return "en"; } })();
const tr = (s, ...a) => ((lang === "ar" && AR[s]) || s).replace(/\{(\d)\}/g, (m,i) => a[i] ?? "");
const loc = () => lang === "ar" ? "ar-IQ-u-nu-latn" : "en-GB";

const STAGES = ["stage1","stage2","stage3","stage4","stage5"];
const stageName = k => tr("Stage {0}", k.slice(-1));
const FLOW = ["pending","approved","preparing","out","delivered"];
const FLOW_L = {pending:"Waiting",approved:"Approved",preparing:"Preparing",out:"Out for delivery",delivered:"Delivered",rejected:"Rejected"};
const NEXT = {pending:"Approve",approved:"Start preparing",preparing:"Send out / ready",out:"Mark delivered"};
const LOW = 3;

const defaultCatalog = () => ({
  products: SEED.map(([id,name,price,category]) => ({id,name,price,category,desc:"",stock:10,active:true,img:`img/${String(id).padStart(2,"0")}.jpg`})),
  stages: {stage1:[],stage2:[],stage3:[],stage4:[],stage5:[]},
  nextId: 53
});

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num = v => Math.max(0, Math.round(Number(v) || 0));
const money = n => `${num(n).toLocaleString("en-US")} <small>${tr("IQD")}</small>`;
const moneyT = n => `${num(n).toLocaleString("en-US")} ${tr("IQD")}`;
const when = x => { const d = new Date(x); return isNaN(d) ? "" : d.toLocaleDateString(loc(),{day:"numeric",month:"short"}) + (lang === "ar" ? "، " : ", ") + d.toLocaleTimeString(loc(),{hour:"2-digit",minute:"2-digit"}); };
const catName = c => tr(c);
const clone = o => JSON.parse(JSON.stringify(o));
const LS = {
  get(k,d){ try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const rid = (n=6) => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
const safeImg = p => {
  const ph = S.photos[p.id];
  if (typeof ph === "string" && ph.startsWith("data:image/")) return ph;
  if (typeof p.img === "string" && /^img\/\d{2}\.jpg$/.test(p.img)) return p.img;
  return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#f3f6fa"/><path d="M35 30c-8 0-12 7-10 16 2 8 5 24 9 24 5 0 5-14 9-14h14c4 0 4 14 9 14 4 0 7-16 9-24 2-9-2-16-10-16-6 0-9 3-15 3s-9-3-15-3z" fill="#c9d3de"/></svg>');
};
const normPhone = v => { let d = String(v||"").replace(/[٠-٩]/g, c => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/\D/g,""); if (d.startsWith("00964")) d = d.slice(5); else if (d.startsWith("964")) d = d.slice(3); else if (d.startsWith("0")) d = d.slice(1); return /^7\d{9}$/.test(d) ? "+964" + d : ""; };
const okUrl = u => /^https:\/\/[^\s<>"']+$/i.test(String(u||""));

/* ---------- State ---------- */
const S = {
  catalog: defaultCatalog(), orders: [], courses: [], posts: [], photos: {},
  cart: LS.get("vd-cart", []), favs: LS.get("vd-favs", []), mine: LS.get("vd-mine", []), cust: LS.get("vd-cust", {}),
  me: LS.get("vd-me", null) || rid(10), live: false,
  route: "shop", cat: "All", q: "", sort: "featured", stage: "stage1", cfilter: "doctor",
  otab: "overview", ofilter: "waiting", pq: "", sale: [], sstage: "stage1", confirm: null, openCmt: null
};
LS.set("vd-me", S.me);
const P = id => S.catalog.products.find(p => p.id === id);
const visible = () => S.catalog.products.filter(p => p.active);
const categories = () => [...new Set(S.catalog.products.map(p => p.category))].sort();
const isMine = o => o.by === S.me || S.mine.includes(o.id);
const orderTotal = o => num(o.subtotal) + num(o.fee);

/* ---------- Storage: shared database when available, this device otherwise ---------- */
let db = null;
const local = LS.get("vd-local", {catalog:null, orders:{}, courses:{}, posts:{}, photos:{}});
if (local.catalog) S.catalog = local.catalog;
const COLS = ["orders","courses","posts","photos"];
const loadLocalCols = () => { for (const c of COLS) applyCol(c, Object.values(local[c] || {})); };
function applyCol(col, rows) {
  if (col === "photos") { S.photos = Object.fromEntries(rows.filter(r => r && r.id != null).map(r => [r.id, r.data])); return; }
  S[col] = rows.filter(r => r && r.id).sort((a,b) => (b.at||0) - (a.at||0));
}
let catBusy = false, catDirty = false;
async function saveCatalog() {
  render();
  if (!db) { local.catalog = S.catalog; LS.set("vd-local", local); return; }
  if (catBusy) { catDirty = true; return; }
  catBusy = true;
  try { do { catDirty = false; await db.doc("store/catalog").set(clone(S.catalog)); } while (catDirty); }
  catch (e) { toast(tr("Could not save the catalogue. Check your connection.")); }
  finally { catBusy = false; }
}
const docBusy = {};
async function put(col, obj) {
  const list = col === "photos" ? null : S[col];
  if (list) { const i = list.findIndex(x => x.id === obj.id); if (i >= 0) list[i] = obj; else list.unshift(obj); }
  else S.photos[obj.id] = obj.data;
  render();
  if (!db) { local[col][obj.id] = obj; LS.set("vd-local", local); return true; }
  const key = col + "/" + obj.id;
  await (docBusy[key] || Promise.resolve());
  const p = db.collection(col).doc(String(obj.id)).set(clone(obj));
  docBusy[key] = p.catch(() => {});
  try { await p; return true; }
  catch (e) { toast(e?.code === "quota_exceeded" ? tr("Storage is full. Delete old items first.") : tr("Could not save. Check your connection.")); return false; }
}
async function del(col, id) {
  S[col] = S[col].filter(x => x.id !== id); render();
  if (!db) { delete local[col][id]; LS.set("vd-local", local); return; }
  try { await db.collection(col).doc(String(id)).delete(); } catch { toast(tr("Could not delete. Try again.")); }
}

/* ---------- Render guard: never redraw under someone's typing ---------- */
let pending = false;
function render() {
  const a = document.activeElement;
  if (a && $("#view").contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== "checkbox" && a.type !== "radio" && a.type !== "file") { pending = true; return; }
  pending = false; draw();
}
document.addEventListener("focusout", () => setTimeout(() => { if (pending) render(); }, 0));

/* ---------- Navigation ---------- */
const ICON = {
  shop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h16l-1.5 11h-13z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg>',
  students:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
  courses:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
  community:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  orders:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  owner:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
};
const TABS = [["shop","Shop"],["students","Students"],["courses","Courses"],["community","Community"],["orders","Orders"],["owner","Owner"]];
function applyLang() {
  const h = document.documentElement;
  h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
  $("#langBtn").textContent = lang === "ar" ? "English" : "العربية";
  $("#langBtn").lang = lang === "ar" ? "en" : "ar";
  $("#cartLabel").textContent = tr("Cart");
  $("#topName").textContent = tr("Yusf");
  $("#cartBtn").setAttribute("aria-label", tr("Open cart"));
  $("#homeLink").setAttribute("aria-label", tr("Vertex Dental Supply home"));
  $("#tabs").setAttribute("aria-label", tr("Main")); $("#dock").setAttribute("aria-label", tr("Main"));
}
function nav() {
  const h = TABS.map(([k,l]) => `<a href="#${k}" ${S.route===k?'aria-current="page"':""}>${ICON[k]}<span>${tr(l)}</span></a>`).join("");
  $("#tabs").innerHTML = h; $("#dock").innerHTML = h;
  $("#cartCount").textContent = S.cart.reduce((s,i) => s + i.qty, 0);
}
function route() {
  const h = location.hash.slice(1);
  S.route = TABS.some(t => t[0] === h) ? h : "shop";
  S.confirm = null; draw(); window.scrollTo(0,0);
}
window.addEventListener("hashchange", route);

/* ---------- Views ---------- */
function stockTag(p) {
  if (p.stock <= 0) return `<span class="tag out">${tr("Out of stock")}</span>`;
  if (p.stock <= 2) return `<span class="tag">${tr("Only {0} left", p.stock)}</span>`;
  return "";
}
function card(p) {
  const fav = S.favs.includes(p.id);
  return `<article class="prod">
    <div style="position:relative"><button class="ph" data-act="open" data-id="${p.id}" aria-label="${esc(tr("View {0}", p.name))}"><img loading="lazy" src="${esc(safeImg(p))}" alt="">${stockTag(p)}</button>
    <button class="fav" data-act="fav" data-id="${p.id}" aria-pressed="${fav}" aria-label="${tr("Save to favourites")}"><svg viewBox="0 0 24 24" fill="${fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg></button></div>
    <div class="body"><span class="cat">${esc(catName(p.category))}</span><h3><bdi>${esc(p.name)}</bdi></h3>
    <div class="row"><span class="price">${money(p.price)}</span><button class="add" data-act="add" data-id="${p.id}" ${p.stock<=0?"disabled":""}>${p.stock<=0?tr("Sold out"):tr("Add")}</button></div></div></article>`;
}
function shopList() {
  let ps = visible();
  if (S.cat === "Favourites") ps = ps.filter(p => S.favs.includes(p.id));
  else if (S.cat !== "All") ps = ps.filter(p => p.category === S.cat);
  const q = S.q.trim().toLowerCase();
  if (q) ps = ps.filter(p => (p.name + " " + p.category + " " + catName(p.category)).toLowerCase().includes(q));
  const sorts = {featured:(a,b)=>(b.stock>0)-(a.stock>0)||a.id-b.id, low:(a,b)=>a.price-b.price, high:(a,b)=>b.price-a.price, name:(a,b)=>a.name.localeCompare(b.name)};
  return ps.sort(sorts[S.sort] || sorts.featured);
}
function drawGrid() {
  const ps = shopList(), g = $("#grid"); if (!g) return;
  $("#count").textContent = ps.length === 1 ? tr("1 product") : tr("{0} products", ps.length);
  g.innerHTML = ps.length ? ps.map(card).join("") : `<div class="empty" style="grid-column:1/-1"><h3>${S.cat==="Favourites"?tr("No favourites yet"):tr("Nothing matches")}</h3><p>${S.cat==="Favourites"?tr("Tap the heart on a product to keep it here."):tr("Try another word or category.")}</p></div>`;
}
function vShop() {
  const cats = ["All","Favourites",...categories()];
  return `<section class="band"><div class="wrap"><div><h1>${tr("Dental supplies")}</h1><p>${tr("{0} products for clinics and dental students. Delivery across Iraq, or pick up from the store.", visible().length)}</p></div>
    <div class="search"><input type="search" id="q" placeholder="${tr("Search gloves, needles, trays…")}" value="${esc(S.q)}" aria-label="${tr("Search products")}" autocomplete="off"></div></div></section>
    <main class="wrap"><div class="chips" role="group" aria-label="${tr("Categories")}">${cats.map(c => `<button class="chip" data-act="cat" data-v="${esc(c)}" aria-pressed="${S.cat===c}">${c==="Favourites"?`♥ ${tr("Favourites ({0})", S.favs.length)}`:esc(catName(c))}</button>`).join("")}</div>
    <div class="bar"><span class="muted" id="count"></span><select id="sort" aria-label="${tr("Sort products")}">${[["featured","In stock first"],["low","Price: low to high"],["high","Price: high to low"],["name","Name A–Z"]].map(([v,l])=>`<option value="${v}" ${S.sort===v?"selected":""}>${tr(l)}</option>`).join("")}</select></div>
    <div class="grid" id="grid"></div></main>`;
}
function vStudents() {
  const ids = S.catalog.stages[S.stage] || [];
  const ps = ids.map(P).filter(p => p && p.active);
  const total = ps.reduce((s,p) => s + p.price, 0);
  const cs = S.courses.filter(c => c.active && c.aud === S.stage);
  return `<main class="wrap"><div class="head"><div><h1>${tr("Dental students")}</h1><p>${tr("Each stage has its own supply package and course videos, chosen by Vertex Dental.")}</p></div></div>
    <div class="seg" role="group" aria-label="${tr("Stage")}">${STAGES.map(k => `<button data-act="stage" data-v="${k}" aria-pressed="${S.stage===k}">${stageName(k)}</button>`).join("")}</div>
    <div class="stack"><div class="bar"><h2>${tr("{0} package", stageName(S.stage))}</h2>${ps.length?`<button class="btn pri" data-act="addpack">${tr("Add all {0} items · {1}", ps.length, moneyT(total))}</button>`:""}</div>
    ${ps.length ? `<div class="grid">${ps.map(card).join("")}</div>` : `<div class="empty"><h3>${tr("No items in this package yet")}</h3><p>${tr("Vertex Dental will add the right supplies for {0}. Owners add them in Owner → Student packages.", stageName(S.stage))}</p></div>`}
    <h2 style="margin-top:18px">${tr("{0} courses", stageName(S.stage))}</h2>${courseList(cs, tr("No {0} courses yet.", stageName(S.stage)))}</div></main>`;
}
function courseList(cs, emptyMsg) {
  if (!cs.length) return `<div class="empty"><h3>${emptyMsg}</h3><p>${tr("New lessons appear here as soon as they are added.")}</p></div>`;
  return `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr))">${cs.map(c => `<article class="card course"><div class="play">${ICON.courses}</div><div class="stack" style="gap:6px"><span class="cat">${c.aud==="doctor"?tr("Doctors"):esc(stageName(c.aud))}</span><h3 dir="auto">${esc(c.title)}</h3>${c.desc?`<p class="muted" dir="auto">${esc(c.desc)}</p>`:""}${okUrl(c.url)?`<a class="btn sm pri" style="justify-self:start" href="${esc(c.url)}" target="_blank" rel="noopener">${tr("Watch lesson ↗")}</a>`:""}</div></article>`).join("")}</div>`;
}
function vCourses() {
  const f = S.cfilter;
  const cs = S.courses.filter(c => c.active && (f === "all" || c.aud === f));
  return `<main class="wrap"><div class="head"><div><h1>${tr("Courses")}</h1><p>${tr("Short video lessons for doctors and for each student stage. Lessons open on YouTube.")}</p></div></div>
    <div class="seg" role="group" aria-label="${tr("Audience")}">${[["doctor",tr("Doctors")],...STAGES.map(k=>[k,stageName(k)]),["all",tr("All")]].map(([k,l]) => `<button data-act="cfilter" data-v="${k}" aria-pressed="${f===k}">${l}</button>`).join("")}</div>
    ${courseList(cs, tr("No lessons here yet"))}</main>`;
}
function vCommunity() {
  const mine = S.posts.filter(p => p.status === "pending" && p.by === S.me);
  const feed = S.posts.filter(p => p.status === "approved");
  return `<main class="wrap" style="max-width:760px"><div class="head"><div><h1>${tr("Community")}</h1><p>${tr("Ask questions and share cases with other doctors and students. Posts appear after Vertex Dental approves them.")}</p></div></div>
    <form class="card stack" id="postForm"><div class="two"><label class="f">${tr("Your name")}<input type="text" id="pName" maxlength="40" value="${esc(S.cust.name||"")}" placeholder="${tr("Dr. Sara")}" required dir="auto"></label><label class="f">${tr("I am a")}<select id="pRole" style="width:100%"><option value="Doctor">${tr("Doctor")}</option><option value="Student" ${S.cust.role==="Student"?"selected":""}>${tr("Dental student")}</option></select></label></div>
    <label class="f">${tr("Post")}<textarea id="pText" maxlength="1200" placeholder="${tr("Share a question, a tip or a case…")}" required dir="auto"></textarea></label><button class="btn pri" style="justify-self:start" type="submit">${tr("Send for approval")}</button></form>
    <div class="stack" style="margin-top:16px">
    ${mine.map(p => `<article class="post" style="border-style:dashed"><span class="status s-pending" style="justify-self:start">${tr("Waiting for approval")}</span><p class="txt" dir="auto">${esc(p.text)}</p></article>`).join("")}
    ${feed.length ? feed.map(post).join("") : `<div class="empty"><h3>${tr("No posts yet")}</h3><p>${tr("Be the first to start a discussion.")}</p></div>`}</div></main>`;
}
const roleName = r => r === "Student" ? tr("Student") : r === "Doctor" ? tr("Doctor") : esc(r||"");
function post(p) {
  const likes = Array.isArray(p.likes) ? p.likes : [], liked = likes.includes(S.me), cm = Array.isArray(p.comments) ? p.comments : [];
  const open = S.openCmt === p.id;
  return `<article class="post"><div class="bar" style="margin:0"><span><span class="who" dir="auto">${esc(p.author)}</span> <span class="muted">· ${roleName(p.role)} · ${when(p.at)}</span></span></div>
    <p class="txt" dir="auto">${esc(p.text)}</p>
    <div class="acts"><button class="btn sm" data-act="like" data-id="${esc(p.id)}" aria-pressed="${liked}">${liked?"♥":"♡"} ${likes.length}</button><button class="btn sm" data-act="cmt" data-id="${esc(p.id)}">${tr("Comments {0}", cm.length)}</button><button class="btn sm bad" data-act="report" data-id="${esc(p.id)}">${tr("Report")}</button></div>
    ${open ? `<div class="stack" style="gap:8px">${cm.map(c => `<div class="cmt"><b dir="auto">${esc(c.author)}</b> <span class="muted">${when(c.at)}</span><br><span dir="auto">${esc(c.text)}</span></div>`).join("")}
    <form class="bar" data-cform="${esc(p.id)}" style="margin:0;flex-wrap:nowrap"><input type="text" maxlength="400" placeholder="${tr("Write a comment…")}" aria-label="${tr("Comment")}" required dir="auto"><button class="btn pri sm" type="submit">${tr("Send")}</button></form></div>` : ""}</article>`;
}
function orderCard(o, owner) {
  const st = o.status, idx = FLOW.indexOf(st);
  const items = Array.isArray(o.items) ? o.items : [];
  const c = o.customer || {};
  return `<article class="card stack" style="gap:8px"><div class="bar" style="margin:0"><div><h3 dir="ltr" style="text-align:start">${esc(o.id)}</h3><span class="muted">${when(o.at)}${o.channel==="counter"?" · "+tr("Counter sale"):""}</span></div><span class="status s-${esc(st)}">${esc(tr(FLOW_L[st]||st))}</span></div>
    ${st!=="rejected" && o.channel!=="counter" ? `<div class="steps">${FLOW.map((s,i)=>`<i class="${i<=idx?"on":""}"></i>`).join("")}</div><div class="steps-l">${FLOW.map(s=>`<span>${s==="out"?tr("On the way"):tr(FLOW_L[s])}</span>`).join("")}</div>` : ""}
    ${owner && o.channel!=="counter" ? `<div class="muted" style="color:var(--ink)"><b dir="auto">${esc(c.name)}</b> · <span dir="ltr">${esc(c.phone)}</span> <a href="tel:${esc(c.phone)}">${tr("Call")}</a><br>${c.method==="pickup"?tr("Pickup from store"):tr("Delivery: {0}, {1}", esc(c.city), esc(c.address))}${c.note?`<br>${tr("Note: {0}", esc(c.note))}`:""}</div>` : ""}
    ${owner && o.channel==="counter" && c.name ? `<div class="muted">${tr("Customer: {0}", esc(c.name))} · ${o.paid?tr("Paid"):tr("Not paid yet")}</div>` : ""}
    <div class="lines">${items.map(i => `<div><span>${num(i.qty)} × <span dir="auto">${esc(i.name)}</span></span><span>${moneyT(i.price*i.qty)}</span></div>`).join("")}${num(o.fee)?`<div><span>${tr("Delivery fee")}</span><span>${moneyT(o.fee)}</span></div>`:""}</div>
    <div class="total"><span>${tr("Total")}</span><span>${moneyT(orderTotal(o))}</span></div>
    ${o.ownerNote ? `<p class="panel" style="padding:10px 12px"><b>${tr("Vertex Dental:")}</b> <span dir="auto">${esc(o.ownerNote)}</span></p>` : ""}
    ${owner ? ownerOrderActions(o) : ""}</article>`;
}
function ownerOrderActions(o) {
  if (o.status === "delivered" || o.status === "rejected") return "";
  const id = esc(o.id);
  const edit = o.status === "pending" ? `<div class="two"><label class="f">${tr("Delivery fee (IQD)")}<input type="number" inputmode="numeric" min="0" step="500" data-act="fee" data-id="${id}" value="${num(o.fee)}"></label><label class="f">${tr("Message to customer")}<input type="text" maxlength="200" data-act="onote" data-id="${id}" value="${esc(o.ownerNote||"")}" placeholder="${tr("Arrives tomorrow")}" dir="auto"></label></div>` : "";
  const rej = `<button class="btn bad" data-act="reject" data-id="${id}">${S.confirm === o.id ? tr("Tap again to reject") : tr("Reject")}</button>`;
  return `${edit}<div class="acts"><button class="btn pri" data-act="advance" data-id="${id}">${tr(NEXT[o.status])}</button>${o.status==="pending"?rej:""}</div>`;
}
function vOrders() {
  const mine = S.orders.filter(o => isMine(o) && o.channel !== "counter");
  return `<main class="wrap" style="max-width:760px"><div class="head"><div><h1>${tr("My orders")}</h1><p>${tr("Follow each order from approval to delivery.")}</p></div></div>
    <div class="stack">${mine.length ? mine.map(o => orderCard(o,false)).join("") : `<div class="empty"><h3>${tr("No orders yet")}</h3><p>${tr("Orders you place appear here with their progress.")}</p><a class="btn pri" href="#shop" style="margin-top:12px">${tr("Browse products")}</a></div>`}</div></main>`;
}

/* ---------- Owner ---------- */
function vOwner() {
  const waiting = S.orders.filter(o => o.status === "pending").length;
  const pend = S.posts.filter(p => p.status === "pending").length + S.posts.filter(p => p.status === "approved" && num(p.reports) > 0).length;
  const tabs = [["overview",tr("Overview")],["orders",waiting?tr("Orders ({0})", waiting):tr("Orders")],["products",tr("Products & stock")],["sale",tr("Counter sale")],["students",tr("Student packages")],["courses",tr("Courses")],["community",pend?tr("Community ({0})", pend):tr("Community")]];
  const body = {overview:oOverview, orders:oOrders, products:oProducts, sale:oSale, students:oStudents, courses:oCourses, community:oCommunity}[S.otab] || oOverview;
  return `<main class="wrap"><div class="head"><div><h1>${tr("Owner")}</h1><p>${tr("Run orders, stock, sales and content in one place.")}</p></div><span class="sync ${S.live?"live":""}"><i></i>${S.live?tr("Saved online, updates live"):tr("Saved on this device only")}</span></div>
    <div class="seg" role="group" aria-label="${tr("Owner sections")}">${tabs.map(([k,l]) => `<button data-act="otab" data-v="${k}" aria-pressed="${S.otab===k}">${l}</button>`).join("")}</div>${body()}</main>`;
}
function oOverview() {
  const os = S.orders;
  const waiting = os.filter(o => o.status === "pending");
  const active = os.filter(o => ["approved","preparing","out"].includes(o.status));
  const low = visible().filter(p => p.stock <= LOW).sort((a,b) => a.stock - b.stock);
  const sales = os.filter(o => o.status === "delivered").reduce((s,o) => s + orderTotal(o), 0);
  const today = new Date().toDateString();
  const todaySales = os.filter(o => o.status === "delivered" && new Date(o.doneAt || o.at).toDateString() === today).reduce((s,o) => s + orderTotal(o), 0);
  return `<div class="stats"><button class="stat" data-act="otab" data-v="orders" style="text-align:start;cursor:pointer"><b>${waiting.length}</b><span>${tr("Orders waiting")}</span></button><div class="stat"><b>${active.length}</b><span>${tr("Orders in progress")}</span></div><button class="stat" data-act="otab" data-v="products" style="text-align:start;cursor:pointer"><b>${low.length}</b><span>${tr("Low stock ({0} or fewer)", LOW)}</span></button><div class="stat"><b style="font-size:clamp(20px,3vw,28px)">${moneyT(todaySales)}</b><span>${tr("Sales today · {0} all time", moneyT(sales))}</span></div></div>
    <div class="two"><section class="panel stack"><h2>${tr("Waiting for you")}</h2>${waiting.length ? waiting.slice(0,4).map(o => `<div class="card bar" style="margin:0"><div><b dir="ltr">${esc(o.id)}</b><br><span class="muted"><span dir="auto">${esc(o.customer?.name)}</span> · ${moneyT(orderTotal(o))}</span></div><button class="btn sm pri" data-act="otab" data-v="orders">${tr("Review")}</button></div>`).join("") : `<p class="muted">${tr("No orders are waiting. New ones appear here instantly.")}</p>`}</section>
    <section class="panel stack"><h2>${tr("Running low")}</h2>${low.length ? low.slice(0,6).map(p => `<div class="bar" style="margin:0"><span dir="auto">${esc(p.name)}</span><span class="status ${p.stock<=0?"s-rejected":"s-pending"}">${p.stock<=0?tr("Out"):tr("{0} left", p.stock)}</span></div>`).join("") : `<p class="muted">${tr("Every product has more than {0} in stock.", LOW)}</p>`}</section></div>`;
}
function oOrders() {
  const f = S.ofilter, m = {waiting:o=>o.status==="pending", active:o=>["approved","preparing","out"].includes(o.status), delivered:o=>o.status==="delivered", rejected:o=>o.status==="rejected", all:()=>true};
  const os = S.orders.filter(m[f] || m.all);
  return `<div class="seg" role="group" aria-label="${tr("Order filter")}">${[["waiting","Waiting"],["active","In progress"],["delivered","Delivered"],["rejected","Rejected"],["all","All"]].map(([k,l]) => `<button data-act="ofilter" data-v="${k}" aria-pressed="${f===k}">${tr(l)} (${S.orders.filter(m[k]).length})</button>`).join("")}</div>
    <div class="stack" style="max-width:760px">${os.length ? os.map(o => orderCard(o,true)).join("") : `<div class="empty"><h3>${tr("Nothing here")}</h3><p>${tr("Orders move through Waiting, In progress and Delivered.")}</p></div>`}</div>`;
}
function oProducts() {
  const q = S.pq.trim().toLowerCase();
  const ps = S.catalog.products.filter(p => !q || (p.name+" "+p.category+" "+catName(p.category)).toLowerCase().includes(q));
  return `<div class="bar"><input type="search" id="pq" placeholder="${tr("Search products")}" value="${esc(S.pq)}" style="max-width:360px" aria-label="${tr("Search products")}"><button class="btn pri" data-act="newprod">${tr("+ Add product")}</button></div>
    <p class="note" style="margin-bottom:8px">${tr("Starting stock is a sample of 10 for each product. Enter your real counts before selling. Customers only see exact stock when 1 or 2 are left.")}</p>
    <div id="plist">${ps.map(p => `<div class="prow"><img src="${esc(safeImg(p))}" alt="" loading="lazy"><div class="nmc"><button data-act="editprod" data-id="${p.id}" style="all:unset;cursor:pointer"><span class="nm" dir="auto">${esc(p.name)}</span><br><span class="cat">${esc(catName(p.category))} · ${tr("Edit")}</span></button></div>
      <label class="pc"><input type="number" inputmode="numeric" min="0" step="250" data-act="price" data-id="${p.id}" value="${num(p.price)}" aria-label="${esc(tr("Price of {0}", p.name))}"></label>
      <div class="qty sc"><button data-act="stk" data-id="${p.id}" data-d="-1" aria-label="${tr("One less")}">−</button><input type="number" inputmode="numeric" min="0" data-act="stock" data-id="${p.id}" value="${num(p.stock)}" aria-label="${esc(tr("Stock of {0}", p.name))}"><button data-act="stk" data-id="${p.id}" data-d="1" aria-label="${tr("One more")}">+</button></div>
      <label class="switch vc"><input type="checkbox" data-act="vis" data-id="${p.id}" ${p.active?"checked":""}>${tr("Shown")}</label></div>`).join("")}</div>`;
}
function oSale() {
  const lines = S.sale.map(l => ({...l, p:P(l.id)})).filter(l => l.p);
  const total = lines.reduce((s,l) => s + l.p.price*l.qty, 0);
  const todays = S.orders.filter(o => o.channel === "counter" && new Date(o.at).toDateString() === new Date().toDateString());
  return `<div class="two"><section class="panel stack"><h2>${tr("New counter sale")}</h2><p class="muted">${tr("For customers who buy in the store. Stock goes down as soon as you save.")}</p>
    <div class="bar" style="margin:0;flex-wrap:nowrap"><select id="saleP" style="flex:1;width:100%" aria-label="${tr("Product")}">${visible().filter(p=>p.stock>0).map(p => `<option value="${p.id}">${esc(p.name)} · ${moneyT(p.price)} · ${tr("{0} in stock", p.stock)}</option>`).join("")}</select><input type="number" id="saleQ" min="1" value="1" style="width:76px" aria-label="${tr("Quantity")}"><button class="btn pri" data-act="saleadd">${tr("Add")}</button></div>
    ${lines.length ? `<div class="lines">${lines.map(l => `<div><span>${l.qty} × <span dir="auto">${esc(l.p.name)}</span> <button class="btn sm bad" data-act="salerm" data-id="${l.id}" style="height:28px;padding:0 8px">${tr("Remove")}</button></span><span>${moneyT(l.p.price*l.qty)}</span></div>`).join("")}</div><div class="total"><span>${tr("Total")}</span><span>${moneyT(total)}</span></div>
    <label class="f">${tr("Customer name (optional)")}<input type="text" id="saleName" maxlength="60" dir="auto"></label><label class="switch"><input type="checkbox" id="salePaid" checked>${tr("Paid now")}</label><button class="btn ok" data-act="salesave">${tr("Save sale · {0}", moneyT(total))}</button>` : `<p class="muted">${tr("Add products to start the receipt.")}</p>`}</section>
    <section class="panel stack"><h2>${tr("Today's counter sales")}</h2>${todays.length ? todays.map(o => `<div class="card"><div class="bar" style="margin:0"><b dir="ltr">${esc(o.id)}</b><span>${moneyT(orderTotal(o))}</span></div><span class="muted">${when(o.at)} · ${(o.items||[]).map(i=>`${num(i.qty)} × ${esc(i.name)}`).join(", ")} · ${o.paid?tr("Paid"):tr("Not paid")}</span></div>`).join("") : `<p class="muted">${tr("No counter sales yet today.")}</p>`}</section></div>`;
}
function oStudents() {
  const ids = S.catalog.stages[S.sstage] || [];
  return `<div class="seg" role="group" aria-label="${tr("Stage")}">${STAGES.map(k => `<button data-act="sstage" data-v="${k}" aria-pressed="${S.sstage===k}">${stageName(k)} (${(S.catalog.stages[k]||[]).length})</button>`).join("")}</div>
    <p class="muted" style="margin-bottom:10px">${tr("Tick the products that belong in the {0} package. Students can add the whole package to their cart in one tap.", stageName(S.sstage))}</p>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:8px">${visible().map(p => `<label class="card switch" style="padding:10px 12px"><input type="checkbox" data-act="stagep" data-id="${p.id}" ${ids.includes(p.id)?"checked":""}><span><span dir="auto">${esc(p.name)}</span><br><span class="cat">${moneyT(p.price)}</span></span></label>`).join("")}</div>`;
}
function oCourses() {
  return `<div class="two"><form class="panel stack" id="courseForm"><h2>${tr("Add a lesson")}</h2><label class="f">${tr("Title")}<input type="text" id="cTitle" maxlength="100" required placeholder="${tr("Rubber dam placement in 5 minutes")}" dir="auto"></label><label class="f">${tr("YouTube or video link")}<input type="url" id="cUrl" required placeholder="https://www.youtube.com/watch?v=…" dir="ltr"></label>
    <label class="f">${tr("Who is it for")}<select id="cAud" style="width:100%"><option value="doctor">${tr("Doctors")}</option>${STAGES.map(k=>`<option value="${k}">${tr("{0} students", stageName(k))}</option>`).join("")}</select></label><label class="f">${tr("Short description")}<textarea id="cDesc" maxlength="300" dir="auto"></textarea></label><button class="btn pri" type="submit" style="justify-self:start">${tr("Add lesson")}</button></form>
    <section class="stack">${S.courses.length ? S.courses.map(c => `<div class="card bar" style="margin:0"><div><b dir="auto">${esc(c.title)}</b><br><span class="muted">${c.aud==="doctor"?tr("Doctors"):esc(stageName(c.aud))}${c.active?"":" · "+tr("Hidden")}</span></div><div class="acts"><button class="btn sm" data-act="ctoggle" data-id="${esc(c.id)}">${c.active?tr("Hide"):tr("Show")}</button><button class="btn sm bad" data-act="cdel" data-id="${esc(c.id)}">${S.confirm===c.id?tr("Tap again"):tr("Delete")}</button></div></div>`).join("") : `<div class="empty"><h3>${tr("No lessons yet")}</h3><p>${tr("Add your first lesson with the form.")}</p></div>`}</section></div>`;
}
function oCommunity() {
  const pend = S.posts.filter(p => p.status === "pending");
  const rep = S.posts.filter(p => p.status === "approved" && num(p.reports) > 0);
  const live = S.posts.filter(p => p.status === "approved" && !num(p.reports)).slice(0,10);
  const row = (p, acts) => `<article class="post"><span><span class="who" dir="auto">${esc(p.author)}</span> <span class="muted">· ${roleName(p.role)} · ${when(p.at)}${num(p.reports)?" · "+tr("Reported {0}×", num(p.reports)):""}</span></span><p class="txt" dir="auto">${esc(p.text)}</p><div class="acts">${acts}</div></article>`;
  return `<div class="stack" style="max-width:760px"><h2>${tr("Waiting for approval ({0})", pend.length)}</h2>${pend.length ? pend.map(p => row(p, `<button class="btn ok sm" data-act="pset" data-id="${esc(p.id)}" data-v="approved">${tr("Approve")}</button><button class="btn sm bad" data-act="pset" data-id="${esc(p.id)}" data-v="hidden">${tr("Decline")}</button>`)).join("") : `<p class="muted">${tr("Nothing waiting.")}</p>`}
    <h2 style="margin-top:12px">${tr("Reported ({0})", rep.length)}</h2>${rep.length ? rep.map(p => row(p, `<button class="btn sm bad" data-act="pset" data-id="${esc(p.id)}" data-v="hidden">${tr("Hide post")}</button><button class="btn sm" data-act="pkeep" data-id="${esc(p.id)}">${tr("Keep it")}</button>`)).join("") : `<p class="muted">${tr("No reports.")}</p>`}
    <h2 style="margin-top:12px">${tr("Live posts")}</h2>${live.length ? live.map(p => row(p, `<button class="btn sm bad" data-act="pset" data-id="${esc(p.id)}" data-v="hidden">${tr("Hide")}</button>`)).join("") : `<p class="muted">${tr("No live posts yet.")}</p>`}</div>`;
}

function draw() {
  nav();
  const v = {shop:vShop, students:vStudents, courses:vCourses, community:vCommunity, orders:vOrders, owner:vOwner}[S.route] || vShop;
  $("#view").innerHTML = v();
  if (S.route === "shop") drawGrid();
  if ($("#dlg").open && dlgRedraw && dlgLive) dlgRedraw();
}

/* ---------- Dialogs ---------- */
let dlgRedraw = null, dlgLive = false;
function openDlg(fn, live = false) { dlgRedraw = fn; dlgLive = live; fn(); const d = $("#dlg"); if (!d.open) d.showModal(); }
function closeDlg() { dlgRedraw = null; $("#dlg").close(); }
$("#dlg").addEventListener("close", () => { dlgRedraw = null; });
$("#dlg").addEventListener("click", e => { if (e.target.id === "dlg") closeDlg(); });
const xBtn = () => `<button class="x" data-act="close" aria-label="${tr("Close")}">×</button>`;
function productDlg(id) {
  let qty = 1;
  const paint = () => {
    const p = P(id); if (!p) return closeDlg();
    const max = Math.max(0, p.stock); qty = Math.min(Math.max(1, qty), Math.max(1, max));
    $("#dlg").innerHTML = `<div class="dlg"><header><h2 style="font-size:20px"><bdi>${esc(p.name)}</bdi></h2>${xBtn()}</header>
      <div class="in"><img src="${esc(safeImg(p))}" alt="" style="background:#fff;border-radius:14px;max-height:300px;object-fit:contain;width:100%"><span class="cat">${esc(catName(p.category))}</span>${p.desc?`<p dir="auto">${esc(p.desc)}</p>`:""}
      <div class="bar" style="margin:0"><span class="price" style="font-size:24px">${money(p.price)}</span><span class="status ${p.stock<=0?"s-rejected":p.stock<=2?"s-pending":"s-delivered"}">${p.stock<=0?tr("Out of stock"):p.stock<=2?tr("Only {0} left", p.stock):tr("In stock")}</span></div></div>
      <footer>${p.stock>0?`<div class="bar" style="margin:0;flex-wrap:nowrap"><div class="qty" style="width:140px"><button data-act="dq" data-d="-1" aria-label="${tr("One less")}">−</button><input type="number" id="dq" value="${qty}" min="1" max="${max}" aria-label="${tr("Quantity")}"><button data-act="dq" data-d="1" aria-label="${tr("One more")}">+</button></div><button class="btn pri" style="flex:1" data-act="dadd" data-id="${p.id}">${tr("Add to cart")}</button></div>`:`<button class="btn" disabled>${tr("Out of stock")}</button>`}</footer></div>`;
  };
  productDlg.setQty = d => { qty += d; paint(); };
  productDlg.qty = () => num($("#dq")?.value) || qty;
  openDlg(paint, true);
}
let placed = null;
function cartDlg() {
  placed = null;
  openDlg(() => {
    if (placed) {
      $("#dlg").innerHTML = `<div class="dlg"><header><h2 style="font-size:20px">${tr("Order sent")}</h2>${xBtn()}</header><div class="in"><div class="panel stack"><h3 dir="ltr" style="text-align:start">${esc(placed)}</h3><p>${tr("Thank you. Vertex Dental will review your order and confirm it soon. You can follow every step in My orders.")}</p></div></div><footer><a class="btn pri" href="#orders" data-act="close">${tr("Track my order")}</a></footer></div>`;
      return;
    }
    const lines = S.cart.map(i => ({...i, p:P(i.id)})).filter(l => l.p && l.p.active);
    const sub = lines.reduce((s,l) => s + l.p.price*l.qty, 0);
    const c = S.cust, m = c.method || "delivery";
    $("#dlg").innerHTML = `<div class="dlg"><header><h2 style="font-size:20px">${tr("Your cart")}</h2>${xBtn()}</header>
      <div class="in">${lines.length ? lines.map(l => `<div class="citem"><img src="${esc(safeImg(l.p))}" alt=""><div><b style="font-size:15px" dir="auto">${esc(l.p.name)}</b><br><span class="muted">${moneyT(l.p.price)}${l.qty>l.p.stock?` · <span style="color:var(--bad)">${tr("Only {0} available", l.p.stock)}</span>`:""}</span></div><div class="qty" style="width:118px"><button data-act="cq" data-id="${l.p.id}" data-d="-1" aria-label="${tr("One less")}">−</button><input value="${l.qty}" readonly aria-label="${tr("Quantity")}"><button data-act="cq" data-id="${l.p.id}" data-d="1" aria-label="${tr("One more")}">+</button></div></div>`).join("")
      + `<div class="total"><span>${tr("Subtotal")}</span><span>${moneyT(sub)}</span></div><p class="note">${tr("Any delivery fee is added by Vertex Dental when the order is approved.")}</p>
      <form id="checkout" class="stack"><h3>${tr("Your details")}</h3><label class="f">${tr("Full name")}<input type="text" id="cName" required maxlength="60" value="${esc(c.name||"")}" autocomplete="name" dir="auto"></label>
      <label class="f">${tr("Mobile number")}<span class="ph-in" dir="ltr"><span>+964</span><input type="tel" id="cPhone" required inputmode="tel" placeholder="770 123 4567" value="${esc((c.phone||"").replace("+964",""))}" autocomplete="tel-national"></span></label>
      <div class="radio" role="radiogroup" aria-label="${tr("Delivery or pickup")}"><label><input type="radio" name="m" value="delivery" ${m==="delivery"?"checked":""}>${tr("Delivery")}</label><label><input type="radio" name="m" value="pickup" ${m==="pickup"?"checked":""}>${tr("Pickup")}</label></div>
      ${m==="delivery"?`<div class="two"><label class="f">${tr("City")}<input type="text" id="cCity" required maxlength="40" value="${esc(c.city||"")}" placeholder="${tr("Baghdad")}" dir="auto"></label><label class="f">${tr("Address")}<input type="text" id="cAddr" required maxlength="120" value="${esc(c.address||"")}" placeholder="${tr("Area, street, nearest landmark")}" dir="auto"></label></div>`:""}
      <label class="f">${tr("Note (optional)")}<input type="text" id="cNote" maxlength="200" placeholder="${tr("Clinic hours, preferred time…")}" dir="auto"></label><p id="cErr" class="note" style="color:var(--bad)" role="alert"></p></form>`
      : `<div class="empty"><h3>${tr("Your cart is empty")}</h3><p>${tr("Add products from the shop or a student package.")}</p></div>`}</div>
      <footer>${lines.length ? `<button class="btn pri" type="submit" form="checkout">${tr("Place order · {0}", moneyT(sub))}</button>` : `<a class="btn pri" href="#shop" data-act="close">${tr("Go to shop")}</a>`}</footer></div>`;
  });
}
function prodEditDlg(id) {
  const isNew = id == null;
  const p = isNew ? {name:"",category:categories()[0]||"Clinical",price:0,stock:0,desc:"",active:true} : P(id);
  if (!p) return;
  let photo = null;
  openDlg(() => {
    if ($("#peForm")) return;
    $("#dlg").innerHTML = `<div class="dlg"><header><h2 style="font-size:20px">${isNew?tr("Add product"):tr("Edit product")}</h2>${xBtn()}</header>
      <form class="in" id="peForm"><label class="f">${tr("Name")}<input type="text" id="peName" required maxlength="80" value="${esc(p.name)}" dir="auto"></label>
      <div class="two"><label class="f">${tr("Category")}<input type="text" id="peCat" required maxlength="30" list="catList" value="${esc(p.category)}" dir="auto"><datalist id="catList">${categories().map(c=>`<option value="${esc(c)}">`).join("")}</datalist></label><label class="f">${tr("Price (IQD)")}<input type="number" id="pePrice" min="0" step="250" required value="${num(p.price)}"></label></div>
      <div class="two"><label class="f">${tr("Stock")}<input type="number" id="peStock" min="0" required value="${num(p.stock)}"></label><label class="f">${tr("Photo (JPG, PNG or WEBP)")}<input type="file" id="pePhoto" accept="image/jpeg,image/png,image/webp"></label></div>
      <img id="pePrev" alt="" src="${isNew?"":esc(safeImg(p))}" style="max-height:160px;object-fit:contain;background:#fff;border-radius:12px;${isNew?"display:none":""}">
      <label class="f">${tr("Description")}<textarea id="peDesc" maxlength="500" dir="auto">${esc(p.desc||"")}</textarea></label><label class="switch"><input type="checkbox" id="peActive" ${p.active?"checked":""}>${tr("Show in the shop")}</label></form>
      <footer><button class="btn pri" type="submit" form="peForm">${isNew?tr("Add product"):tr("Save changes")}</button></footer></div>`;
    $("#pePhoto").addEventListener("change", async e => {
      const f = e.target.files[0]; if (!f) return;
      if (f.size > 8e6) return toast(tr("Choose a photo under 8 MB."));
      try { photo = await shrink(f); $("#pePrev").src = photo; $("#pePrev").style.display = ""; } catch { toast(tr("That photo could not be read.")); }
    });
    $("#peForm").addEventListener("submit", async e => {
      e.preventDefault();
      const name = $("#peName").value.trim(), cat = $("#peCat").value.trim();
      if (name.length < 2 || !cat) return toast(tr("Enter a name and category."));
      let target = isNew ? null : P(id);
      if (isNew) { target = {id:S.catalog.nextId++, img:""}; S.catalog.products.push(target); }
      if (!target) return closeDlg();
      Object.assign(target, {name, category:cat, price:num($("#pePrice").value), stock:num($("#peStock").value), desc:$("#peDesc").value.trim(), active:$("#peActive").checked});
      closeDlg(); await saveCatalog();
      if (photo) await put("photos", {id:target.id, data:photo});
      toast(isNew ? tr("Product added") : tr("Product saved"));
    });
  });
}
function shrink(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const k = Math.min(1, 480 / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.round(im.width*k); c.height = Math.round(im.height*k);
      const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height);
      URL.revokeObjectURL(url); let q = .8, d = c.toDataURL("image/jpeg", q); while (d.length > 120000 && q > .4) { q -= .1; d = c.toDataURL("image/jpeg", q); } res(d); };
    im.onerror = () => { URL.revokeObjectURL(url); rej(); };
    im.src = url;
  });
}

/* ---------- Actions ---------- */
let tt;
function toast(m) { const el = $("#toast"); el.textContent = m; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 2600); }
function addToCart(id, qty=1) {
  const p = P(id); if (!p || p.stock <= 0) return toast(tr("This product is out of stock."));
  const it = S.cart.find(i => i.id === id), have = it ? it.qty : 0;
  const add = Math.min(qty, p.stock - have);
  if (add <= 0) return toast(tr("Only {0} available.", p.stock));
  if (it) it.qty += add; else S.cart.push({id, qty:add});
  LS.set("vd-cart", S.cart); nav(); toast(tr("Added {0} × {1}", add, p.name));
}
async function placeOrder() {
  const name = $("#cName").value.trim(), phone = normPhone($("#cPhone").value);
  const method = document.querySelector('input[name=m]:checked')?.value || "delivery";
  const city = $("#cCity")?.value.trim() || "", address = $("#cAddr")?.value.trim() || "", note = $("#cNote").value.trim();
  const err = m => { $("#cErr").textContent = m; };
  if (name.length < 2) return err(tr("Enter your full name."));
  if (!phone) return err(tr("Enter an Iraqi mobile number, such as 770 123 4567."));
  if (method === "delivery" && (!city || address.length < 4)) return err(tr("Enter your city and address for delivery."));
  const lines = S.cart.map(i => ({...i, p:P(i.id)})).filter(l => l.p && l.p.active);
  const short = lines.find(l => l.qty > l.p.stock);
  if (short) return err(tr("Only {0} of {1} available. Lower the quantity.", short.p.stock, short.p.name));
  if (!lines.length) return;
  S.cust = {...S.cust, name, phone, method, city, address}; LS.set("vd-cust", S.cust);
  for (const l of lines) l.p.stock -= l.qty;
  const d = new Date(), id = `VD-${String(d.getFullYear()).slice(2)}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}-${rid(4).toUpperCase()}`;
  const o = {id, at:Date.now(), by:S.me, channel:"online", status:"pending", history:[{s:"pending",at:Date.now()}], customer:{name,phone,method,city,address,note},
    items:lines.map(l => ({id:l.p.id, name:l.p.name, price:l.p.price, qty:l.qty})), subtotal:lines.reduce((s,l) => s + l.p.price*l.qty, 0), fee:0, ownerNote:""};
  S.cart = []; LS.set("vd-cart", S.cart); S.mine.push(id); LS.set("vd-mine", S.mine);
  placed = id;
  saveCatalog(); await put("orders", o);
}
function restock(o) { for (const i of o.items || []) { const p = P(i.id); if (p) p.stock += num(i.qty); } }

document.addEventListener("click", async e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act, id = b.dataset.id, nid = Number(id), v = b.dataset.v;
  if (b.tagName === "INPUT" || b.tagName === "SELECT") return;
  switch (a) {
    case "close": closeDlg(); break;
    case "open": productDlg(nid); break;
    case "add": addToCart(nid); break;
    case "dq": productDlg.setQty(Number(b.dataset.d)); break;
    case "dadd": addToCart(nid, productDlg.qty()); closeDlg(); break;
    case "fav": S.favs = S.favs.includes(nid) ? S.favs.filter(x => x !== nid) : [...S.favs, nid]; LS.set("vd-favs", S.favs); draw(); break;
    case "cat": S.cat = v; draw(); break;
    case "stage": S.stage = v; draw(); break;
    case "cfilter": S.cfilter = v; draw(); break;
    case "otab": S.otab = v; S.confirm = null; if (S.route !== "owner") location.hash = "owner"; else { draw(); window.scrollTo(0,0); } break;
    case "ofilter": S.ofilter = v; draw(); break;
    case "sstage": S.sstage = v; draw(); break;
    case "addpack": { const ps = (S.catalog.stages[S.stage]||[]).map(P).filter(p => p && p.active && p.stock > 0); ps.forEach(p => { if (!S.cart.find(i => i.id === p.id)) S.cart.push({id:p.id, qty:1}); }); LS.set("vd-cart", S.cart); nav(); toast(tr("Added {0} items to the cart", ps.length)); break; }
    case "cq": { const it = S.cart.find(i => i.id === nid), p = P(nid); if (!it) break; it.qty += Number(b.dataset.d); if (p && it.qty > p.stock) { it.qty = p.stock; toast(tr("Only {0} available.", p.stock)); } if (it.qty <= 0) S.cart = S.cart.filter(i => i !== it); LS.set("vd-cart", S.cart); nav(); dlgRedraw && dlgRedraw(); break; }
    case "advance": { const o = S.orders.find(x => x.id === id); if (!o) break; const n = FLOW[FLOW.indexOf(o.status)+1]; if (!n) break; const u = clone(o); u.status = n; u.history = [...(u.history||[]), {s:n, at:Date.now()}]; if (n === "delivered") u.doneAt = Date.now(); await put("orders", u); toast(`${u.id}: ${tr(FLOW_L[n])}`); break; }
    case "reject": { if (S.confirm !== id) { S.confirm = id; draw(); break; } S.confirm = null; const o = S.orders.find(x => x.id === id); if (!o || o.status !== "pending") break; const u = clone(o); u.status = "rejected"; u.history = [...(u.history||[]), {s:"rejected", at:Date.now()}]; restock(u); saveCatalog(); await put("orders", u); toast(tr("Order rejected. Stock returned.")); break; }
    case "stk": { const p = P(nid); if (!p) break; p.stock = Math.max(0, p.stock + Number(b.dataset.d)); saveCatalog(); break; }
    case "newprod": prodEditDlg(null); break;
    case "editprod": prodEditDlg(nid); break;
    case "saleadd": { const pid = Number($("#saleP")?.value), q = Math.max(1, num($("#saleQ")?.value)), p = P(pid); if (!p) break; const l = S.sale.find(x => x.id === pid), have = l ? l.qty : 0; const n = Math.min(q, p.stock - have); if (n <= 0) { toast(tr("Only {0} in stock.", p.stock)); break; } if (l) l.qty += n; else S.sale.push({id:pid, qty:n}); draw(); break; }
    case "salerm": S.sale = S.sale.filter(l => l.id !== nid); draw(); break;
    case "salesave": { const lines = S.sale.map(l => ({...l, p:P(l.id)})).filter(l => l.p && l.p.stock >= l.qty); if (!lines.length) break; for (const l of lines) l.p.stock -= l.qty; const d = new Date(); const o = {id:`VS-${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}-${rid(4).toUpperCase()}`, at:Date.now(), doneAt:Date.now(), by:S.me, channel:"counter", status:"delivered", paid:!!$("#salePaid")?.checked, history:[{s:"delivered",at:Date.now()}], customer:{name:$("#saleName")?.value.trim()||""}, items:lines.map(l => ({id:l.p.id,name:l.p.name,price:l.p.price,qty:l.qty})), subtotal:lines.reduce((s,l) => s + l.p.price*l.qty, 0), fee:0}; S.sale = []; saveCatalog(); await put("orders", o); toast(tr("Sale {0} saved", o.id)); break; }
    case "ctoggle": { const c = S.courses.find(x => x.id === id); if (c) await put("courses", {...clone(c), active:!c.active}); break; }
    case "cdel": if (S.confirm !== id) { S.confirm = id; draw(); } else { S.confirm = null; await del("courses", id); toast(tr("Lesson deleted")); } break;
    case "pset": { const p = S.posts.find(x => x.id === id); if (p) { await put("posts", {...clone(p), status:v, reports: v === "hidden" ? num(p.reports) : 0}); toast(v === "approved" ? tr("Post approved") : tr("Post hidden")); } break; }
    case "pkeep": { const p = S.posts.find(x => x.id === id); if (p) await put("posts", {...clone(p), reports:0}); break; }
    case "like": { const p = S.posts.find(x => x.id === id); if (!p) break; const u = clone(p); u.likes = Array.isArray(u.likes) ? u.likes : []; u.likes = u.likes.includes(S.me) ? u.likes.filter(x => x !== S.me) : [...u.likes, S.me]; await put("posts", u); break; }
    case "cmt": S.openCmt = S.openCmt === id ? null : id; draw(); break;
    case "report": { const p = S.posts.find(x => x.id === id); if (!p) break; const k = "vd-rep"; const done = LS.get(k, []); if (done.includes(id)) { toast(tr("You already reported this post.")); break; } LS.set(k, [...done, id]); await put("posts", {...clone(p), reports:num(p.reports)+1}); toast(tr("Thanks. The owner will review this post.")); break; }
  }
});
document.addEventListener("change", e => {
  const el = e.target, a = el.dataset?.act, nid = Number(el.dataset?.id);
  if (el.id === "sort") { S.sort = el.value; drawGrid(); return; }
  if (el.name === "m") { S.cust.method = el.value; const keep = {n:$("#cName")?.value, p:$("#cPhone")?.value, note:$("#cNote")?.value}; dlgRedraw && dlgRedraw(); if ($("#cName")) { $("#cName").value = keep.n; $("#cPhone").value = keep.p; $("#cNote").value = keep.note; } return; }
  if (!a) return;
  const p = P(nid);
  if (a === "price" && p) { p.price = num(el.value); saveCatalog(); }
  else if (a === "stock" && p) { p.stock = num(el.value); saveCatalog(); }
  else if (a === "vis" && p) { p.active = el.checked; saveCatalog(); toast(p.active ? tr("Shown in the shop") : tr("Hidden from the shop")); }
  else if (a === "stagep") { const arr = S.catalog.stages[S.sstage] = (S.catalog.stages[S.sstage]||[]).filter(x => x !== nid); if (el.checked) arr.push(nid); saveCatalog(); }
  else if (a === "fee" || a === "onote") { const o = S.orders.find(x => x.id === el.dataset.id); if (o) put("orders", {...clone(o), [a === "fee" ? "fee" : "ownerNote"]: a === "fee" ? num(el.value) : el.value.trim().slice(0,200)}); }
});
document.addEventListener("input", e => {
  if (e.target.id === "q") { S.q = e.target.value; drawGrid(); }
  if (e.target.id === "pq") { S.pq = e.target.value; const pos = e.target.selectionStart; draw(); const n = $("#pq"); if (n) { n.focus(); n.setSelectionRange(pos,pos); } }
});
document.addEventListener("submit", async e => {
  const f = e.target;
  if (f.id === "checkout") { e.preventDefault(); await placeOrder(); if (placed && dlgRedraw) dlgRedraw(); return; }
  if (f.id === "postForm") {
    e.preventDefault();
    const author = $("#pName").value.trim(), text = $("#pText").value.trim(), role = $("#pRole").value;
    if (author.length < 2 || text.length < 3) return toast(tr("Add your name and a message."));
    S.cust = {...S.cust, name:S.cust.name || author, role}; LS.set("vd-cust", S.cust);
    $("#pText").value = ""; $("#pText").blur();
    await put("posts", {id:"p-" + Date.now().toString(36) + rid(3), at:Date.now(), by:S.me, author, role, text, status:"pending", likes:[], comments:[], reports:0});
    toast(tr("Sent. It appears after approval."));
  }
  if (f.id === "courseForm") {
    e.preventDefault();
    const url = $("#cUrl").value.trim();
    if (!okUrl(url)) return toast(tr("Use a link that starts with https://"));
    const c = {id:"c-" + Date.now().toString(36) + rid(3), at:Date.now(), title:$("#cTitle").value.trim(), url, aud:$("#cAud").value, desc:$("#cDesc").value.trim(), active:true};
    f.reset(); document.activeElement?.blur(); await put("courses", c); toast(tr("Lesson added"));
  }
  if (f.dataset.cform) {
    e.preventDefault();
    const p = S.posts.find(x => x.id === f.dataset.cform), inp = f.querySelector("input"), text = inp.value.trim();
    if (!p || !text) return;
    inp.value = ""; inp.blur();
    const u = clone(p); u.comments = [...(Array.isArray(u.comments) ? u.comments : []), {author:S.cust.name || tr("Member"), text:text.slice(0,400), at:Date.now()}];
    await put("posts", u);
  }
});
$("#cartBtn").addEventListener("click", cartDlg);
$("#langBtn").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  try { localStorage.setItem("vd-lang", lang); } catch {}
  applyLang(); draw();
  if ($("#dlg").open) closeDlg();
});

/* ---------- Start ---------- */
applyLang();
loadLocalCols();
route();
(async () => {
  const d = await window.claude?.use?.("db")?.catch?.(() => null);
  if (!d) return;
  db = d;
  try { const u = await window.claude.use("user"); const uid = await u?.id?.(); if (uid) { S.me = uid; } } catch {}
  S.live = true;
  db.doc("store/catalog").onSnapshot(s => {
    if (s.exists) { const c = clone(s.data()); if (Array.isArray(c.products)) { c.stages = c.stages || {}; for (const k of STAGES) c.stages[k] = Array.isArray(c.stages[k]) ? c.stages[k] : []; c.nextId = Math.max(num(c.nextId), ...c.products.map(p => num(p.id) + 1)); if (!catBusy) S.catalog = c; } }
    render();
  }, () => { S.live = false; render(); });
  for (const col of COLS) db.collection(col).onSnapshot(s => { applyCol(col, s.docs.map(x => clone(x.data()))); render(); }, () => {});
  render();
})();
}
