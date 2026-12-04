'use strict';
/* =====================================================================
   24 Little Christmas Surprises  ·  Pink Champagne Christmas
   ---------------------------------------------------------------------
   1) SETTINGS          → CONFIG   (start date, test mode, language...)
   2) YOUR OWN CONTENT  → CUSTOM   (boxes 3, 5, 11, 13, 15, 22, 24)
   3) Below: engine + the 24 experiences (English + Turkish)
   ===================================================================== */

/* ---------------------------------------------------------------------
   1) SETTINGS
   --------------------------------------------------------------------- */
const CONFIG = {
  startDate: '2026-12-01',   // Box 1 opens on this date (YYYY-MM-DD); box 2 the next day, ...
  testMode: false,           // true → no date lock, every box can be opened
  fakeToday: '',             // e.g. '2026-12-15' → pretend today is that date (empty = real date)
  showDevButton: false,      // the ⚙ test button at the bottom right. Set to false before sharing!
  defaultLang: 'tr',         // 'en' or 'tr' (visitors can switch with the EN | TR button)
  sender: { en: 'Müni', tr: 'Müni' },   // signature of the day-1 letter
  storageKey: 'pinkChampagneAdvent_v1'
};

/* ---------------------------------------------------------------------
   2) YOUR OWN CONTENT
   Put photos into the "images" folder, e.g. image: 'images/song.jpg'
   `emoji`, `image`, `link`, `embed` are shared by both languages;
   texts live inside `en: {...}` and `tr: {...}`. Empty fields are hidden.
   (If you only fill in `en`, Turkish visitors will see the English text.)
   --------------------------------------------------------------------- */
const CUSTOM = {
  3: { // Song of the day
    emoji: '', image: 'images/sarki.jpg', link: '', embed: '',
    en: { heading: 'Song of the Day', title: 'Hayatı Yaşa', sub: 'Duman', text: '', linkLabel: 'Listen to the song' },
    tr: { heading: 'Günün Şarkısı', title: 'Hayatı Yaşa', sub: 'Duman', text: 'Bu yıl en çok dinlediğim şarkıymış, Sen de Spotify wrapini benimle paylaş!!!', linkLabel: 'Şarkıyı dinle' }
  },
  4: { // Christmas dinner recipe
    emoji: '', image: 'images/tavuk.jpg', link: '',
    en: {
      heading: 'Christmas Dinner Recipe', title: 'Orange & Rosemary Roast Chicken', sub: '1 h 30 min · serves 4',
      text: 'A golden, fragrant main dish for the Christmas table, finished with a cranberry glaze.',
      list: ['1 whole chicken (about 1.5 kg)', '2 oranges', '3 sprigs fresh rosemary', '4 cloves garlic', '3 tbsp soft butter', '2 tbsp cranberry sauce or jam', 'Salt and black pepper', 'Baby potatoes and carrots to roast alongside'],
      steps: ['Heat the oven to 200°C (390°F).', 'Mix the butter with chopped rosemary, minced garlic, salt and pepper. Rub it over and under the skin of the chicken.', 'Stuff the cavity with orange quarters and a few rosemary sprigs.', 'Set the chicken in a tray, surround it with potatoes and carrots, and roast for 1 hour 15 minutes.', 'Brush with cranberry sauce for the last 15 minutes until glossy.', 'Rest for 10 minutes before carving, and serve with the roasted vegetables.']
    },
    tr: {
      heading: 'Yılbaşı Sofrası Tarifi', title: 'Portakallı Biberiyeli Fırın Tavuk', sub: '1 sa 30 dk · 4 kişilik',
      text: 'Yılbaşı sofrasının altın renkli, mis kokulu ana yemeği; üzerinde kızılcık sosu ile.',
      list: ['1 bütün tavuk (yaklaşık 1,5 kg)', '2 portakal', '3 dal taze biberiye', '4 diş sarımsak', '3 yemek kaşığı yumuşak tereyağı', '2 yemek kaşığı kızılcık sosu veya reçeli', 'Tuz ve karabiber', 'Yanında pişecek minik patates ve havuç'],
      steps: ['Fırını 200°C olarak ısıt.', 'Tereyağını doğranmış biberiye, ezilmiş sarımsak, tuz ve karabiberle karıştır. Tavuğun üzerine ve derisinin altına sür.', 'Tavuğun içine dörde bölünmüş portakal ve birkaç dal biberiye doldur.', 'Tavuğu tepsiye koy, etrafına patates ve havuçları diz, 1 saat 15 dakika pişir.', 'Son 15 dakikada kızılcık sosunu sürerek parlat.', 'Dilimlemeden önce 10 dakika dinlendir, kızarmış sebzelerle servis et.']
    }
  },
  5: { // Movie of the day
    emoji: '', image: 'images/holiday.jpg', link: 'https://www.youtube.com/watch?v=wk9caHO3pW0',
    en: { heading: 'Movie of the Day', title: 'Movie title goes here', sub: 'Year · Genre', text: 'Write why you recommend it, and what to sip while watching.', linkLabel: 'Watch the trailer' },
    tr: { heading: 'Günün Film Önerisi', title: 'Tatil(Holiday)', sub: '2006 · Rom-Com', text: 'En en en sevdiğim yılbaşı temalı film. İzlemediysen mutlaka izle bayııılacaksıınn!!!. Bana da fotoğraf atmayı unutma :)', linkLabel: 'Fragmanı izle' }
  },
  11: { // Little Christmas recipe
    emoji: '', image: 'images/zencefil.jpg', link: '',
    en: {
      heading: 'A Little Christmas Recipe', title: 'Gingerbread Cookies', sub: '30 min · ~20 cookies',
      text: 'This is a sample recipe – swap it for your own!',
      list: ['250 g flour', '100 g butter', '½ cup brown sugar', '2 tbsp honey', '1 egg', '1 tsp ginger', '1 tsp cinnamon', '1 tsp baking powder'],
      steps: ['Mix the butter, sugar and honey well.', 'Add the egg, then the dry ingredients little by little and bring the dough together.', 'Rest it in the fridge for 20 minutes.', 'Roll it out, cut with cookie cutters and bake at 180°C (350°F) for 8–10 minutes.', 'Once cool, decorate with sugar icing']
    },
    tr: {
      heading: 'Küçük Bir Yılbaşı Tarifi', title: 'Zencefilli Kurabiye', sub: '30 dk · ~20 adet',
      text: 'Örnek bir tarif koydum, kendi tarifinle değiştirebilirsin.',
      list: ['250 g un', '100 g tereyağı', '½ su bardağı esmer şeker', '2 yemek kaşığı bal', '1 yumurta', '1 tatlı kaşığı zencefil', '1 tatlı kaşığı tarçın', '1 çay kaşığı kabartma tozu'],
      steps: ['Tereyağı, şeker ve balı iyice karıştır.', 'Yumurtayı ekle, sonra kuru malzemeleri azar azar ilave edip hamuru topla.', 'Buzdolabında 20 dakika dinlendir.', 'Aç, kalıplarla kes ve 180°C fırında 8–10 dakika pişir.', 'Soğuyunca üzerini şekerli süslerle süsle']
    }
  },
  13: { // Compliments (shown randomly; add as many as you like)
    en: { compliments: [
      'The moment you walk into a room, it lights up.',
      'Your smile can warm even the coldest winter day.',
      'Being around you just feels good. Did you know that?',
      'Your kind heart and your good energy both show.',
      'I am so glad you are in my life.',
      'You are a gift – even without the ribbon.',
      'Your eyes sparkle when you talk about things you love.',
      'The way you look at life inspires me too.',
      'You are one of the loveliest surprises of this year.',
      'Do yourself a favor today: remember how wonderful you are.'
    ] },
    tr: { compliments: [
      'Bir odaya girdiğinde ortam bir anda aydınlanıyor,enerji veriyorsun.',
      'Gülüşün, çok tatlı. ',
      'Yanında olmak insanı iyi hissettiriyor, iyi ki varsın.',
      'Güzel kalbin, güzel enerjin; ikisi de çok belli oluyor.',
      'İyi ki hayatımdasın, iyi ki arkadaşımsın.',
      'Keşke şuan bir kahve içebilsek',
      'Sevdiğin şeylerden konuşurken gözlerin parlıyor.',
      'Hayata baktığın şekil bana da ilham veriyor.',
    ] }
  },
  15: { // Book of the day
    emoji: '', image: 'images/kitap.jpg', link: 'https://www.kitapyurdu.com/kitap/sevgiler-annen/743722.html?srsltid=AY6E962o-JiXjvi1FAzoMILjbCsGfwWGhDKQs-Em4OjOwwVdxgdS3LlR',
    en: { heading: 'Book of the Day', title: 'The Hunger Games', sub: 'Suzanne Collins', text: '', linkLabel: 'Take a look' },
    tr: { heading: 'Günün Kitap Önerisi', title: 'Sevgiler, Annen ', sub: ' Iliana Xander', text: 'Bu yıl çok beğenilen gerilim, gizem romanıymış.Ben de okumak istedim, beraber okuyalım mı?', linkLabel: 'Kitaba göz at' }
  },
  22: { // Hot drink of the day
    emoji: '', image: 'images/latte.jpg', link: '',
    en: {
      heading: 'Hot Drink of the Day', title: 'Cinnamon Latte', sub: 'The hero of winter evenings',
      text: '',
      list: ['1 shot of espresso or strong coffee', '1 cup milk', '1 tsp sugar or honey', '½ tsp cinnamon', 'A cinnamon stick for stirring'],
      steps: ['Warm the milk and froth it with a whisk.', 'Stir the cinnamon and sugar into the coffee.', 'Pour in the milk, spoon the foam on top and dust with a little more cinnamon.']
    },
    tr: {
      heading: 'Günün Sıcak İçeceği', title: 'Tarçınlı Latte', sub: 'Kış akşamlarının kurtarıcısı',
      text: '',
      list: ['1 shot espresso ya da sert kahve', '1 bardak süt', '1 tatlı kaşığı şeker veya bal', '½ tatlı kaşığı tarçın', 'Karıştırmak için tarçın çubuğu'],
      steps: ['Sütü ısıt ve çırpıcıyla köpürt.', 'Tarçın ve şekeri kahveye karıştır.', 'Sütü ekle, köpüğü üzerine kaşıkla ve azıcık tarçın serp.']
    }
  },
  24: { // Special Christmas message
    emoji: '', image: 'images/elf.png', link: '',
    en: { heading: 'A Special Christmas Message', title: 'Happy New Year!', sub: '', text: 'Write your special Christmas message for your friends here.\nYou can use line breaks.', linkLabel: '' },
    tr: { heading: 'Selammmm', title: 'Mutlu Yıllar!', sub: '', text: 'Bu yılbaşı cücesi sana şans getirsin.\n Umarım içinden geçirdiğin tüm dileklerin gerçek olur', linkLabel: '' }
  }
};

/* =====================================================================
   3) ENGINE
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl2br = s => esc(s).replace(/\n/g, '<br>');
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function bag(arr) { let q = []; return () => { if (!q.length) q = shuffle(arr); return q.pop(); }; }
const norm = s => String(s).toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

/* ---------- Storage (localStorage) ---------- */
const store = {
  load() { try { return JSON.parse(localStorage.getItem(CONFIG.storageKey)) || {}; } catch (e) { return {}; } },
  save(s) { try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(s)); } catch (e) { /* private mode etc. */ } }
};
const state = Object.assign({ opened: {}, settings: {}, data: {} }, store.load());
state.opened = state.opened || {}; state.settings = state.settings || {}; state.data = state.data || {};
const persist = () => store.save(state);
const getData = (k, d) => (k in state.data ? state.data[k] : d);
const setData = (k, v) => { state.data[k] = v; persist(); };

