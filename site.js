const languageIndex = {en: 0, 'fa-AF': 1, ps: 2};
const selector = '.skip, nav a, .about p, .zone-legend button, .nav-contact span, .hero p, .actions span, .section-head h2:not([data-fa]), .section-head p, .scene-copy h2, .scene-copy p, .map-panel label, .map-panel p, #province-email, .map-credit, .steps h3, .steps p, #contact-title, .contact p, footer .shell span, #map-title';
const copy = new Map(`
About|درباره ما|زموږ په اړه
About Habibzoy Logistics|درباره حبیب‌زوی لوژستیک|د حبیب‌زوی لوژستیک په اړه
Habibzoy Afghan Latifi Logistic Services Company works in Afghanistan, coordinating transport, cargo distribution, procurement, field assignments, and logistics for events and training.|شرکت خدمات لوژستیکی حبیب‌زوی افغان لطیفی در افغانستان فعالیت دارد و ترانسپورت، توزیع محموله، تدارکات، مأموریت‌های ساحوی و لوژستیک رویدادها و دوره‌های آموزشی را هماهنگ می‌کند.|د حبیب‌زوی افغان لطیفي لوژستیکي خدمتونو شرکت په افغانستان کې فعالیت کوي او ترانسپورټ، د بار وېش، تدارکات، ساحوي دندې او د غونډو او روزنې لوژستیک همغږي کوي.
Transport|ترانسپورت|ترانسپورټ
Cargo|باربری|بار لېږد
Events & training|رویدادها و آموزش|غونډې او روزنه
Ports & borders|بنادر و مرزها|بندرونه او پولې
Field logistics|لوژستیک ساحوی|ساحوي لوژستیک
Procurement|تدارکات|تدارکات
Central · Kabul|مرکز · کابل|مرکزي زون · کابل
Eastern · Nangarhar|شرق · ننگرهار|ختیځ زون · ننګرهار
Western · Herat|غرب · هرات|لوېدیځ زون · هرات
Southern · Kandahar|جنوب · قندهار|سویلي زون · کندهار
Northern · Balkh / Mazar-e-Sharif|شمال · بلخ / مزارشریف|شمالي زون · بلخ / مزار شریف
Habibzoy Afghan Latifi Logistic Services Company is an Afghanistan-based company that helps organizations coordinate the people, goods, and equipment they need for their work. We support events and training programs, freight and distribution, vehicle and driver coordination, border logistics, procurement, and field projects across the country. We plan each assignment around the client’s locations, schedule, and handover requirements.|شرکت خدمات لوژستیکی حبیب‌زوی افغان لطیفی در افغانستان فعالیت دارد و به سازمان‌ها کمک می‌کند تا افراد، محموله‌ها و تجهیزات مورد نیاز خود را هماهنگ کنند. ما در سراسر کشور از رویدادها و برنامه‌های آموزشی، باربری و توزیع، هماهنگی وسایط و رانندگان، لوژستیک مرزی، تدارکات و پروژه‌های ساحوی پشتیبانی می‌کنیم. هر مأموریت را بر اساس محل، زمان‌بندی و نیازهای تحویل مشتری برنامه‌ریزی می‌کنیم.|د حبیب‌زوی افغان لطیفي لوژستیکي خدمتونو شرکت په افغانستان کې فعالیت کوي او له ادارو سره د اړتیا وړ کسانو، محمولو او تجهیزاتو په همغږۍ کې مرسته کوي. موږ په ټول هېواد کې د غونډو او روزنیزو پروګرامونو، بار لېږد او وېش، د وسایطو او موټرچلوونکو همغږۍ، سرحدي لوژستیک، تدارکاتو او ساحوي پروژو ملاتړ کوو. هره دنده د پېرودونکي د ځای، مهالویش او سپارلو اړتیاوو ته په پام پلان کوو.
Plan staff transfers, daily shuttles, or multi-day field travel. We confirm pickup points, vehicle requirements, driver assignments, and trip reporting before dispatch.|انتقال کارکنان، رفت‌وآمد روزانه یا سفر چندروزه ساحوی را برنامه‌ریزی کنید. محل سوارشدن، نوع وسایط، وظایف رانندگان و گزارش سفر پیش از اعزام تأیید می‌شوند.|د کارکوونکو تګ راتګ، ورځني شټلونه یا څو ورځني ساحوي سفرونه تنظیم کړئ. تر استولو مخکې د سپرېدو ځایونه، وسایط، موټرچلوونکي او د سفر راپورونه تاییدوو.
Share the cargo dimensions, quantity, origin, destination, and delivery deadline. We coordinate loading, staging, dispatch, and proof of delivery around those requirements.|ابعاد و مقدار محموله، مبدأ، مقصد و مهلت تحویل را مشخص کنید. بارگیری، آماده‌سازی، اعزام و تأیید تحویل را بر همین اساس هماهنگ می‌کنیم.|د بار اندازه، شمېر، مبدا، منزل او وروستۍ نېټه راکړئ. بارول، چمتو کول، استول او د سپارلو سند د دغو اړتیاوو له مخې همغږي کوو.
For a workshop, conference, or training, we coordinate venue layout, materials, refreshments, equipment, and participant transport. We agree on the on-site schedule and handover before the event.|برای کارگاه، کنفرانس یا دوره آموزشی، چیدمان محل، مواد، پذیرایی، تجهیزات و انتقال اشتراک‌کنندگان را هماهنگ می‌کنیم. برنامه ساحوی و تحویل پیش از رویداد توافق می‌شود.|د ورکشاپ، کنفرانس یا روزنې لپاره د ځای ترتیب، توکي، خواړه، تجهیزات او د ګډونوالو لېږد همغږي کوو. له غونډې مخکې د ساحې پر مهالویش او سپارلو هوکړه کوو.
Share the crossing, cargo type, and planned dates. We coordinate the inland route, partner handover, and preparation of shipment documents needed for the assignment.|گذرگاه، نوع محموله و تاریخ‌های مورد نظر را مشخص کنید. مسیر داخلی، تحویل به همکار و آماده‌سازی اسناد محموله را هماهنگ می‌کنیم.|د تېرېدو ځای، د بار ډول او ټاکلې نېټې راکړئ. کورنۍ لارې، شریک ته د بار سپارل او د محمولې د اسنادو چمتو کول همغږي کوو.
For provincial activities, we coordinate local providers, equipment, supplies, and transport. The schedule and handover records follow the project’s site and reporting requirements.|برای فعالیت‌های ولایتی، عرضه‌کنندگان محلی، تجهیزات، مواد و ترانسپورت را هماهنگ می‌کنیم. برنامه و اسناد تحویل بر اساس محل پروژه و نیازهای گزارش‌دهی تنظیم می‌شوند.|د ولایتي فعالیتونو لپاره ځایي عرضه کوونکي، تجهیزات، توکي او ترانسپورټ همغږي کوو. مهالویش او د سپارلو اسناد د پروژې له ځای او راپور ورکولو اړتیاوو سره سم برابروو.
Send your specifications, quantities, and delivery dates. We source options, coordinate quotations, follow up on orders, and document delivery to the receiving team.|مشخصات، مقدار و تاریخ تحویل را ارسال کنید. گزینه‌های تهیه را پیدا می‌کنیم، نرخ‌ها و سفارش‌ها را پیگیری می‌کنیم و تحویل به تیم دریافت‌کننده را ثبت می‌کنیم.|مشخصات، شمېر او د سپارلو نېټې راواستوئ. د پېرلو لارې مومو، نرخونه او فرمایشونه تعقیبوو، او ترلاسه کوونکي ټیم ته سپارل ثبتوو.
Skip to content|رفتن به محتوا|منځپانګې ته لاړ شئ
Services|خدمات|خدمتونه
Our coverage|پوشش ما|زموږ پوښښ
Coverage|پوشش|پوښښ
How we work|روش کار ما|زموږ د کار بهیر
Contact us|تماس|اړیکه
Transport andfield logistics.|ترانسپورت و لوژستیک ساحوی|ترانسپورټ او ساحوي لوژستیک
Driver management, freight coordination, and event logistics for organizations working across Afghanistan.|مدیریت رانندگان، هماهنگی باربری و لوژستیک رویدادها برای سازمان‌های فعال در سراسر افغانستان.|په ټول افغانستان کې د فعالو ادارو لپاره د موټرچلوونکو مدیریت، د بار لېږد همغږي او د غونډو لوژستیک.
Explore services|دیدن خدمات|خدمتونه وګورئ
Email an inquiry|ارسال درخواست از طریق ایمیل|پوښتنه په برېښنالیک واستوئ
What we do|خدمات ما|زموږ خدمتونه
Choose support for a single assignment or combine services around your schedule, locations, and reporting needs.|برای یک مأموریت مشخص یا چند خدمت هماهنگ با زمان‌بندی، محل و نیازهای گزارش‌دهی خود درخواست دهید.|د یوې دندې لپاره مرسته وغواړئ، یا د خپل مهالویش، ځایونو او راپور ورکولو اړتیاوو سره سم څو خدمتونه یوځای کړئ.
Transport & driver management|ترانسپورت و مدیریت رانندگان|ترانسپورټ او د موټرچلوونکو مدیریت
Vehicle and driver coordination, staff transfers, route planning, dispatch scheduling, and trip reporting.|هماهنگی وسایط و رانندگان، انتقال کارمندان، برنامه‌ریزی مسیر، زمان‌بندی اعزام و گزارش سفر.|د وسایطو او موټرچلوونکو همغږي، د کارکوونکو لېږد، د لارې ټاکنه، د استولو مهالویش او د سفر راپورونه.
Cargo & distribution|باربری و توزیع|بار لېږد او وېش
Pickup, cargo staging, coordinated delivery, last-mile support, and proof of receipt.|جمع‌آوری و آماده‌سازی محموله، تحویل هماهنگ، انتقال تا مقصد نهایی و تأیید رسید.|د بار راټولول او چمتو کول، همغږی سپارل، تر وروستي منزل پورې لېږد او د ترلاسه کولو سند.
Event & training management|مدیریت رویدادها و آموزش|د غونډو او روزنې مدیریت
Venue setup, participant registration and transport, catering and equipment coordination, and on-site support for workshops, conferences, and training sessions.|آماده‌سازی محل، ثبت‌نام و انتقال شرکت‌کنندگان، هماهنگی پذیرایی و تجهیزات و پشتیبانی حضوری از کارگاه‌ها، کنفرانس‌ها و دوره‌های آموزشی.|د ځای چمتو کول، د ګډونوالو نوملیکنه او لېږد، د خوړو او تجهیزاتو همغږي او له ورکشاپونو، کنفرانسونو او روزنیزو غونډو سره په ځای کې مرسته.
Port & border coordination|هماهنگی بنادر و گذرگاه‌های مرزی|د بندرونو او پولو همغږي
Coordinate inland gateways, dry ports, and partner handovers for cross-border shipments. Confirm routes, documentation, and provider availability for each assignment.|هماهنگی گذرگاه‌های زمینی، بنادر خشک و تحویل محموله به همکاران در حمل‌ونقل برون‌مرزی. مسیرها، اسناد و دسترسی به خدمات برای هر مأموریت تأیید می‌شوند.|د پولې هاخوا بارونو لپاره د ځمکنیو لارو، وچو بندرونو او شریکانو ته د بار سپارلو همغږي. د هرې دندې لپاره لارې، اسناد او د خدمت‌وړاندې کوونکو شتون تاییدېږي.
Project & field logistics|لوژستیک پروژه و ساحه|د پروژو او ساحې لوژستیک
Mobilization of people, supplies, and equipment, including local provider coordination, field scheduling, and documented handovers.|بسیج افراد، تدارکات و تجهیزات، هماهنگی با عرضه‌کنندگان محلی، زمان‌بندی ساحوی و تحویل مستند.|د خلکو، اکمالاتو او تجهیزاتو چمتو کول، له ځایي خدمت‌وړاندې کوونکو سره همغږي، ساحوي مهالویش او مستند سپارل.
Procurement & supply support|پشتیبانی تدارکات و اکمالات|د تدارکاتو او اکمالاتو ملاتړ
Supplier sourcing, quotation coordination, order follow-up, and handover of materials to project teams.|شناسایی عرضه‌کنندگان، هماهنگی نرخ‌گیری، پیگیری سفارش‌ها و تحویل مواد به تیم‌های پروژه.|د عرضه‌کوونکو موندل، د نرخونو همغږي، د فرمایشونو تعقیب او د پروژې ټیمونو ته د توکو سپارل.
34 provinces. One network.|یک شبکه در ۳۴ ولایت|په ۳۴ ولایتونو کې یوه شبکه
Select a province to include it in your logistics inquiry.|یک ولایت را انتخاب کنید تا در درخواست لوژستیکی شما درج شود.|یو ولایت وټاکئ چې ستاسو د لوژستیک په غوښتنه کې شامل شي.
Map of Afghanistan’s 34 provinces|نقشۀ ۳۴ ولایت افغانستان|د افغانستان د ۳۴ ولایتونو نقشه
Choose a province|انتخاب ولایت|ولایت وټاکئ
We confirm routes, local resources, and delivery schedules when we scope your assignment.|هنگام تعیین جزئیات کار، مسیر، امکانات محلی و زمان تحویل را تأیید می‌کنیم.|د دندې د جزئیاتو د ټاکلو پر مهال لارې، ځایي امکانات او د سپارلو وختونه تاییدوو.
Email about this province|ارسال ایمیل دربارۀ این ولایت|د دې ولایت په اړه برېښنالیک واستوئ
Map data: geoBoundaries|داده‌های نقشه: geoBoundaries|د نقشې معلومات: geoBoundaries
Habibzoy Afghan Latifi Logistic Services Company coordinates each assignment around the agreed scope and delivery requirements.|شرکت خدمات لوژستیکی حبیب‌زوی افغان لطیفی هر مأموریت را بر اساس چارچوب توافق‌شده و نیازهای تحویل هماهنگ می‌کند.|د حبیب‌زوی افغان لطیفي لوژستیکي خدمتونو شرکت هره دنده د هوکړه شوې ساحې او د سپارلو د اړتیاوو پر بنسټ همغږي کوي.
Confirm the scope|تأیید چارچوب کار|د کار حدود تایید کړئ
Agree on dates, sites, volumes, and what the receiving team needs.|توافق بر تاریخ‌ها، محل‌ها، حجم محموله و نیازهای تیم دریافت‌کننده.|د نېټو، ځایونو، حجم او د ترلاسه کوونکي ټیم د اړتیاوو په اړه هوکړه.
Coordinate the assignment|هماهنگی مأموریت|د دندې همغږي
Schedule drivers, vehicles, and suppliers, and communicate changes during execution.|زمان‌بندی رانندگان، وسایط و عرضه‌کنندگان و اطلاع‌رسانی تغییرات در جریان کار.|د موټرچلوونکو، وسایطو او عرضه‌کوونکو مهالویش برابرول او د کار پر مهال د بدلونونو خبر ورکول.
Document the handover|ثبت اسناد تحویل|د سپارلو اسناد ثبتول
Capture delivery records and close out any outstanding items with the client.|ثبت اسناد تحویل و پیگیری موارد باقی‌مانده با مشتری.|د سپارلو اسناد ثبتول او له پېرودونکي سره د پاتې چارو بشپړول.
Tell us what you need|نیاز خود را با ما در میان بگذارید|خپله اړتیا راته ووایئ
Include your dates, locations, and the support you’re looking for.|تاریخ‌ها، محل‌ها و نوع خدمات مورد نیاز خود را درج کنید.|نېټې، ځایونه او د اړتیا وړ خدمتونه ولیکئ.
Habibzoy Afghan Latifi Logistic Services Company|شرکت خدمات لوژستیکی حبیب‌زوی افغان لطیفی|د حبیب‌زوی افغان لطیفي لوژستیکي خدمتونو شرکت
`.trim().split('\n').map(line => { const [en, ...regional] = line.split('|'); return [en, regional]; }));

