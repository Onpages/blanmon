(function(){
  var PRODUCTS = [{"id": "01", "slug": "lafore", "brand": "ЛАФОРЭ", "vol": "200 мл", "price": 3490, "desc": "Молочко с молочными протеинами растворяет макияж и городскую пыль за одно движение. Без липкости и плёнки.", "file": "01_lafore.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "02", "slug": "sovera", "brand": "СОВЭРА", "vol": "250 мл", "price": 2890, "desc": "Лёгкая текстура на минеральной воде. Снимает макияж и оставляет кожу мягкой.", "file": "02_sovera.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "03", "slug": "amalira", "brand": "АМАЛИРА", "vol": "200 мл", "price": 4280, "desc": "Плотное молочко для вечернего очищения. Работает со стойким макияжем и не стягивает кожу.", "file": "03_amalira.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "04", "slug": "clervel", "brand": "КЛЕРВЭЛЬ", "vol": "150 мл", "price": 3940, "desc": "Формула без отдушки для чувствительной кожи. Убирает макияж и не нарушает защитный барьер.", "file": "04_clervel.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "05", "slug": "belanua", "brand": "БЕЛАНУА", "vol": "200 мл", "price": 5190, "desc": "Бархатистое молочко с маслом камелии. Кожа после него мягкая, без блеска.", "file": "05_belanua.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "06", "slug": "taviera", "brand": "ТАВЬЕРА", "vol": "300 мл", "price": 2590, "desc": "Большой объём для ежедневного ритуала. Снимает макияж за одно движение, без липкости.", "file": "06_taviera.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "07", "slug": "ofirel", "brand": "ОФИРЭЛЬ", "vol": "200 мл", "price": 3750, "desc": "Молочко с экстрактом овса. Успокаивает кожу после города и снимает макияж.", "file": "07_ofirel.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "08", "slug": "sandera", "brand": "САНДЭРА", "vol": "250 мл", "price": 4640, "desc": "Шелковистая текстура, которая тает на коже. Подходит для снятия макияжа с глаз.", "file": "08_sandera.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "09", "slug": "bianera", "brand": "БЬЯНЭРА", "vol": "150 мл", "price": 6450, "desc": "Концентрированное молочко: несколько капель на всё лицо. Экономичный ритуал на каждый вечер.", "file": "09_bianera.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "10", "slug": "levonie", "brand": "ЛЕВОНЬЕ", "vol": "200 мл", "price": 3280, "desc": "Мягкое очищение утром и вечером. Не оставляет плёнки и не требует тоника.", "file": "10_levonie.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "11", "slug": "veltana", "brand": "ВЕЛЬТАНА", "vol": "250 мл", "price": 2980, "desc": "Молочко с рисовым крахмалом. Матирует и снимает макияж, кожа остаётся спокойной.", "file": "11_veltana.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "12", "slug": "elania", "brand": "ЭЛАНИЯ", "vol": "200 мл", "price": 3690, "desc": "Прозрачная текстура без масел. Смывает макияж и не забивает поры.", "file": "12_elania.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "13", "slug": "lusine", "brand": "ЛУСИНЭ", "vol": "150 мл", "price": 4120, "desc": "Компактный формат для поездок. Снимает макияж и увлажняет в один шаг.", "file": "13_lusine.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "14", "slug": "miradora", "brand": "МИРАДОРА", "vol": "200 мл", "price": 5490, "desc": "Молочко с жемчужным протеином. Кожа выглядит отдохнувшей даже после долгого дня.", "file": "14_miradora.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "15", "slug": "vionel", "brand": "ВИОНЭЛЬ", "vol": "250 мл", "price": 2760, "desc": "Лёгкое молочко для утреннего очищения. Освежает и готовит кожу к уходу.", "file": "15_vionel.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "16", "slug": "alevanta", "brand": "АЛЕВАНТА", "vol": "200 мл", "price": 3980, "desc": "Молочко с миндальным маслом. Снимает макияж и оставляет лёгкий уход.", "file": "16_alevanta.jpg", "kind": "milk", "compo": "мягкие очищающие компоненты · глицерин", "usage": "Нанесите на сухую кожу лица и век, мягко помассируйте, затем смойте тёплой водой или снимите ватным диском."}, {"id": "17", "slug": "tea_01_sleep", "kind": "tea", "brand": "БЛАНМОН", "name": "ГЛУБОКИЙ СОН", "compo": "ромашка · липа · мелисса", "vol": "пакетики в индивидуальной упаковке", "price": 890, "desc": "Ромашка, липа и мелисса. Мягкий вечерний сбор: заваривается за пять минут, пьётся медленно.", "file": "tea_01_sleep.jpg", "teaType": "Травяной чай", "volShort": "20 пакетиков", "usage": "Один фильтр-пакетик залить 250 мл горячей воды (95 °C), накрыть и настоять 5–7 минут."}, {"id": "18", "slug": "tea_02_morning", "kind": "tea", "brand": "БЛАНМОН", "name": "ЯСНОЕ УТРО", "compo": "имбирь · лимонник", "vol": "пакетики в индивидуальной упаковке", "price": 940, "desc": "Имбирь и лимонник. Бодрый вкус без кофеина — для тех, кто начинает день раньше города.", "file": "tea_02_morning.jpg", "teaType": "Травяной чай", "volShort": "20 пакетиков", "usage": "Один фильтр-пакетик залить 250 мл горячей воды (95 °C), накрыть и настоять 5–7 минут."}, {"id": "19", "slug": "tea_03_strength", "kind": "tea", "brand": "БЛАНМОН", "name": "ТИХАЯ СИЛА", "compo": "шиповник · иван-чай · чабрец", "vol": "пакетики в индивидуальной упаковке", "price": 890, "desc": "Шиповник, иван-чай и чабрец. Тёплый сбор с ягодной кислинкой и травяным финалом.", "file": "tea_03_strength.jpg", "teaType": "Травяной чай", "volShort": "20 пакетиков", "usage": "Один фильтр-пакетик залить 250 мл горячей воды (95 °C), накрыть и настоять 5–7 минут."}, {"id": "20", "slug": "tea_04_mind", "kind": "tea", "brand": "БЛАНМОН", "name": "СВЕТЛЫЙ УМ", "compo": "мята · розмарин", "vol": "пакетики в индивидуальной упаковке", "price": 920, "desc": "Мята и розмарин. Прохладный сбор для паузы между задачами.", "file": "tea_04_mind.jpg", "teaType": "Травяной чай", "volShort": "20 пакетиков", "usage": "Один фильтр-пакетик залить 250 мл горячей воды (95 °C), накрыть и настоять 5–7 минут."}, {"id": "21", "slug": "nuagel", "kind": "foam", "brand": "НУАЖЕЛЬ", "vol": "150 мл", "price": 2490, "compo": "аминокислоты · пантенол · экстракт хлопка", "desc": "Воздушная пенка на мягкой аминокислотной основе. Смывает городскую пыль и остатки ухода без ощущения стянутости.", "usage": "Одно-два нажатия распределить по влажной коже лица, мягко помассировать и смыть тёплой водой.", "file": "foam_01_nuagel.jpg"}, {"id": "22", "slug": "verdel", "kind": "gel", "brand": "ВЕРДЭЛЬ", "vol": "200 мл", "price": 2190, "compo": "алоэ вера · зелёный чай · глицерин", "desc": "Прозрачный освежающий гель с алоэ и зелёным чаем. Мягко очищает поры и оставляет кожу ровной и спокойной.", "usage": "Небольшое количество вспенить с водой в ладонях, нанести на влажное лицо и смыть. Подходит для утра и вечера.", "file": "gel_01_verdel.jpg"}, {"id": "23", "slug": "mousseline", "kind": "foam", "brand": "МУССЕЛИН", "vol": "150 мл", "price": 2790, "compo": "рисовая вода · масло ши · бетаин", "desc": "Кремовая пенка в тюбике: из капли размером с горошину получается плотное мягкое облако. Не сушит кожу даже в отопительный сезон.", "usage": "Взбить каплю средства между влажными ладонями до плотной пены, распределить по лицу и смыть водой.", "file": "foam_02_mousseline.jpg"}, {"id": "24", "slug": "tea_black_01_peak", "kind": "tea", "teaType": "Чёрный чай", "brand": "БЛАНМОН", "name": "ГОРНАЯ ВЕРШИНА", "compo": "цейлонский крупнолистовой", "note": "цейлонский", "vol": "25 фильтр-пакетиков в индивидуальной упаковке", "volShort": "25 пакетиков", "price": 790, "desc": "Классический чёрный цейлонский чай с высокогорных плантаций. Плотный янтарный настой с мягкой терпкостью и медовым финалом.", "usage": "Один фильтр-пакетик залить 250 мл воды 95 °C и заваривать 3–4 минуты. Хорош сам по себе и с молоком.", "file": "tea_black_01_peak.jpg"}, {"id": "25", "slug": "tea_black_02_evening", "kind": "tea", "teaType": "Чёрный чай", "brand": "БЛАНМОН", "name": "ТИХИЙ ВЕЧЕР", "compo": "чёрный чай · масло бергамота", "note": "с бергамотом", "vol": "25 фильтр-пакетиков в индивидуальной упаковке", "volShort": "25 пакетиков", "price": 840, "desc": "Чёрный индийский чай с натуральным маслом бергамота. Спокойный цитрусовый аромат без резкости — для долгих вечерних разговоров.", "usage": "Один фильтр-пакетик залить 250 мл воды 95 °C и заваривать 3–4 минуты.", "file": "tea_black_02_evening.jpg"}];

  var KEY = 'blanmon_cart_v1';
  function money(v){ return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0\u20BD'; }
  function read(){ try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ return {}; } }
  function write(c){ try { localStorage.setItem(KEY, JSON.stringify(c)); } catch(e){} }
  function count(c){ var n=0, k; for(k in c){ n += c[k]; } return n; }
  function add(id, q){ var c=read(); c[id]=(c[id]||0)+(q||1); write(c); paintCount(); }
  function setQty(id,q){ var c=read(); if(q<=0){ delete c[id]; } else { c[id]=q; } write(c); paintCount(); }
  function paintCount(){ var el=document.querySelectorAll('[data-cart-count]'); var n=count(read());
    for(var i=0;i<el.length;i++){ el[i].textContent=n; } }

  function isTea(p){ return p.kind === 'tea'; }
  function kindLabel(p){
    if (p.kind === 'foam') return 'Пенка для умывания';
    if (p.kind === 'gel') return 'Гель для умывания';
    if (p.kind === 'tea') return p.teaType || 'Травяной чай';
    return 'Очищающее молочко';
  }
  function titleOf(p){ return isTea(p) ? p.name : p.brand; }
  function altOf(p){ return kindLabel(p) + ' ' + titleOf(p) + ' — упаковка, студийное фото'; }
  function subOf(p){ return isTea(p) ? (kindLabel(p) + ' · ' + (p.note || p.compo)) : (kindLabel(p) + ' · ' + p.vol); }
  function cartSubOf(p){ return isTea(p) ? (kindLabel(p) + ' · ' + (p.volShort || p.vol)) : (kindLabel(p) + ' · ' + p.vol); }
  function anchorOf(p){
    if (p.kind === 'foam' || p.kind === 'gel') return 'wash';
    if (p.kind === 'tea') return 'tea';
    return 'catalog';
  }
  function setCam(on){
    try { localStorage.setItem('blanmon_prop', on ? '0' : '1'); } catch(e){}
    document.documentElement.classList.toggle('cam-mode', !!on);
    var prop = !on;
    var links = document.querySelectorAll('a[href]');
    for (var i=0;i<links.length;i++){
      var href = links[i].getAttribute('href');
      if (!href || href.indexOf('.html') === -1) continue;
      href = href.replace(/([?&])(cam|prop)=[^&#]*/g, '$1').replace(/[?&](#|$)/, '$1');
      if (prop) {
        var hashPos = href.indexOf('#');
        var hash = hashPos >= 0 ? href.slice(hashPos) : '';
        var base = hashPos >= 0 ? href.slice(0, hashPos) : href;
        href = base + (base.indexOf('?') >= 0 ? '&' : '?') + 'prop=1' + hash;
      }
      links[i].setAttribute('href', href);
    }
  }
  try {
    var qs = new URLSearchParams(location.search);
    var showProp = qs.get('prop') === '1' || (qs.get('cam') !== '1' && localStorage.getItem('blanmon_prop') === '1');
    document.documentElement.classList.toggle('cam-mode', !showProp);
    document.addEventListener('DOMContentLoaded', function(){ setCam(!showProp); });
  } catch(e){ document.documentElement.classList.add('cam-mode'); }
  document.addEventListener('keydown', function(e){
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'h' || e.key === 'H' || e.key === 'р' || e.key === 'Р') {
      setCam(!document.documentElement.classList.contains('cam-mode'));
    }
    if (e.key === 'r' || e.key === 'R' || e.key === 'к' || e.key === 'К') {
      try { localStorage.removeItem(KEY); } catch(err){}
      location.reload();
    }
    if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function(){});
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(function(){});
      }
    }
  });
  function byId(id){ for(var i=0;i<PRODUCTS.length;i++){ if(PRODUCTS[i].id===id) return PRODUCTS[i]; } return null; }
  window.BLANMON = { PRODUCTS:PRODUCTS, money:money, read:read, write:write, count:count, add:add, setQty:setQty, byId:byId, paintCount:paintCount, isTea:isTea, kindLabel:kindLabel, titleOf:titleOf, altOf:altOf, subOf:subOf, cartSubOf:cartSubOf, anchorOf:anchorOf, setCam:setCam };
  document.addEventListener('DOMContentLoaded', function(){
    paintCount();
    var btns = document.querySelectorAll('[data-add]');
    for(var i=0;i<btns.length;i++){
      btns[i].addEventListener('click', function(e){
        e.preventDefault();
        var id = this.getAttribute('data-add');
        add(id,1);
        var old = this.textContent; this.textContent = 'Добавлено';
        var self=this; setTimeout(function(){ self.textContent = old; }, 1200);
      });
    }
  });
})();