/* ---------- Settings: CONFIG < saved setting < URL parameter ---------- */
const params = new URLSearchParams(location.search);
if (params.has('test')) params.set('testMode', params.get('test'));
if (params.has('today')) params.set('fakeToday', params.get('today'));
if (params.has('start')) params.set('startDate', params.get('start'));
function setting(name) {
  if (params.has(name)) { const v = params.get(name); return name === 'testMode' ? v === '1' || v === 'true' : v; }
  if (name in state.settings) return state.settings[name];
  return CONFIG[name];
}

/* ---------- Language ---------- */
let LANG = 'tr';   // Turkish only
const T = o => (o && typeof o === 'object' && !Array.isArray(o) ? (o[LANG] ?? o.en) : o);   // pick the current language from {en, tr}
const L = (en, tr) => (LANG === 'tr' ? tr : en);

function parseDate(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
}
const today = () => { const f = parseDate(setting('fakeToday')); const d = f || new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
function unlockDate(day) { const s = parseDate(setting('startDate')) || parseDate(CONFIG.startDate); return new Date(s.getFullYear(), s.getMonth(), s.getDate() + day - 1); }
const isTest = () => !!setting('testMode');
const isUnlocked = day => isTest() || today() >= unlockDate(day);
const fmt = d => d.toLocaleDateString(LANG === 'tr' ? 'tr-TR' : 'en-US', { day: 'numeric', month: 'long' });

/* ---------- Decorations ---------- */
const BOW_SVG = `<svg viewBox="0 0 80 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M40 27 L25 49 L36 43 L40 49Z" fill="var(--bow)"/><path d="M40 27 L55 49 L44 43 L40 49Z" fill="var(--bow)"/>
  <path d="M40 27 C30 3 3 1 5 20 C7 35 29 35 40 27Z" fill="var(--bow)"/>
  <path d="M40 27 C50 3 77 1 75 20 C73 35 51 35 40 27Z" fill="var(--bow)"/>
  <path d="M38 26 C30 13 17 9 11 17 M42 26 C50 13 63 9 69 17" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="40" cy="26" rx="7" ry="6.5" fill="var(--bow2)"/><ellipse cx="38" cy="24" rx="2.5" ry="2" fill="rgba(255,255,255,.55)"/>
</svg>`;
$$('[data-bow]').forEach(e => e.innerHTML = BOW_SVG);

(function snow() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = $('#snow'); const chars = ['❅', '❆', '❅', '♥', '♥', '✦'];
  const n = innerWidth < 600 ? 30 : 46;
  for (let i = 0; i < n; i++) {
    const f = document.createElement('span'); f.className = 'flake'; f.textContent = pick(chars);
    f.style.left = rand(0, 100) + '%'; f.style.fontSize = (f.textContent === '♥' ? rand(9, 16) : rand(12, 26)) + 'px';
    f.style.animationDuration = rand(12, 26) + 's'; f.style.animationDelay = -rand(0, 26) + 's';
    f.style.setProperty('--sway', rand(-40, 40) + 'px');
    f.style.color = pick(['#e2b580', '#f5c9c0', '#f5c9c0', '#f5c9c0', '#aa748b', '#f5c9c0']);
    box.appendChild(f);
  }
})();

function confetti(n = 46) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = $('#fx'); const colors = ['#f5c9c0', '#f5c9c0', '#e2b580', '#d2b6c5', '#fcf5ee', '#f5c9c0'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i'); c.className = 'confetti ' + pick(['', '', 'round', 'star']);
    if (c.classList.contains('star')) { c.textContent = pick(['✦', '♥', '❅', '♥']); c.style.color = pick(colors); }
    c.style.background = pick(colors);
    c.style.left = rand(0, 100) + '%';
    c.style.setProperty('--dx', rand(-90, 90) + 'px'); c.style.setProperty('--rot', rand(-720, 720) + 'deg');
    c.style.animationDelay = rand(0, .5) + 's'; c.style.animationDuration = rand(2.2, 3.4) + 's';
    layer.appendChild(c); setTimeout(() => c.remove(), 4200);
  }
}

let toastTimer;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }

/* ---------- Shared content helpers ---------- */
let cleanups = [];
const onClose = fn => cleanups.push(fn);

function renderQuiz(root, cfg) {
  const total = cfg.questions.length; let i = 0, score = 0;
  function show() {
    const q = cfg.questions[i];
    root.innerHTML = `<div class="progress-dots">${cfg.questions.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
      <p class="eyebrow">${L('Question', 'Soru')} ${i + 1} / ${total}</p><h3 class="q">${esc(q.q)}</h3>
      <div class="opts">${q.o.map((t, k) => `<button class="opt" data-k="${k}">${esc(t)}</button>`).join('')}</div>
      <div class="feedback" aria-live="polite"></div><div class="actions" hidden><button class="btn next"></button></div>`;
    $$('.opt', root).forEach(b => b.onclick = () => {
      const k = +b.dataset.k; const ok = k === q.a;
      $$('.opt', root).forEach((o, idx) => { o.disabled = true; if (idx === q.a) o.classList.add('correct'); });
      if (ok) score++; else b.classList.add('wrong');
      $('.feedback', root).innerHTML = (ok ? ' <b>' + L('Correct!', 'Doğru!') + '</b> ' : ' <b>' + L('Never mind!', 'Olsun!') + '</b> ') + esc(q.note || '');
      $('.actions', root).hidden = false;
      const nb = $('.next', root); nb.textContent = i + 1 < total ? L('Next →', 'Sonraki →') : L('See result', 'Sonucu gör');
      nb.onclick = () => { i++; i < total ? show() : end(); };
    });
  }
  function end() {
    const r = cfg.results.find(r => score >= r.min);
    root.innerHTML = `<div class="center"><div class="emoji-xl">✦</div><div class="bigscore">${score} / ${total}</div>
      <h3 class="result-title">${esc(r.title)}</h3><p>${esc(r.text)}</p>
      <div class="actions"><button class="btn ghost again">${L('Play again', 'Tekrar oyna')}</button></div></div>`;
    if (score >= Math.ceil(total * .6)) confetti(40);
    $('.again', root).onclick = () => { i = 0; score = 0; show(); };
  }
  show();
}

function renderCustom(root, cfg) {
  const c = Object.assign({}, cfg, cfg[LANG] || cfg.en);
  const img = c.image ? `<img class="media-img" src="${esc(c.image)}" alt="${esc(c.title)}">` : `<div class="media-ph">✦</div>`;
  root.innerHTML = `<div class="media-card">${img}
    <p class="eyebrow">${esc(c.heading)}</p><h3 class="media-title">${esc(c.title)}</h3>
    ${c.sub ? `<p class="media-sub">${esc(c.sub)}</p>` : ''}
    ${c.text ? `<p class="media-text">${nl2br(c.text)}</p>` : ''}
    ${c.list && c.list.length ? `<h4>${L('Ingredients', 'Malzemeler')}</h4><ul>${c.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${c.steps && c.steps.length ? `<h4>${L('Method', 'Yapılışı')}</h4><ol>${c.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
    ${c.embed ? `<iframe class="media-embed" src="${esc(c.embed)}" height="152" allow="autoplay; encrypted-media; fullscreen" loading="lazy"></iframe>` : ''}
    ${c.link ? `<div class="actions"><a class="btn" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.linkLabel || L('Open', 'Aç'))}</a></div>` : ''}</div>`;
  const im = $('.media-img', root);
  if (im) im.onerror = () => { im.outerHTML = `<div class="media-ph">✦</div>`; };
}

/* =====================================================================
   THE 24 EXPERIENCES
   ===================================================================== */
const DAYS = {};

/* 1 · Welcome letter */
DAYS[1] = { title: { en: 'A Welcome Letter', tr: 'Hoş Geldin Mektubu' }, render(root) {
  const text = L(
    `Dear friend,\n\nThis year, instead of a wrapped present, I made you 24 little digital surprises. You'll open one box every day; some days there will be a game, some days a song, and some days just a small smile.\n\nI hope this December feels a little sweeter and a little sparklier.\n\nIf you're ready, the first box is open`,
    `Merhaba canım arkadaşım,\n\nBu yıl sana paketlenmiş bir hediye yerine 24 küçük dijital sürpriz hazırladım. Her gün bir kutu açacaksın; kimi gün bir oyun, kimi gün bir şarkı, kimi gün sadece küçük bir gülümseme çıkacak.\n\nUmarım bu aralık biraz daha tatlı, biraz daha ışıltılı geçer.\n\nHazırsan, ilk kutu açıldı`);
  root.innerHTML = `<div class="letter"><span class="seal">♥</span><p class="typed"></p><p class="sign">${esc(T(CONFIG.sender))}</p></div><p class="hint">${L('Tap the letter to read it faster', 'Mektuba dokun: hızlıca oku')}</p>`;
  const p = $('.typed', root); let i = 0;
  const draw = () => { p.innerHTML = esc(text.slice(0, i)) + '<span style="opacity:0">' + esc(text.slice(i)) + '</span>'; };
  draw();
  const t = setInterval(() => { i += 1; draw(); if (i >= text.length) clearInterval(t); }, 28);
  onClose(() => clearInterval(t));
  $('.letter', root).onclick = () => { clearInterval(t); i = text.length; draw(); };
} };