const items = [...document.querySelectorAll(selector)].map(node => ({
  node, original: node.innerHTML, key: node.textContent.trim()
}));
const email = 'inquiries@habibzoylogistics.com';
const picker = document.querySelector('#province');
const provinceName = document.querySelector('#province-name');
const provinceEmail = document.querySelector('#province-email');
const map = document.querySelector('.province-map');
const paths = [...map.querySelectorAll('[data-province]')];
const hubs = [...document.querySelectorAll('[data-hub]')];
let activeLanguage = 'en';
let selected = 10;

function selectProvince(index) {
  selected = index;
  const lang = languageIndex[activeLanguage];
  const name = provinces[index][lang];
  const subjects = ['Logistics inquiry', 'درخواست خدمات لوژستیکی', 'د لوژستیک خدمتونو غوښتنه'];
  picker.value = String(index);
  provinceName.textContent = name;
  provinceEmail.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subjects[lang] + ' — ' + name);
  paths.forEach((path, i) => path.classList.toggle('selected', i === index));
  hubs.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.zone === paths[index].dataset.zone)));
}

function setLanguage(lang) {
  activeLanguage = lang;
  document.querySelector('#lang b').textContent=({'en':'EN','fa-AF':'دری',ps:'پښتو'})[lang];
  document.querySelectorAll('[data-fa]').forEach(el=>{
    el.dataset.en ||= el.innerHTML;
    el.innerHTML=el.dataset[lang.split('-')[0]];
  });
  paths.forEach((el,i)=>el.querySelector('title').textContent=provinces[i][languageIndex[lang]]);
  ['menu','prev','next'].forEach((id,i)=>document.getElementById(id).ariaLabel=[['Menu','Previous','Next'],['فهرست','قبلی','بعدی'],['غورنۍ','مخکینی','بل']][languageIndex[lang]][i]);
  const index = languageIndex[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = index ? 'rtl' : 'ltr';
  const metadata = [
    ['Habibzoy Logistics | Transport & Logistics Support','Main navigation','Language'],
    ['حبیب‌زوی لوژستیک | ترانسپورت و خدمات لوژستیکی','پیمایش اصلی','زبان'],
    ['حبیب‌زوی لوژستیک | ترانسپورټ او لوژستیکي خدمتونه','اصلي غورنۍ','ژبه']
  ][index];
  document.title = metadata[0];
  document.querySelector('nav').setAttribute('aria-label', metadata[1]);
  document.querySelector('.languages').setAttribute('aria-label', metadata[2]);
  document.querySelector('#services').setAttribute('aria-label', ['Logistics services','خدمات لوژستیکی','لوژستیکي خدمتونه'][index]);
  items.forEach(({node, original, key}) => {
    if (index && copy.has(key)) node.textContent = copy.get(key)[index - 1];
    else node.innerHTML = original;
  });
  document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  picker.replaceChildren(...provinces.map((names, i) => new Option(names[index], String(i))));
  selectProvince(selected);
}
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
hubs.forEach(button => button.addEventListener('click', () => selectProvince(Number(button.dataset.hub))));
picker.addEventListener('change', () => selectProvince(Number(picker.value)));
map.addEventListener('click', event => {
  const choice = event.target.closest('[data-province]');
  if (choice) selectProvince(Number(choice.dataset.province));
});
paths.forEach(el=>el.append(document.createElementNS(map.namespaceURI,'title')));
setLanguage('en');

const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const nav=$('.nav'), menu=$('#menu'), lang=$('#lang');
function closeNav(target){
  for(const btn of [menu,lang])btn.setAttribute('aria-expanded',String(btn===target && btn.getAttribute('aria-expanded')==='false'));
  nav.classList.toggle('open',menu.getAttribute('aria-expanded')==='true');
}
document.addEventListener('click',e=>closeNav(e.target.closest('#menu,#lang')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
function checkTop(){nav.classList.toggle('dark',scrollY>40)}
addEventListener('scroll',checkTop,{passive:true});checkTop();
let current=0;
const slides=all('.slide');
function show(delta){
 current=(current+delta+slides.length)%slides.length;
 slides.forEach((s,i)=>{
   s.inert=i!==current;
   s.classList.toggle('active',!s.inert);
   s.setAttribute('aria-hidden',s.inert);
 });
 $('.controls strong').textContent='0'+(current+1);
 $('.controls i').style.setProperty('--progress', ((current + 1) / slides.length) * 100 + '%');
}
show(0);
$('#prev').onclick=()=>show(-1);
$('#next').onclick=()=>show(1);
let start;
$('.hero').addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
$('.hero').addEventListener('touchend',e=>{
 if(!start)return;
 const dx=start.clientX-e.changedTouches[0].clientX;
 if(Math.abs(dx)>60 && Math.abs(start.clientY-e.changedTouches[0].clientY)<60)show(Math.sign(dx));
},{passive:true});
const rows = all('.service-scene');
rows.forEach((row,i)=>{
 const h=row.querySelector('h2'), img=row.querySelector('img');
 $('.photos').append(img);
 const b=document.createElement('button');
 b.type = 'button';
 b.append(...h.childNodes);
 h.append(b);
 const translatedHeading = items.find(item => item.node === h);
 if (translatedHeading) translatedHeading.node = b;
 b.onclick=()=>activate(i);
});
function activate(index){
 rows.forEach((row,i)=>{
  row.classList.toggle('chosen',index===i);
  row.querySelector('button').setAttribute('aria-expanded',index===i);
  $('.photos').children[i].classList.toggle('chosen',index===i);
 });
}
function openLinkedService() {
 const index = rows.findIndex(row => '#' + row.id === location.hash);
 if (index >= 0) activate(index);
}
activate(0);
openLinkedService();
window.addEventListener('hashchange', openLinkedService);
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('visible',e.isIntersecting)));
 all('[data-reveal],.service-grid').forEach(el=>{el.classList.add('reveal');obs.observe(el)});
}