/* 2 · Mini personality test */
DAYS[2] = { title: { en: 'Which Christmas Character Are You?', tr: 'Hangi Yılbaşı Karakterisin?' }, render(root) {
  const QS = {
    en: [
      { q: 'What does a perfect winter evening look like?', o: [['Blanket, movie and lots of snacks', 'A'], ['A noisy table full of laughter', 'B'], ['A walk in the snow and a snowball fight', 'C'], ['Candlelight, a book and nice music', 'D']] },
      { q: 'When choosing a gift…', o: [['I remember a little thing they love and get it', 'A'], ['I pick something fun and surprising', 'B'], ['I plan an experience we can share', 'C'], ['I write a thoughtful note and choose something meaningful', 'D']] },
      { q: 'Where would you most like to be on New Year\'s Eve?', o: [['At home, cozy with my loved ones', 'A'], ['Right in the middle of the dance floor', 'B'], ['Outside, watching the fireworks', 'C'], ['By the window with my wish list', 'D']] },
      { q: 'Your favorite winter drink?', o: [['Hot chocolate', 'A'], ['Something sparkling', 'B'], ['Hot apple cider', 'C'], ['Cinnamon coffee', 'D']] },
      { q: 'How would your friends describe you?', o: [['Caring and dependable', 'A'], ['A source of joy', 'B'], ['Brave and energetic', 'C'], ['Thoughtful and dreamy', 'D']] }
    ],
    tr: [
      { q: 'Mükemmel bir kış akşamı nasıl geçer?', o: [['Battaniye, film ve bol atıştırmalık', 'A'], ['Kahkaha dolu kalabalık bir sofra', 'B'], ['Karda yürüyüş, kartopu savaşı', 'C'], ['Mum ışığı, kitap ve güzel müzik', 'D']] },
      { q: 'Hediye alırken…', o: [['Kişinin sevdiği küçük şeyi hatırlayıp alırım', 'A'], ['Eğlenceli ve şaşırtıcı bir şey seçerim', 'B'], ['Birlikte yapacağımız bir deneyim ayarlarım', 'C'], ['Anlamlı bir not yazar, düşünceli bir şey seçerim', 'D']] },
      { q: 'Yılbaşı gecesi en çok nerede olmak istersin?', o: [['Evde, sevdiklerimle sıcacık', 'A'], ['Dans pistinin tam ortasında', 'B'], ['Dışarıda, havai fişekleri izlerken', 'C'], ['Pencere kenarında, dilek listemle', 'D']] },
      { q: 'Favori kış içeceğin?', o: [['Sıcak çikolata', 'A'], ['Köpüklü bir içecek', 'B'], ['Sıcak elma çayı', 'C'], ['Tarçınlı kahve', 'D']] },
      { q: 'Arkadaşların seni nasıl anlatır?', o: [['Şefkatli ve güvenilir', 'A'], ['Neşe kaynağı', 'B'], ['Cesur ve enerjik', 'C'], ['Düşünceli ve hayalperest', 'D']] }
    ]
  };
  const RES = {
    en: {
      A: { e: '', t: 'Gingerbread Cookie', d: 'Warm, sweet and a heart-warmer for everyone. Being near you feels like sitting by the fireplace on a winter day.' },
      B: { e: '', t: 'Champagne Bubble', d: 'Your joy is contagious! You bring sparkle and laughter to every room. You are the heart of the party.' },
      C: { e: '', t: 'Snowman', d: 'Adventurous, energetic and playful. Winter is your playground; life with you is never boring.' },
      D: { e: '', t: 'North Star', d: 'A dreamer, deep and guiding. You shine even in the dark and inspire everyone around you.' }
    },
    tr: {
      A: { e: '', t: 'Zencefilli Kurabiye', d: 'Sıcak, tatlı ve herkesin kalbini ısıtan birisin. Yanında olmak, kış günü şömine başında oturmak gibi.' },
      B: { e: '', t: 'Şampanya Baloncuğu', d: 'Neşen bulaşıcı! Girdiğin her ortama ışıltı ve kahkaha getiriyorsun. Partinin kalbi sensin.' },
      C: { e: '', t: 'Kardan Adam', d: 'Maceracı, enerjik ve oyuncusun. Kış senin için bir oyun alanı; yanında asla sıkılmak yok.' },
      D: { e: '', t: 'Kutup Yıldızı', d: 'Hayalperest, derin ve yol gösterici. Karanlıkta bile parlıyor, çevrene ilham veriyorsun.' }
    }
  };
  const Q = QS[LANG], R = RES[LANG];
  let i = 0, tally = { A: 0, B: 0, C: 0, D: 0 };
  function show() {
    const q = Q[i];
    root.innerHTML = `<div class="progress-dots">${Q.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
      <p class="eyebrow">${L('Question', 'Soru')} ${i + 1} / ${Q.length}</p><h3 class="q">${esc(q.q)}</h3>
      <div class="opts">${q.o.map(([t, k]) => `<button class="opt" data-k="${k}">${esc(t)}</button>`).join('')}</div>`;
    $$('.opt', root).forEach(b => b.onclick = () => { tally[b.dataset.k]++; i++; i < Q.length ? show() : end(); });
  }
  function end() {
    const best = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0]; const r = R[best];
    root.innerHTML = `<div class="center"><p class="eyebrow">${L('You are a…', 'Sen bir…')}</p><div class="emoji-xl">✦</div><h3 class="result-title">${r.t}</h3><p>${r.d}</p>
      <div class="actions"><button class="btn ghost again">${L('Take the test again', 'Testi tekrar çöz')}</button></div></div>`;
    confetti(30); $('.again', root).onclick = () => { i = 0; tally = { A: 0, B: 0, C: 0, D: 0 }; show(); };
  }
  show();
} };

/* 3 · Song (yours) */
DAYS[3] = { title: { en: 'Song of the Day', tr: 'Günün Şarkısı' }, render: r => renderCustom(r, CUSTOM[3]) };

/* 4 · Christmas dinner recipe */
DAYS[4] = { title: { en: 'Christmas Dinner Recipe', tr: 'Yılbaşı Sofrası Tarifi' }, render: r => renderCustom(r, CUSTOM[4]) };

/* 5 · Movie (yours) */
DAYS[5] = { title: { en: 'Movie of the Day', tr: 'Günün Film Önerisi' }, render: r => renderCustom(r, CUSTOM[5]) };

/* 6 · Fortune cookie */
DAYS[6] = { title: { en: 'Fortune Cookie', tr: 'Fal Kurabiyesi' }, render(root) {
  const FS = {
    en: ['Small steps will take you to big places.', 'Good news you never expected is coming soon.', 'The person you smile at today will smile back at you tomorrow.', 'The road ahead is glowing; you only need to take the step.', 'A friend is thinking of you right now', 'A new year, a new page… and the pen is in your hand.', 'Luck is at the door; don\'t forget to open it.', 'A moment with the people you love will be the best of this month.', 'The light inside you is stronger than the darkness outside.', 'The answer you are waiting for will come from somewhere unexpected.', 'Be gentle with yourself; you need it this week.', 'A sweet surprise is waiting for you', 'Your courage is the key to your dreams.', 'A small kindness you do today will come back to you.', 'Make a wish: this winter it is very close to coming true.', 'The best stories begin at unexpected moments.'],
    tr: ['Küçük adımlar seni büyük yerlere götürecek.', 'Yakında beklemediğin güzel bir haber alacaksın.', 'Bugün gülümsediğin kişi yarın sana gülümseyecek.', 'Önündeki yol parlıyor; sadece adım atman yeterli.', 'İçindeki ışık, dışarıdaki karanlıktan daha güçlü.', 'Beklediğin cevap, hiç ummadığın bir yerden gelecek.', 'Kendine nazik ol; bu hafta buna ihtiyacın var.', 'Bugün yaptığın küçük bir iyilik geri dönecek.']
  };
  const next = bag(FS[LANG]);
  root.innerHTML = `<p class="center muted">${L('Tap the cookie and watch it crack!', 'Kurabiyeye dokun ve kırılmasını izle!')}</p>
    <div class="cookie-stage"><button class="cookie" aria-label="${L('Crack the fortune cookie', 'Fal kurabiyesini kır')}"><svg viewBox="0 0 120 90" width="150" aria-hidden="true"><path d="M8 52C8 22 38 8 62 12c22 4 46 18 50 40 3 18-18 28-50 26C30 76 8 72 8 52Z" fill="#E8C98E" stroke="#e2b580" stroke-width="3"/><path d="M62 12c-14 14-14 46 0 66" fill="none" stroke="#e2b580" stroke-width="3"/><path d="M30 30c8-5 18-7 28-6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/></svg></button><div class="slip" aria-live="polite"><span class="m"></span><small>${L('Your fortune', 'Senin falın')}</small></div></div>
    <div class="actions"><button class="btn ghost" id="again" hidden>${L('Another cookie', 'Bir kurabiye daha')}</button></div>`;
  const ck = $('.cookie', root), sl = $('.slip', root), again = $('#again', root);
  ck.onclick = () => { if (ck.classList.contains('cracked')) return; $('.m', sl).textContent = next(); ck.classList.add('cracked'); sl.classList.add('show'); again.hidden = false; confetti(14); };
  again.onclick = () => { sl.classList.remove('show'); ck.classList.remove('cracked'); again.hidden = true; };
} };

/* 7 · Santa's Nice List */
DAYS[7] = { title: { en: 'Santa\'s Nice List', tr: 'Noel Baba\'nın Uslular Listesi' }, render(root) {
  const RS = {
    en: ['Officially on the Nice List for spreading good vibes all year long.', 'Officially on the Nice List for being the kind of friend everyone wishes they had.', 'Officially on the Nice List for laughing at the right moments, and the wrong ones too.', 'Officially on the Nice List for always bringing the sparkle.', 'Officially on the Nice List for secretly sharing the last cookie.', 'Officially on the Nice List for being exactly as wonderful as expected.'],
    tr: ['Bütün yıl boyunca iyi enerji yaydığı için resmen Uslular Listesi\'nde.', 'Herkesin sahip olmak isteyeceği türden bir arkadaş olduğu için  Uslular Listesi\'nde.', 'Doğru anlarda (ve yanlış anlarda da) güldüğü için  Uslular Listesi\'nde.', 'Her yere ışıltı getirdiği için resmen Uslular Listesi\'nde.']
  };
  root.innerHTML = `<p class="center muted">${L('Type your name and let\'s see whether Santa has you on the Nice List.', 'Adını yaz, Noel Baba seni Uslular Listesi\'ne yazmış mı bakalım.')}</p>
    <div class="answer-row"><input type="text" id="nm" maxlength="24" placeholder="${L('Your name', 'Adın')}" autocomplete="off" enterkeyhint="go"><button class="btn" id="go">${L('Check', 'Kontrol et')}</button></div>
    <div id="out"></div>`;
  const out = $('#out', root), inp = $('#nm', root); const next = bag(RS[LANG]);
  const go = () => {
    const name = inp.value.trim() || L('Dear Friend', 'Canım Arkadaşım');
    out.innerHTML = `<div class="cert"><div class="cert-in">
      <p class="eyebrow">${L('Santa\'s Official Nice List', 'Noel Baba Resmi Uslular Listesi')} · ${today().getFullYear()}</p>
      <p class="cert-small">${L('This certifies that', 'Bu belge şunu onaylar')}</p>
      <h3 class="cert-name">${esc(name)}</h3>
      <p class="cert-reason">${esc(next())}</p>
      <div class="cert-foot"><span>${L('Signed', 'İmza')}: <i>Santa Claus</i></span><span class="stamp-nice">${L('NICE', 'USLU')}</span></div>
    </div></div>`;
    confetti(40);
  };
  $('#go', root).onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
} };

/* 8 · Hug */
DAYS[8] = { title: { en: 'A Big Hug', tr: 'Kocaman Bir Sarılma' }, render(root) {
  const HUG = `<svg viewBox="0 0 240 190" aria-hidden="true">
    <ellipse cx="120" cy="178" rx="85" ry="7" fill="rgba(120,40,50,.18)"/>
    <g class="pair">
      <g class="fa">
        <ellipse cx="100" cy="128" rx="27" ry="44" fill="#d2b6c5" stroke="#7d4f65" stroke-width="2"/>
        <circle cx="100" cy="62" r="23" fill="#F8E3DC" stroke="#f5c9c0" stroke-width="2"/>
        <path d="M78 58c2-18 40-22 44 0-10-8-30-10-44 0Z" fill="#7A3A2E"/>
        <path d="M91 63q3.5 3.5 7 0M102 63q3.5 3.5 7 0M96 71q4 4 8 0" fill="none" stroke="#4f3441" stroke-width="2" stroke-linecap="round"/>
        <circle cx="88" cy="70" r="4" fill="#f5c9c0" opacity=".7"/><circle cx="112" cy="70" r="4" fill="#f5c9c0" opacity=".7"/>
        <path d="M80 50c6-14 34-14 40 0Z" fill="#aa748b"/><circle cx="100" cy="30" r="5" fill="#fff"/>
      </g>
      <g class="fb">
        <ellipse cx="140" cy="128" rx="27" ry="44" fill="#d2b6c5" stroke="#214D3A" stroke-width="2"/>
        <circle cx="140" cy="62" r="23" fill="#FFF3DF" stroke="#e2b580" stroke-width="2"/>
        <path d="M118 58c2-18 40-22 44 0-10-8-30-10-44 0Z" fill="#b88a55"/>
        <path d="M131 63q3.5 3.5 7 0M142 63q3.5 3.5 7 0M136 71q4 4 8 0" fill="none" stroke="#4f3441" stroke-width="2" stroke-linecap="round"/>
        <circle cx="128" cy="70" r="4" fill="#f5c9c0" opacity=".7"/><circle cx="152" cy="70" r="4" fill="#f5c9c0" opacity=".7"/>
        <path d="M120 50c6-14 34-14 40 0Z" fill="#aa748b"/><circle cx="140" cy="30" r="5" fill="#fff"/>
      </g>
      <g transform="translate(100 100)"><path class="arm arm-a" d="M0 0Q30 18 62 8" fill="none" stroke="#d2b6c5" stroke-width="14" stroke-linecap="round"/></g>
      <g transform="translate(140 106)"><path class="arm arm-b" d="M0 0Q-30 18 -62 8" fill="none" stroke="#d2b6c5" stroke-width="14" stroke-linecap="round"/></g>
    </g>
  </svg>`;
  const hearts = [[34, 22, 1.9], [46, 30, 2.3], [56, 18, 2.7], [66, 28, 2.1], [76, 20, 2.5], [26, 18, 3.0], [84, 26, 2.9]]
    .map(([x, sz, d]) => `<span style="--x:${x}%;--s:${sz}px;--d:${d}s">♥</span>`).join('');
  root.innerHTML = `<div class="hug" id="hug" role="img" aria-label="${L('Two friends hugging', 'Sarılan iki arkadaş')}">${HUG}<div class="hearts" aria-hidden="true">${hearts}</div></div>
    <p class="hug-text">${L('I\'m sending you so many hugs.', 'Sana kocaaamaannnn sarılıyorum.')}</p>
    <p class="hint">${L('Tap the hug to see it again', 'Tekrar görmek için sarılmaya dokun')}</p>`;
  const hug = $('#hug', root);
  const play = () => { hug.classList.remove('go'); void hug.offsetWidth; hug.classList.add('go'); };
  const t0 = setTimeout(play, 250), t1 = setTimeout(() => confetti(14), 1900); onClose(() => { clearTimeout(t0); clearTimeout(t1); });
  hug.onclick = () => { play(); setTimeout(() => confetti(10), 1700); };
} };

/* 9 · Letter to Santa */
DAYS[9] = { title: { en: 'A Letter to Santa', tr: 'Noel Baba\'ya Mektup' }, render(root) {
  const RP = {
    en: ['Ho ho ho! Your letter has reached the North Pole safely. The elves are already making a list and checking it twice.', 'Dear friend, thank you for your lovely letter. Santa read it with a warm cup of cocoa and a very big smile.', 'Your wishes are in the sleigh. Remember: the best gifts are the people around you!'],
    tr: ['Ho ho ho! Mektubun Kuzey Kutbu\'na sağ salim ulaştı. Cüceler şimdiden listeyi yapıp iki kez kontrol ediyor.', 'Sevgili dostum, güzel mektubun için teşekkürler. Noel Baba onu sıcak bir kakao ve kocaman bir gülümsemeyle okudu.', 'Dileklerin kızağa yüklendi. Unutma: en güzel hediyeler etrafındaki insanlar!']
  };
  const timers = []; onClose(() => timers.forEach(clearTimeout));
  const form = () => {
    root.innerHTML = `<p class="center muted">${L('Write a little letter to Santa: wishes, thank-yous, anything you like. It stays on your device only.', 'Noel Baba\'ya küçük bir mektup yaz: dilekler, teşekkürler, ne istersen. Sadece bu cihazda kalır.')}</p>
      <textarea id="lt" maxlength="400" placeholder="${L('Dear Santa,', 'Sevgili Noel Baba,')}"></textarea>
      <div class="actions"><button class="btn" id="send">${L('Seal & send', 'Mühürle ve gönder')}</button></div><div id="stage"></div>`;
    $('#send', root).onclick = send;
  };
  function send() {
    $('#lt', root).disabled = true; $('#send', root).disabled = true;
    const st = $('#stage', root);
    st.innerHTML = `<div class="env" id="env"><div class="env-back"></div><div class="env-letter"></div><div class="env-front"></div><div class="env-flap"></div><div class="env-seal">♥</div></div>`;
    const env = $('#env', st); st.scrollIntoView({ block: 'center', behavior: 'smooth' });
    timers.push(setTimeout(() => env.classList.add('go1'), 100));
    timers.push(setTimeout(() => env.classList.add('go2'), 1100));
    timers.push(setTimeout(() => { env.classList.add('go3'); confetti(16); }, 1900));
    timers.push(setTimeout(() => env.classList.add('fly'), 2600));
    timers.push(setTimeout(() => {
      st.innerHTML = `<div class="reply"><p class="eyebrow">${L('A reply from the North Pole', 'Kuzey Kutbu\'ndan cevap')}</p><p class="reply-text">${esc(pick(RP[LANG]))}</p><p class="sign">Santa</p></div>
        <div class="actions"><button class="btn ghost" id="again">${L('Write another letter', 'Bir mektup daha yaz')}</button></div>`;
      confetti(40); $('#again', st).onclick = form;
    }, 4000));
  }
  form();
} };

/* 10 · This or That */
DAYS[10] = { title: { en: 'This or That', tr: 'This or That' }, render(root) {
  const PS = {
    en: [
      [['', 'Movie night at home'], ['', 'Party out and about']],
      [['', 'Hot chocolate'], ['', 'Something sparkling']],
      [['', 'Snowfall'], ['', 'Tropical holiday']],
      [['', 'Classic ornaments'], ['', 'Fairy lights everywhere']],
      [['', 'Curling up with a book'], ['', 'Game night']],
      [['', 'Baking cookies'], ['', 'Gift shopping']],
      [['', 'Chunky scarf'], ['', 'Chunky socks']]
    ],
    tr: [
      [['', 'Evde film gecesi'], ['', 'Dışarıda kutlama']],
      [['', 'Sıcak çikolata'], ['', 'Kahve']],
      [['', 'Kar yağışı'], ['', 'Deniz, kum, güneş']],
      [['', 'Klasik süsler'], ['', 'Işıklar ve peri lambaları']],
      [['', 'Kitapla kıvrılmak'], ['', 'Oyun gecesi']],
      [['', 'Kurabiyeee pişirmek'], ['', 'Hediye alışverişiii']],
      [['', 'Kalın atkı'], ['', 'Kalın çorap']]
    ]
  };
  const P = PS[LANG]; let i = 0; const picks = []; let left = 0;
  function show() {
    const [a, b] = P[i];
    root.innerHTML = `<p class="eyebrow center">${i + 1} / ${P.length}</p><h3 class="center" style="font-size:1.6rem">${L('Which one?', 'Hangisi?')}</h3>
      <div class="tot"><button class="tot-card" data-s="0">${esc(a[1])}</button><button class="tot-card" data-s="1">${esc(b[1])}</button><span class="tot-or">or</span></div>`;
    $$('.tot-card', root).forEach(c => c.onclick = () => {
      const s = +c.dataset.s; c.classList.add('picked'); picks.push(P[i][s]); if (s === 0) left++;
      $$('.tot-card', root).forEach(x => x.style.pointerEvents = 'none');
      setTimeout(() => { i++; i < P.length ? show() : end(); }, 450);
    });
  }
  function end() {
    const cozy = left > P.length / 2;
    root.innerHTML = `<div class="center"><div class="emoji-xl">✦</div><h3 class="result-title">${cozy ? L('You have a "Cozy" soul', 'Sen bir "Cozy" ruhsun') : L('You have a "Sparkle" soul', 'Sen bir "Sparkle" ruhsun')}</h3>
      <p>${cozy ? L('A warm blanket, good music and your people; happiness is hiding right there for you.', 'Sıcak battaniye, güzel müzik ve sevdiklerin; senin için mutluluk burada saklı.') : L('With your energy and sparkle you light up every room!', 'Enerjin, ışıltın ve neşenle her ortamı canlandırıyorsun!')}</p></div>
      <ul class="picks">${picks.map(p => `<li>${esc(p[1])}</li>`).join('')}</ul>
      <div class="actions"><button class="btn ghost again">${L('Start over', 'Baştan başla')}</button></div>`;
    confetti(24); $('.again', root).onclick = () => { i = 0; left = 0; picks.length = 0; show(); };
  }
  show();
} };

/* 11 · Recipe (yours) */
DAYS[11] = { title: { en: 'Christmas Recipe', tr: 'Yılbaşı Tarifi' }, render: r => renderCustom(r, CUSTOM[11]) };

/* 12 · Snow globe */
DAYS[12] = { title: { en: 'Snow Globe', tr: 'Kar Küresi' }, render(root) {
  root.innerHTML = `<p class="center muted">${L('Tap the globe and let it snow.', 'Küreye dokun ve kar yağsın.')}</p>
    <div class="globe-wrap">
      <div class="globe" id="globe" role="button" tabindex="0" aria-label="${L('Snow globe: tap to make it snow', 'Kar küresi: kar yağdırmak için dokun')}">
        <svg class="globe-scene" viewBox="0 0 200 200" aria-hidden="true">
          <defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2F4F"/><stop offset=".6" stop-color="#8E4F67"/><stop offset="1" stop-color="#D79AA6"/></linearGradient></defs>
          <rect width="200" height="200" fill="url(#gsky)"/>
          <g fill="#fff" opacity=".85"><circle cx="30" cy="30" r="1.4"/><circle cx="70" cy="18" r="1.1"/><circle cx="120" cy="34" r="1.3"/><circle cx="170" cy="22" r="1.2"/><circle cx="50" cy="58" r="1"/></g>
          <circle cx="150" cy="48" r="14" fill="#F3E7CF"/><circle cx="156" cy="44" r="12" fill="#6F4A62" opacity=".35"/>
          <path d="M0 160Q50 140 100 156T200 150V200H0Z" fill="#F4EEF0"/>
          <g><polygon points="36,150 52,150 44,118" fill="#9a6279"/><polygon points="32,140 56,140 44,110" fill="#d2b6c5"/><polygon points="38,128 50,128 44,102" fill="#9a6279"/></g>
          <g><polygon points="150,156 170,156 160,118" fill="#9a6279"/><polygon points="146,144 174,144 160,108" fill="#d2b6c5"/></g>
          <rect x="72" y="126" width="56" height="36" fill="#f5c9c0" stroke="#b88a55" stroke-width="1.5"/>
          <polygon points="66,128 100,100 134,128" fill="#aa748b"/><polygon points="66,128 100,100 134,128" fill="none" stroke="#7d4f65" stroke-width="1.5"/>
          <rect x="92" y="142" width="14" height="20" fill="#7A3A2E"/><rect x="108" y="136" width="14" height="12" fill="#FFD98A"/><rect x="78" y="136" width="10" height="12" fill="#FFD98A"/>
          <path d="M72 126h56v-4H72z" fill="#fff"/>
        </svg>
        <canvas id="gc"></canvas><span class="glare"></span>
      </div>
      <div class="globe-base"><span></span></div>
    </div>
    <p class="hug-text" id="gm" aria-live="polite">&nbsp;</p>`;
  const globe = $('#globe', root), cv = $('#gc', root), ctx = cv.getContext('2d'), gm = $('#gm', root);
  let W = 0, H = 0, flakes = [], until = 0, energy = 0, raf = 0, running = false;
  function size() { W = globe.offsetWidth; H = globe.offsetHeight; const d = window.devicePixelRatio || 1; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
  function loop() {
    ctx.clearRect(0, 0, W, H); const now = performance.now(); energy = Math.max(0, energy - .01);
    flakes.forEach(f => {
      f.ph += .03 * f.sw; f.x += f.vx * energy * 3 + Math.sin(f.ph) * .45; f.y += f.vy * (.7 + energy * 2.2);
      if (f.x < 0) f.x = W; if (f.x > W) f.x = 0;
      if (f.y > H * .9) { if (now < until) { f.y = -4; f.x = rand(0, W); f.vx = rand(-.5, .5); } else f.a -= .04; }
      if (f.a > 0) { ctx.globalAlpha = Math.min(1, f.a); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); }
    });
    ctx.globalAlpha = 1; flakes = flakes.filter(f => f.a > 0);
    if (flakes.length || now < until) raf = requestAnimationFrame(loop); else { running = false; ctx.clearRect(0, 0, W, H); }
  }
  function shake() {
    size(); until = performance.now() + 9000; energy = 1;
    flakes = Array.from({ length: 140 }, () => ({ x: rand(0, W), y: rand(0, H * .75), r: rand(1.2, 3.4), vx: rand(-1.2, 1.2), vy: rand(.25, 1), ph: rand(0, 6.28), sw: rand(.5, 1.5), a: 1 }));
    globe.classList.remove('shake'); void globe.offsetWidth; globe.classList.add('shake');
    gm.textContent = pick([L('Let it snow…', 'Kar yağsın…'), L('Look, it\'s snowing!', 'Bak, kar yağıyor!'), L('So peaceful.', 'Ne huzurlu.')]);
    if (!running) { running = true; raf = requestAnimationFrame(loop); }
  }
  globe.onclick = shake; globe.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); shake(); } };
  onClose(() => { cancelAnimationFrame(raf); running = false; });
  setTimeout(size, 50);
} };

/* 13 · Compliments (your list) */
DAYS[13] = { title: { en: 'A Compliment for You', tr: 'Sana Bir İltifat' }, render(root) {
  const c = CUSTOM[13]; const list = (c[LANG] && c[LANG].compliments && c[LANG].compliments.length) ? c[LANG].compliments : (c.en.compliments || ['You are wonderful!']);
  const next = bag(list);
  root.innerHTML = `<p class="eyebrow center">${L('Today, for you…', 'Bugün sana…')}</p><div class="compliment pop" aria-live="polite"></div>
    <div class="actions"><button class="btn" id="more">${L('Another one', 'Bir tane daha')}</button></div>`;
  const box = $('.compliment', root);
  const show = () => { box.classList.remove('pop'); void box.offsetWidth; box.textContent = next(); box.classList.add('pop'); };
  show(); $('#more', root).onclick = () => { show(); confetti(10); };
} };

/* 14 · Decorate the tree */
DAYS[14] = { title: { en: 'Decorate the Tree', tr: 'Yılbaşı Ağacını Süsle' }, render(root) {
  const ORN = {
    pink: c => `<circle r="9" fill="#f5c9c0" stroke="#e2b580" stroke-width="1.5"/><circle cx="-3" cy="-3" r="2.6" fill="#fff" opacity=".8"/><rect x="-2.5" y="-13" width="5" height="4" fill="#e2b580"/>`,
    mauve: c => `<circle r="9" fill="#aa748b" stroke="#7d4f65" stroke-width="1.5"/><circle cx="-3" cy="-3" r="2.6" fill="#fff" opacity=".7"/><rect x="-2.5" y="-13" width="5" height="4" fill="#e2b580"/>`,
    gold: c => `<circle r="9" fill="#e2b580" stroke="#b88a55" stroke-width="1.5"/><circle cx="-3" cy="-3" r="2.6" fill="#fff" opacity=".8"/><rect x="-2.5" y="-13" width="5" height="4" fill="#fcf5ee"/>`,
    heart: c => `<path d="M0 8C-14 -2 -8 -12 0 -5C8 -12 14 -2 0 8Z" fill="#d2b6c5" stroke="#aa748b" stroke-width="1.5" stroke-linejoin="round"/>`,
    star: c => `<polygon points="0,-11 3,-3.5 11,-3.5 4.8,1.5 7,9.5 0,4.8 -7,9.5 -4.8,1.5 -11,-3.5 -3,-3.5" fill="#e2b580" stroke="#b88a55" stroke-width="1.2" stroke-linejoin="round"/>`,
    bell: c => `<path d="M-8 6Q-8 -8 0 -9Q8 -8 8 6Z" fill="#e2b580" stroke="#b88a55" stroke-width="1.4"/><circle cy="8" r="2.4" fill="#aa748b"/>`,
    bow: c => `<path d="M0 0L-12 -8L-12 8ZM0 0L12 -8L12 8Z" fill="#aa748b" stroke="#7d4f65" stroke-width="1.3" stroke-linejoin="round"/><circle r="3.3" fill="#f5c9c0" stroke="#7d4f65" stroke-width="1.2"/>`,
    cane: c => `<path d="M-4 9V-4Q-4 -10 2 -10Q8 -10 8 -4" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-4 9V-4Q-4 -10 2 -10Q8 -10 8 -4" fill="none" stroke="#aa748b" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 4"/>`
  };
  const NAMES = { pink: L('Pink ball', 'Pembe top'), mauve: L('Mauve ball', 'Mor top'), gold: L('Gold ball', 'Altın top'), heart: L('Heart', 'Kalp'), star: L('Star', 'Yıldız'), bell: L('Bell', 'Çan'), bow: L('Bow', 'Fiyonk'), cane: L('Candy cane', 'Bastonlu şeker') };
  const inTree = (x, y) => y >= 66 && y <= 258 && Math.abs(x - 130) <= (y - 44) * 0.42;
  const bulbs = [[104, 104], [130, 96], [156, 104], [88, 150], [116, 142], [144, 150], [172, 142], [70, 200], [100, 192], [130, 200], [160, 192], [190, 200], [78, 236], [110, 244], [150, 244], [182, 236]];
  root.innerHTML = `<p class="center muted" id="tm">${L('Pick an ornament, then tap the tree. Tap an ornament again to remove it.', 'Bir süs seç, sonra ağaca dokun. Bir süse tekrar dokunursan kalkar.')}</p>
    <div class="tree-stage"><svg id="tsv" class="tree-svg" viewBox="0 0 260 320" role="img" aria-label="${L('Christmas tree', 'Yılbaşı ağacı')}">
      <ellipse cx="130" cy="304" rx="104" ry="10" fill="#fff" opacity=".8"/>
      <rect x="116" y="258" width="28" height="40" rx="3" fill="#9a6279"/>
      <polygon points="130,36 76,128 184,128" fill="#aa748b"/>
      <polygon points="130,76 56,196 204,196" fill="#9a6279"/>
      <polygon points="130,124 36,262 224,262" fill="#aa748b"/>
      <path d="M130 36L76 128M130 76L56 196M130 124L36 262" stroke="#f5c9c0" stroke-width="2" opacity=".55" fill="none"/>
      <g class="tree-lights">${bulbs.map((b, i) => `<circle cx="${b[0]}" cy="${b[1]}" r="3.6" fill="${['#ffe9a8', '#fff', '#f5c9c0'][i % 3]}" style="animation-delay:${(i % 5) * .3}s"/>`).join('')}</g>
      <g class="tree-star"><polygon points="130,10 135,26 152,26 138,36 143,52 130,42 117,52 122,36 108,26 125,26" fill="#e2b580" stroke="#b88a55" stroke-width="1.4" stroke-linejoin="round"/></g>
      <g id="ons"></g>
    </svg></div>
    <div class="orn-pal" id="pal">${Object.keys(ORN).map((k, i) => `<button type="button" class="orn-btn${i === 0 ? ' on' : ''}" data-k="${k}" aria-label="${NAMES[k]}" title="${NAMES[k]}"><svg viewBox="-16 -16 32 32" width="30" height="30">${ORN[k]()}</svg></button>`).join('')}</div>
    <div class="msg" id="tdone" aria-live="polite"></div>
    <div class="actions"><button class="btn" id="lt">${L('Turn on the lights', 'Işıkları yak')}</button><button class="btn ghost" id="rnd">${L('Surprise me', 'Beni şaşırt')}</button><button class="btn ghost" id="clr">${L('Clear', 'Temizle')}</button></div>`;
  const svg = $('#tsv', root), ons = $('#ons', root), msg = $('#tdone', root); let sel = 'pink', count = 0, cheered = false;
  const upd = () => { if (count >= 8 && !cheered) { cheered = true; msg.className = 'msg good'; msg.textContent = L('Your tree looks wonderful!', 'Ağacın harika görünüyor!'); confetti(46); } };
  const put = (x, y, k) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    g.innerHTML = `<g class="orn">${ORN[k]()}</g>`; g.onclick = e => { e.stopPropagation(); g.remove(); count--; };
    ons.appendChild(g); count++; upd();
  };
  svg.addEventListener('click', e => {
    const r = svg.getBoundingClientRect(); const x = (e.clientX - r.left) * 260 / r.width, y = (e.clientY - r.top) * 320 / r.height;
    if (inTree(x, y)) put(x, y, sel); else toast(L('Tap on the tree', 'Ağacın üzerine dokun'));
  });
  $$('.orn-btn', root).forEach(b => b.onclick = () => { sel = b.dataset.k; $$('.orn-btn', root).forEach(o => o.classList.toggle('on', o === b)); });
  $('#lt', root).onclick = e => { const on = svg.classList.toggle('lit'); e.target.textContent = on ? L('Turn off the lights', 'Işıkları kapat') : L('Turn on the lights', 'Işıkları yak'); };
  $('#rnd', root).onclick = () => { const ks = Object.keys(ORN); let tries = 0, added = 0; while (added < 10 && tries < 200) { tries++; const y = rand(80, 250), hw = (y - 44) * 0.38, x = 130 + rand(-hw, hw); put(x, y, pick(ks)); added++; } };
  $('#clr', root).onclick = () => { ons.innerHTML = ''; count = 0; cheered = false; msg.textContent = ''; msg.className = 'msg'; };
} };

/* 15 · Book (yours) */
DAYS[15] = { title: { en: 'Book of the Day', tr: 'Günün Kitap Önerisi' }, render: r => renderCustom(r, CUSTOM[15]) };

/* 16 · Wishing star */
DAYS[16] = { title: { en: 'Make a Wish', tr: 'Bir Dilek Tut' }, render(root) {
  root.innerHTML = `<p class="center muted" id="stp">${L('1) Close your eyes and make a wish in your heart. You can type it below if you like (it is not saved).', '1) Gözlerini kapat ve içinden bir dilek tut. İstersen aşağı da yazabilirsin (kaydedilmez).')}</p>
    <div class="wish-input"><input type="text" id="wish" placeholder="${L('My wish…', 'Dileğim…')}" autocomplete="off"></div>
    <div class="sky locked" id="sky"></div>
    <div class="msg" aria-live="polite"></div>
    <div class="actions"><button class="btn" id="held">${L('I made my wish', 'Dileğimi tuttum')}</button><button class="btn ghost" id="again" hidden>${L('Another wish', 'Bir dilek daha')}</button></div>`;
  const sky = $('#sky', root), msg = $('.msg', root);
  function stars() {
    sky.innerHTML = ''; sky.classList.add('locked');
    for (let i = 0; i < 16; i++) {
      const b = document.createElement('button'); b.className = 'star'; b.setAttribute('aria-label', L('Star', 'Yıldız')); b.textContent = pick(['✦', '✧', '★']);
      b.style.left = rand(3, 88) + '%'; b.style.top = rand(4, 82) + '%'; b.style.fontSize = rand(16, 34) + 'px'; b.style.animationDelay = -rand(0, 2.4) + 's';
      b.onclick = () => choose(b); sky.appendChild(b);
    }
  }
  function choose(b) {
    if (sky.classList.contains('locked') || sky.dataset.done) return; sky.dataset.done = '1';
    $$('.star', sky).forEach(s => { if (s !== b) s.classList.add('dim'); }); b.classList.add('go');
    setTimeout(() => { msg.className = 'msg good'; msg.textContent = L(' Your wish has reached the stars. Let\'s see what happens…', ' Dileğin yıldızlara ulaştı. Bakalım ne olacak…'); confetti(36); $('#again', root).hidden = false; }, 1500);
  }
  stars();
  $('#held', root).onclick = () => { sky.classList.remove('locked'); $('#stp', root).textContent = L('2) Now pick the brightest star in the sky and tap it.', '2) Şimdi gökyüzünden sana en çok parlayan yıldızı seç ve ona dokun.'); $('#held', root).hidden = true; $('#wish', root).blur(); };
  $('#again', root).onclick = () => { delete sky.dataset.done; msg.textContent = ''; $('#wish', root).value = ''; $('#again', root).hidden = true; $('#held', root).hidden = false; $('#stp', root).textContent = L('1) Make a new wish…', '1) Yeni bir dilek tut…'); stars(); };
} };

/* 17 · Build a snowman */
DAYS[17] = { title: { en: 'Build a Snowman', tr: 'Kardan Adam Yap' }, render(root) {
  const STEPS = [['base', L('Add the base', 'Alt topu ekle')], ['mid', L('Add the middle', 'Orta topu ekle')], ['head', L('Add the head', 'Kafayı ekle')], ['face', L('Add the face', 'Yüzü ekle')], ['buttons', L('Add buttons', 'Düğmeleri ekle')], ['arms', L('Add arms', 'Kolları ekle')], ['scarf', L('Add a scarf', 'Atkı ekle')], ['hat', L('Add a hat', 'Şapka ekle')]];
  const SC = { red: '#aa748b', green: '#9a6279', gold: '#e2b580', pink: '#f5c9c0' };
  root.innerHTML = `<p class="center muted" id="sm">${L('Tap the button to build your snowman piece by piece.', 'Düğmeye dokunarak kardan adamını parça parça yap.')}</p>
    <div class="snow-stage"><svg id="sman" class="snowman" viewBox="0 0 220 270" style="--scarf:${SC.red}" role="img" aria-label="${L('Snowman', 'Kardan adam')}">
      <ellipse cx="110" cy="256" rx="95" ry="11" fill="#fff" stroke="#f6e9d9"/>
      <g class="sp" data-p="arms"><path d="M72 135L22 104M40 114L26 94M40 114L22 120M148 135L198 104M180 114L194 94M180 114L198 120" fill="none" stroke="#7A5A3E" stroke-width="4" stroke-linecap="round"/></g>
      <g class="sp" data-p="base"><circle cx="110" cy="200" r="56" fill="#fff" stroke="#D9CFC6" stroke-width="2"/></g>
      <g class="sp" data-p="mid"><circle cx="110" cy="135" r="41" fill="#fff" stroke="#D9CFC6" stroke-width="2"/></g>
      <g class="sp" data-p="head"><circle cx="110" cy="82" r="29" fill="#fff" stroke="#D9CFC6" stroke-width="2"/></g>
      <g class="sp" data-p="face"><circle cx="101" cy="76" r="3" fill="#3A2C30"/><circle cx="119" cy="76" r="3" fill="#3A2C30"/><polygon points="110,84 136,89 110,93" fill="#E8873A"/><g fill="#3A2C30"><circle cx="97" cy="93" r="1.9"/><circle cx="102" cy="97" r="1.9"/><circle cx="110" cy="99" r="1.9"/><circle cx="118" cy="97" r="1.9"/><circle cx="123" cy="93" r="1.9"/></g><circle cx="93" cy="86" r="5" fill="#f5c9c0" opacity=".5"/><circle cx="127" cy="86" r="5" fill="#f5c9c0" opacity=".5"/></g>
      <g class="sp" data-p="buttons" fill="#3A2C30"><circle cx="110" cy="124" r="3.6"/><circle cx="110" cy="139" r="3.6"/><circle cx="110" cy="154" r="3.6"/></g>
      <g class="sp" data-p="scarf" fill="var(--scarf)"><path d="M80 104Q110 122 140 104L143 117Q110 135 77 117Z"/><path d="M126 114L141 156L123 152L116 120Z"/></g>
      <g class="sp" data-p="hat"><ellipse cx="110" cy="57" rx="35" ry="7" fill="#2D2330"/><path d="M88 56L92 24Q110 18 128 24L132 56Z" fill="#2D2330"/><rect x="89" y="44" width="42" height="8" fill="#aa748b"/></g>
    </svg></div>
    <div class="chips" id="sc" hidden>${Object.keys(SC).map(k => `<button type="button" class="chip" data-c="${k}" aria-label="${k}"><span class="dot" style="background:${SC[k]}"></span></button>`).join('')}</div>
    <div class="msg" id="sdone" aria-live="polite"></div>
    <div class="actions"><button class="btn" id="add"></button><button class="btn ghost" id="rs" hidden>${L('Start over', 'Baştan başla')}</button></div>`;
  const svg = $('#sman', root), add = $('#add', root), rs = $('#rs', root); let i = 0;
  const label = () => { if (i < STEPS.length) add.textContent = STEPS[i][1]; else { add.hidden = true; rs.hidden = false; } };
  add.onclick = () => {
    const [p] = STEPS[i]; $(`[data-p="${p}"]`, svg).classList.add('show'); i++;
    if (p === 'scarf') $('#sc', root).hidden = false;
    if (i >= STEPS.length) { $('#sdone', root).className = 'msg good'; $('#sdone', root).textContent = L('Your snowman is ready. Meet your new friend!', 'Kardan adamın hazır. Yeni arkadaşınla tanış!'); confetti(50); svg.classList.add('done'); }
    label();
  };
  $$('.chip', root).forEach(c => c.onclick = () => { svg.style.setProperty('--scarf', SC[c.dataset.c]); });
  rs.onclick = () => { $$('.sp', svg).forEach(g => g.classList.remove('show')); i = 0; svg.classList.remove('done'); $('#sc', root).hidden = true; $('#sdone', root).textContent = ''; add.hidden = false; rs.hidden = true; label(); };
  label();
} };

/* 18 · Snowflake maker */
DAYS[18] = { title: { en: 'Snowflake Maker', tr: 'Kar Tanesi Tasarla' }, render(root) {
  const COLS = { white: '#ffffff', gold: '#f3d59b', pink: '#f9d7d0' };
  root.innerHTML = `<p class="center muted">${L('Draw with your finger. Your drawing repeats six times, like a real snowflake.', 'Parmağınla çiz. Çizdiğin şey gerçek bir kar tanesi gibi altı kere tekrarlanır.')}</p>
    <div class="flake-wrap"><canvas id="fc" class="flake-canvas" width="640" height="640" aria-label="${L('Snowflake drawing area', 'Kar tanesi çizim alanı')}"></canvas></div>
    <div class="chips" id="fcol">${Object.keys(COLS).map((k, i) => `<button type="button" class="chip${i === 0 ? ' on' : ''}" data-c="${k}" aria-label="${k}"><span class="dot" style="background:${COLS[k]};border:1px solid #d2b6c5"></span></button>`).join('')}</div>
    <div class="msg" id="fmsg" aria-live="polite"></div>
    <div class="actions"><button class="btn ghost" id="fundo">${L('Undo', 'Geri al')}</button><button class="btn ghost" id="fclr">${L('Clear', 'Temizle')}</button><button class="btn" id="fsave">${L('Save as picture', 'Resim olarak kaydet')}</button></div>`;
  const cv = $('#fc', root), cx = cv.getContext('2d'), S = cv.width, C = S / 2;
  const strokes = []; let cur = null, col = 'white';
  const seg = (a, b, color) => {
    cx.strokeStyle = color; cx.lineWidth = 5; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.shadowColor = 'rgba(255,255,255,.7)'; cx.shadowBlur = 8;
    for (let k = 0; k < 6; k++) for (const m of [1, -1]) {
      cx.save(); cx.translate(C, C); cx.rotate(k * Math.PI / 3); cx.scale(m, 1);
      cx.beginPath(); cx.moveTo(a[0] - C, a[1] - C); cx.lineTo(b[0] - C, b[1] - C); cx.stroke(); cx.restore();
    }
  };
  const bg = () => {
    const g = cx.createRadialGradient(C, C, 20, C, C, C * 1.05); g.addColorStop(0, '#b98aa0'); g.addColorStop(1, '#7d4f65');
    cx.shadowBlur = 0; cx.fillStyle = g; cx.fillRect(0, 0, S, S);
    cx.strokeStyle = 'rgba(255,255,255,.14)'; cx.lineWidth = 2;
    for (let k = 0; k < 6; k++) { cx.beginPath(); cx.moveTo(C, C); cx.lineTo(C + Math.cos(k * Math.PI / 3) * C, C + Math.sin(k * Math.PI / 3) * C); cx.stroke(); }
  };
  const redraw = () => { bg(); strokes.forEach(s => { if (s.p.length === 1) seg(s.p[0], s.p[0], s.c); for (let i = 1; i < s.p.length; i++) seg(s.p[i - 1], s.p[i], s.c); }); };
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * S / r.width, (e.clientY - r.top) * S / r.height]; };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); const p = pt(e); cur = { c: COLS[col], p: [p] }; strokes.push(cur); seg(p, p, cur.c); });
  cv.addEventListener('pointermove', e => { if (!cur) return; const p = pt(e), q = cur.p[cur.p.length - 1]; cur.p.push(p); seg(q, p, cur.c); });
  const end = () => { if (cur) { cur = null; if (strokes.length === 3) { $('#fmsg', root).className = 'msg good'; $('#fmsg', root).textContent = L('There is only one like it in the world: yours.', 'Dünyada bir tane bundan: seninki.'); } } };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  $$('.chip', root).forEach(c => c.onclick = () => { col = c.dataset.c; $$('.chip', root).forEach(o => o.classList.toggle('on', o === c)); });
  $('#fundo', root).onclick = () => { strokes.pop(); redraw(); };
  $('#fclr', root).onclick = () => { strokes.length = 0; redraw(); $('#fmsg', root).textContent = ''; };
  $('#fsave', root).onclick = () => cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'kar-tanesi.png'; document.body.appendChild(a); a.click(); a.remove(); toast(L('Saved!', 'Kaydedildi!')); });
  redraw();
} };

/* 19 · Scratch card sweet message */
DAYS[19] = { title: { en: 'Scratch & Read', tr: 'Kazı ve Oku' }, render(root) {
  const MS = {
    en: ['Your presence has already made someone\'s day better.', 'Plenty of people love you enough to warm this whole winter.', 'Smile at yourself today; you deserve it.', 'You are one of the best gifts in my life', 'Every moment with you is like a small light.', 'I am so lucky to have you by my side.', 'May your year be as beautiful as your heart.', 'I\'m glad you exist, exactly as you are.'],
    tr: ['Varlığın, birilerinin gününü çoktan güzelleştirdi bile.',  'Nice yıllarımıza..', 'Bu yıl daha çok anı biriktirelim',, 'İyi ki varsın, hem de tam olarak olduğun gibi.']
  };
  const next = bag(MS[LANG]);
  root.innerHTML = `<p class="eyebrow center">${L('Secret message', 'Gizli mesaj')}</p><div class="scratch"><div class="scratch-msg"></div><canvas></canvas></div>
    <p class="hint" id="h">${L('Scratch with your finger (or mouse)', 'Parmağınla (ya da fareyle) kazı')}</p><div class="actions"><button class="btn ghost" id="more" hidden>${L('Another one', 'Bir tane daha')}</button></div>`;
  const wrap = $('.scratch', root), cv = $('canvas', root), msg = $('.scratch-msg', root), ctx = cv.getContext('2d');
  let done = false, W = 0, H = 0, drawing = false, last = null, moves = 0;
  function cover() {
    done = false; $('#more', root).hidden = true; msg.textContent = next();
    W = wrap.offsetWidth; H = wrap.offsetHeight; const dpr = window.devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); cv.style.opacity = 1; cv.style.pointerEvents = 'auto';
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#f5c9c0'); g.addColorStop(.5, '#F3E7CF'); g.addColorStop(1, '#e2b580');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(165,138,94,.45)'; ctx.font = '18px serif';
    for (let y = 18; y < H; y += 34) for (let x = ((y / 34) % 2 ? 10 : 28); x < W; x += 36) ctx.fillText('✦', x, y);
    ctx.fillStyle = 'rgba(91,66,73,.75)'; ctx.font = 'italic 700 26px "Cormorant Garamond",Georgia,serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(L('Scratch me', 'Kazı beni'), W / 2, H / 2);
  }
  function pos(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function scratch(e) {
    const p = pos(e); ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 36; ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(...(last || p)); ctx.lineTo(...p); ctx.stroke(); last = p;
    if (++moves % 6 === 0) check();
  }
  function check() {
    if (done) return; const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let clear = 0, n = 0;
    for (let i = 3; i < d.length; i += 64) { n++; if (d[i] < 40) clear++; }
    if (clear / n > .5) { done = true; cv.style.opacity = 0; cv.style.pointerEvents = 'none'; $('#more', root).hidden = false; confetti(36); }
  }
  cv.addEventListener('pointerdown', e => { e.preventDefault(); drawing = true; last = null; try { cv.setPointerCapture(e.pointerId); } catch (_) { } scratch(e); $('#h', root).style.visibility = 'hidden'; });
  cv.addEventListener('pointermove', e => { if (drawing) scratch(e); });
  const stop = () => { drawing = false; last = null; check(); };
  cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
  $('#more', root).onclick = () => { $('#h', root).style.visibility = 'visible'; cover(); };
  cover();
} };

/* 20 · Fireplace */
DAYS[20] = { title: { en: 'By the Fireplace', tr: 'Şöminenin Başında' }, render(root) {
  const MS = {
    en: ['Cozy. Come sit with me for a while.', 'Crackle, pop… the whole room smells like pine and cinnamon.', 'Warm hands, warm heart. This is the Christmas feeling.', 'All that is missing now is hot cocoa and your favorite person.'],
    tr: ['Şimdi bu şöminede oturmak vardı...', 'Çıt, çıt… bütün oda çam ve tarçın kokuyor.', 'Sıcak eller, sıcak kalp. Beraber kahvemizi içsek..', 'Şimdi tek eksik, sıcak çikolata ve sen']
  };
  const FL = (s, o) => `<g transform="scale(${s})"><path class="flame" style="animation-delay:${o}s" d="M0 0C-30 -10 -34 -46 -4 -84C-6 -56 12 -52 14 -70C34 -42 30 -8 0 0Z" fill="url(#fg)"/></g>`;
  root.innerHTML = `<p class="center muted" id="fm">${L('The fire is out. Let\'s light it.', 'Ateş sönük. Hadi yakalım.')}</p>
    <div class="fire-wrap" id="fw"><svg viewBox="0 0 260 220" id="fire" role="img" aria-label="${L('Fireplace', 'Şömine')}">
      <defs><radialGradient id="fglow" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#FFD98A" stop-opacity=".9"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
      <linearGradient id="fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#aa748b"/><stop offset=".5" stop-color="#E8873A"/><stop offset="1" stop-color="#FFD98A"/></linearGradient>
      <pattern id="brick" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#8E3B33"/><path d="M0 0H40M0 10H40M20 0V10M0 10V20M40 10V20" stroke="#6E2A26" stroke-width="1.5" fill="none"/></pattern></defs>
      <rect x="20" y="34" width="220" height="176" fill="url(#brick)"/>
      <rect x="8" y="16" width="244" height="20" rx="4" fill="#7A5A3E"/><rect x="8" y="16" width="244" height="6" rx="3" fill="#957050"/>
      <g id="stk"><path d="M52 36h20v22q0 10 8 12l-4 12q-24-6-24-30z" fill="#aa748b"/><rect x="50" y="34" width="24" height="6" rx="3" fill="#fcf5ee"/>
        <path d="M122 36h20v22q0 10 8 12l-4 12q-24-6-24-30z" fill="#9a6279"/><rect x="120" y="34" width="24" height="6" rx="3" fill="#fcf5ee"/>
        <path d="M192 36h20v22q0 10 8 12l-4 12q-24-6-24-30z" fill="#e2b580"/><rect x="190" y="34" width="24" height="6" rx="3" fill="#fcf5ee"/></g>
      <path d="M62 210V120Q62 84 130 84Q198 84 198 120V210Z" fill="#1F1517"/>
      <ellipse cx="130" cy="150" rx="70" ry="60" fill="url(#fglow)" class="glow"/>
      <g transform="translate(130 196)" class="flames">${FL(1, 0)}${FL(.75, -.4)}${FL(.5, -.8)}</g>
      <rect x="84" y="190" width="92" height="14" rx="7" fill="#6B4A32" transform="rotate(-6 130 197)"/><rect x="84" y="190" width="92" height="14" rx="7" fill="#7A5A3E" transform="rotate(6 130 197)"/>
      <rect x="10" y="206" width="240" height="12" rx="3" fill="#5C4036"/>
    </svg><div class="embers" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => `<span style="--x:${30 + i * 6}%;--d:${i * .5}s"></span>`).join('')}</div></div>
    <div class="actions"><button class="btn" id="fb">${L('Light the fire', 'Ateşi yak')}</button></div>`;
  const fw = $('#fw', root), fb = $('#fb', root), fm = $('#fm', root), fl = $('.flames', root); let lit = false, logs = 0;
  fb.onclick = () => {
    if (!lit) { lit = true; fw.classList.add('lit'); fm.textContent = MS[LANG][0]; fb.textContent = L('Add a log', 'Bir kütük ekle'); confetti(16); return; }
    if (logs >= 3) { fm.textContent = L('The fire is blazing. Enjoy the warmth.', 'Ateş harlıyor. Sıcağın tadını çıkaralım.'); return; }
    logs++; fl.style.setProperty('--fs', 1 + logs * .16); fm.textContent = MS[LANG][logs];
    if (logs >= 3) fb.textContent = L('Warm and happy', 'Sıcacık ve mutlu');
  };
} };

/* 21 · Christmas card maker */
DAYS[21] = { title: { en: 'Christmas Card Maker', tr: 'Noel Kartı Yap' }, render(root) {
  const ST = { red: ['#d2b6c5', '#7d4f65', '#fcf5ee', '#f5c9c0'], green: ['#D98BA0', '#aa748b', '#fcf5ee', '#f5c9c0'], blush: ['#fcf5ee', '#f5c9c0', '#aa748b', '#e2b580'] };
  const DEF = { en: 'Wishing you a Christmas full of warmth, laughter and little sparkles.', tr: 'Sana sıcaklık, kahkaha ve küçük ışıltılarla dolu bir Noel diliyorum.Şuan aklına gelmeyen ama içinden geçirdiğin tüm isteklerin gerçek olsun.' };
  let style = 'red', deco = 'snow';
  const pts = (() => { let s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; return Array.from({ length: 22 }, () => [r() * 92 + 2, r() * 92 + 2, 14 + r() * 14, r()]); })();
  const chars = () => (deco === 'snow' ? ['❅', '❆', '•'] : deco === 'stars' ? ['✦', '✧', '★'] : []);
  root.innerHTML = `<p class="center muted">${L('Design a card, then save it as a picture to send to someone.', 'Bir kart tasarla, sonra birine göndermek için resim olarak kaydet.')}</p>
    <div class="xcard xc-red" id="xc"><div class="xc-deco" id="xd"></div><div class="xc-bow" data-bow></div><p class="xc-title">${L('Merry Christmas', 'Mutlu Noeller')}</p><p class="xc-to" id="xto"></p><p class="xc-msg" id="xmsg"></p><p class="xc-from" id="xfr"></p></div>
    <div class="chips"><button class="chip on" data-s="red">${L('Red', 'Kırmızı')}</button><button class="chip" data-s="green">${L('Green', 'Pembe')}</button><button class="chip" data-s="blush">${L('Blush', 'Pudra')}</button></div>
    <div class="chips"><button class="chip on" data-d="snow">${L('Snow', 'Kar')}</button><button class="chip" data-d="stars">${L('Stars', 'Yıldız')}</button><button class="chip" data-d="none">${L('Plain', 'Sade')}</button></div>
    <input type="text" id="to" maxlength="24" placeholder="${L('To (name)', 'Kime (isim)')}" autocomplete="off" style="margin-bottom:8px">
    <textarea id="msg" maxlength="160" placeholder="${DEF[LANG]}"></textarea>
    <input type="text" id="from" maxlength="24" placeholder="${L('From (your name)', 'Kimden (adın)')}" autocomplete="off" style="margin-top:8px">
    <div class="actions"><button class="btn" id="dl">${L('Save as picture', 'Resim olarak kaydet')}</button></div>`;
  $$('[data-bow]', root).forEach(e => e.innerHTML = BOW_SVG);
  const xc = $('#xc', root), g = id => $(id, root);
  const vals = () => ({ to: g('#to').value.trim(), msg: g('#msg').value.trim() || DEF[LANG], from: g('#from').value.trim() });
  function paint() {
    const v = vals(); g('#xto').textContent = v.to ? L('Dear ', 'Sevgili ') + v.to + ',' : ''; g('#xmsg').textContent = v.msg; g('#xfr').textContent = v.from ? (L('With love, ', 'Sevgiyle, ') + v.from) : '';
    xc.className = 'xcard xc-' + style; const cs = chars();
    g('#xd').innerHTML = cs.length ? pts.map(([x, y, s, r]) => `<span style="left:${x}%;top:${y}%;font-size:${s}px">${cs[Math.floor(r * cs.length)]}</span>`).join('') : '';
  }
  ['#to', '#msg', '#from'].forEach(id => g(id).addEventListener('input', paint));
  $$('[data-s]', root).forEach(b => b.onclick = () => { style = b.dataset.s; $$('[data-s]', root).forEach(x => x.classList.toggle('on', x === b)); paint(); });
  $$('[data-d]', root).forEach(b => b.onclick = () => { deco = b.dataset.d; $$('[data-d]', root).forEach(x => x.classList.toggle('on', x === b)); paint(); });
  g('#dl').onclick = () => {
    const v = vals(), [c1, c2, tc, gc] = ST[style], W = 900, H = 1200, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    const bg = c.createLinearGradient(0, 0, W, H); bg.addColorStop(0, c1); bg.addColorStop(1, c2); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.strokeStyle = gc; c.lineWidth = 6; c.strokeRect(40, 40, W - 80, H - 80); c.lineWidth = 2; c.strokeRect(58, 58, W - 116, H - 116);
    c.fillStyle = tc; c.globalAlpha = .45; c.textAlign = 'center'; c.textBaseline = 'middle';
    chars().length && pts.forEach(([x, y, s, r]) => { c.font = (s * 2.2) + 'px serif'; c.fillText(chars()[Math.floor(r * chars().length)], x / 100 * W, y / 100 * H); });
    c.globalAlpha = 1; c.fillStyle = tc; c.font = 'italic 700 110px "Cormorant Garamond",Georgia,serif'; c.fillText(L('Merry Christmas', 'Mutlu Noeller'), W / 2, 330);
    c.font = '600 44px "Cormorant Garamond",Georgia,serif';
    if (v.to) c.fillText(L('Dear ', 'Sevgili ') + v.to + ',', W / 2, 470);
    c.font = '500 46px "Cormorant Garamond",Georgia,serif'; const words = v.msg.split(/\s+/); let line = '', y = 590; const lines = [];
    words.forEach(w => { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > W - 260) { lines.push(line); line = w; } else line = t; }); lines.push(line);
    lines.forEach(l => { c.fillText(l, W / 2, y); y += 66; });
    if (v.from) { c.font = 'italic 600 50px "Cormorant Garamond",Georgia,serif'; c.fillText(L('With love, ', 'Sevgiyle, ') + v.from, W / 2, Math.max(y + 80, 900)); }
    c.fillStyle = gc; c.font = '60px serif'; c.fillText('✦  ✧  ✦', W / 2, H - 120);
    cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'christmas-card.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast(L('Card saved', 'Kart kaydedildi')); });
  };
  paint();
} };

/* 22 · Hot drink (yours) */
DAYS[22] = { title: { en: 'Hot Drink of the Day', tr: 'Günün Sıcak İçeceği' }, render: r => renderCustom(r, CUSTOM[22]) };

/* 23 · New Year fireworks */
DAYS[23] = { title: { en: 'New Year Fireworks', tr: 'Yeni Yıl Havai Fişekleri' }, render(root) {
  root.innerHTML = `<p class="center muted">${L('Tap the sky to launch a firework, and make a wish with each one.', 'Gökyüzüne dokunarak havai fişek at, her biriyle bir dilek tut.')}</p>
    <div class="fw" id="fw"><canvas id="fc"></canvas>
      <svg class="skyline" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60V38h20V26h18v14h14V18h16v22h22V30h18v-8h12v16h20V24h16v18h20V12h14v28h18V30h22v10h20V22h16v20h22V32h20v28Z" fill="#1B1220"/></svg></div>
    <p class="hug-text" id="fm" aria-live="polite">${L('0 fireworks launched', '0 havai fişek atıldı')}</p>
    <div class="actions"><button class="btn" id="fin">${L('Grand finale', 'Büyük final')}</button></div>`;
  const box = $('#fw', root), cv = $('#fc', root), ctx = cv.getContext('2d'), fm = $('#fm', root);
  let W = 0, H = 0, rockets = [], parts = [], raf = 0, n = 0, shown = false;
  const COL = ['#f5c9c0', '#F3E7CF', '#f5c9c0', '#E0455A', '#5FB98A', '#fcf5ee', '#F2A33A'];
  const size = () => { W = box.offsetWidth; H = box.offsetHeight; const d = window.devicePixelRatio || 1; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  function launch(tx, ty) { rockets.push({ x: tx + rand(-20, 20), y: H, tx, ty, sp: rand(5, 7), c: pick(COL) }); }
  function burst(x, y, c) {
    const k = 70, big = Math.random() < .35; for (let i = 0; i < k; i++) { const a = i / k * 6.283 + rand(-.05, .05), s = big ? (i % 2 ? 3.4 : 2.2) : rand(1, 3.8); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rand(60, 100), c: Math.random() < .25 ? pick(COL) : c }); }
  }
  function loop() {
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    rockets = rockets.filter(r => { r.y -= r.sp; ctx.fillStyle = '#FFE9B8'; ctx.fillRect(r.x, r.y, 2.2, 7); if (r.y <= r.ty) { burst(r.x, r.y, r.c); return false; } return true; });
    parts = parts.filter(p => { p.x += p.vx; p.y += p.vy; p.vy += .04; p.vx *= .985; p.vy *= .985; p.life--; ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 45)); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 1.9, 0, 6.283); ctx.fill(); return p.life > 0; });
    ctx.globalAlpha = 1; raf = requestAnimationFrame(loop);
  }
  const count = () => { n++; fm.textContent = L(`${n} fireworks launched`, `${n} havai fişek atıldı`);
    if (n >= 8 && !shown) { shown = true; setTimeout(() => { fm.textContent = L('Happy New Year, in advance! May every wish bloom like these.', 'Şimdiden Mutlu Yıllar! Dileklerin bu fişekler gibi çiçek açsın.'); confetti(60); }, 900); } };
  box.addEventListener('pointerdown', e => { const r = box.getBoundingClientRect(); launch(e.clientX - r.left, Math.min(e.clientY - r.top, H * .6)); count(); });
  $('#fin', root).onclick = () => { for (let i = 0; i < 9; i++) setTimeout(() => { launch(rand(W * .1, W * .9), rand(H * .1, H * .5)); }, i * 260); n += 3; count(); };
  setTimeout(() => { size(); launch(W / 2, H * .3); setTimeout(() => launch(W * .25, H * .4), 400); setTimeout(() => launch(W * .75, H * .35), 800); raf = requestAnimationFrame(loop); }, 80);
  onClose(() => cancelAnimationFrame(raf));
} };

/* 24 · Finale (yours) */
DAYS[24] = { title: { en: 'A Special Message', tr: 'Özel Mesaj' }, render(root) {
  renderCustom(root, CUSTOM[24]);
  const h = document.createElement('p'); h.className = 'finale-title'; h.textContent = L(' Happy New Year!', ' Mutlu Yıllar!'); root.prepend(h);
  confetti(90); setTimeout(() => confetti(60), 900);
} };

/* =====================================================================
   CALENDAR UI
   ===================================================================== */
const grid = $('#grid'); const boxes = {};
for (let d = 1; d <= 24; d++) {
  const b = document.createElement('button'); b.className = 'gift'; b.style.setProperty('--i', d); b.dataset.day = d;
  b.innerHTML = `<span class="gift-inner"><span class="g-body"><span class="g-rib"></span></span>
    <span class="g-lidwrap"><span class="g-lid"><span class="g-rib"></span></span><span class="g-bow">${BOW_SVG}</span></span>
    <span class="g-spark">✦</span><span class="g-num">${d}</span><span class="g-lock" aria-hidden="true"><svg viewBox="0 0 16 18" width="1em" height="1.1em"><rect x="2" y="7" width="12" height="10" rx="2" fill="#b88a55"/><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="#b88a55" stroke-width="1.8"/></svg></span></span>`;
  b.onclick = () => openBox(d); grid.appendChild(b); boxes[d] = b;
}

function refresh() {
  let opened = 0;
  for (let d = 1; d <= 24; d++) {
    const b = boxes[d], un = isUnlocked(d), op = !!state.opened[d]; if (op) opened++;
    b.classList.toggle('locked', !un); b.classList.toggle('opened', op); b.classList.toggle('ready', un && !op);
    b.setAttribute('aria-label', L(`Box ${d} — ${op ? 'opened' : un ? 'ready to open' : 'opens on ' + fmt(unlockDate(d))}`, `${d}. kutu — ${op ? 'açıldı' : un ? 'açılabilir' : fmt(unlockDate(d)) + ' tarihinde açılır'}`));
  }
  $('#bar').style.width = (opened / 24 * 100) + '%';
  $('.bar').setAttribute('aria-valuenow', opened);
  let txt;
  const ready = []; for (let d = 1; d <= 24; d++) if (isUnlocked(d) && !state.opened[d]) ready.push(d);
  if (opened === 24) txt = L(' You opened every box! I\'m so glad you exist.', ' Tüm kutuları açtın! İyi ki varsın.');
  else if (ready.length) txt = ' ' + (ready.length === 1 ? L(`Box ${ready[0]} is waiting for you`, `${ready[0]}. kutu seni bekliyor`) : L(`${ready.length} boxes are waiting for you`, `${ready.length} kutu seni bekliyor`)) + L(` · ${opened} / 24 opened`, ` · ${opened} / 24 açıldı`);
  else { const nx = [...Array(24).keys()].map(i => i + 1).find(d => !isUnlocked(d)); txt = nx ? L(`The next box opens on ${fmt(unlockDate(nx))} · ${opened} / 24`, `Sıradaki kutu ${fmt(unlockDate(nx))} günü açılır · ${opened} / 24`) : L(`${opened} / 24 opened`, `${opened} / 24 açıldı`); }
  if (isTest()) txt = L(' Test mode on · ', ' Test modu açık · ') + txt;
  $('#status').textContent = txt;
}

let busy = false;
function openBox(day) {
  if (busy) return; const b = boxes[day];
  if (!isUnlocked(day)) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); toast(L(` Box ${day} opens on ${fmt(unlockDate(day))}`, ` ${day}. kutu ${fmt(unlockDate(day))} günü açılacak`)); return; }
  if (state.opened[day]) { showModal(day); return; }
  busy = true; b.classList.add('opening'); confetti(16);
  setTimeout(() => { state.opened[day] = true; persist(); b.classList.remove('opening'); refresh(); busy = false; showModal(day); }, 650);
}

const modal = $('#modal'), mBody = $('#modal-body'); let lastFocus = null;
function showModal(day) {
  lastFocus = document.activeElement; cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = [];
  $('#modal-day').textContent = day; $('#modal-title').textContent = T(DAYS[day].title); mBody.innerHTML = '';
  modal.hidden = false; document.body.classList.add('noscroll'); mBody.scrollTop = 0;
  try { DAYS[day].render(mBody); } catch (err) { console.error(err); mBody.innerHTML = '<p class="center">' + L('Something went wrong Please try again.', 'Bir şeyler ters gitti Lütfen tekrar dene.') + '</p>'; }
  $('.close', modal).focus({ preventScroll: true });
}
function closeModal() {
  if (modal.hidden) return; modal.hidden = true; document.body.classList.remove('noscroll');
  cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; mBody.innerHTML = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
$$('[data-close]', modal).forEach(e => e.onclick = closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeDev(); } });

/* ---------- Developer / test panel ---------- */
const dev = $('#dev'), devBtn = $('#dev-open');
function openDev() {
  $('#dev-test').checked = isTest(); $('#dev-start').value = setting('startDate') || '';
  $('#dev-today').value = setting('fakeToday') || ''; dev.hidden = false;
}
function closeDev() { dev.hidden = true; }
devBtn.hidden = !(CONFIG.showDevButton || params.get('dev') === '1');
devBtn.onclick = () => (dev.hidden ? openDev() : closeDev());
$('#dev-close').onclick = closeDev;
$('#dev-apply').onclick = () => {
  state.settings.testMode = $('#dev-test').checked;
  state.settings.startDate = $('#dev-start').value || CONFIG.startDate;
  state.settings.fakeToday = $('#dev-today').value || '';
  persist(); refresh(); toast(L(' Settings applied', ' Ayarlar uygulandı')); closeDev();
};
$('#dev-reset').onclick = () => {
  if (!confirm(L('Delete all opened boxes and saved progress?', 'Açılan tüm kutular ve kayıtlı ilerleme silinsin mi?'))) return;
  state.opened = {}; state.data = {}; persist(); refresh(); toast(L('Progress reset', 'İlerleme sıfırlandı'));
};
// Hidden shortcut: tap the title 5 times quickly → the panel opens
(function () { let n = 0, t; const tap = () => { n++; clearTimeout(t); t = setTimeout(() => n = 0, 2000); if (n >= 5) { n = 0; devBtn.hidden = false; openDev(); } }; $$('.top-ribbon, .hero-bow').forEach(e => { e.style.cursor = 'pointer'; e.style.pointerEvents = 'auto'; e.addEventListener('click', tap); }); })();
if (params.get('dev') === '1') openDev();

/* ---------- Language switching ---------- */
function applyLang() {
  document.documentElement.lang = LANG;
  $$('[data-en]').forEach(e => { e.innerHTML = e.dataset[LANG] || e.dataset.en; });
  $$('[data-label-en]').forEach(e => e.setAttribute('aria-label', e.dataset[LANG === 'tr' ? 'labelTr' : 'labelEn']));
  $$('.lang-switch button').forEach(b => { const on = b.dataset.lang === LANG; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  document.title = L('24 Little Christmas Surprises', '24 Küçük Noel Sürprizi');
}
function setLang(l) {
  if (l === LANG) return; LANG = l; state.settings.lang = l; persist();
  closeModal(); applyLang(); refresh();
}
$$('.lang-switch button').forEach(b => b.onclick = () => setLang(b.dataset.lang));

applyLang();
refresh();
setInterval(refresh, 60 * 1000);   // update at midnight
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
