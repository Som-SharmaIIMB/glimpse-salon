/* ==========================================================
   FIND YOUR STYLE — mini-game (style-game.html)
   Round 1: match a hairstyle to the right occasion (5 x 20 pts)
   Round 2: find the matching photo pairs        (6 x 20 pts)
   Maximum score: 220. Demo-only badges at 50, 100 and 200 points (not redeemable).
   No accounts, no personal data, nothing is saved.
   ========================================================== */
(function () {
  const I18N = window.GlimpseI18n;
  const t = (k, v) => I18N.t(k, v);

  /* ---------- Game text in English and Hindi ---------- */
  I18N.extend({
    en: {
      "g.introTitle": "Ready to play?",
      "g.introText": "Two quick rounds. First, match each hairstyle to the occasion it suits best. Then flip the cards and find the matching pairs. Every right answer earns 20 points.",
      "g.start": "Start the game",
      "g.round1": "Round 1 of 2 · Match the occasion",
      "g.round2": "Round 2 of 2 · Find the pairs",
      "g.question": "Question {n} of {total}",
      "g.ask": "Where would this look shine brightest?",
      "g.correct": "Spot on! +20 points.",
      "g.wrong": "Not quite. The best match was: {answer}.",
      "g.next": "Next",
      "g.toRound2": "On to round 2",
      "g.memoryHelp": "Tap two cards to flip them. Find all 6 matching pairs.",
      "g.pairs": "Pairs found: {n} of 6",
      "g.moves": "Moves: {n}",
      "g.card": "Card {n}, face down",
      "g.cardOpen": "Card {n}: {name}",
      "g.match": "A match! +20 points.",
      "g.doneTitle": "Your style score",
      "g.doneText": "You scored {score} out of {max} points.",
      "g.doneUnlocked": "Unlocked: {list}. These are demo-only game badges and cannot be redeemed at the salon.",
      "g.doneNone": "Play again to unlock your first demo badge at 50 points.",
      "g.restart": "Play again",
      "g.book": "Book an appointment",
      "g.unlockedToast": "{reward} unlocked! (demo badge, not redeemable)",
      /* quiz */
      "q1.style": "Sleek high ponytail", "q1.desc": "Smooth, tight and out of your face.",
      "q1.a": "Sports day at school", "q1.b": "Wedding pheras", "q1.c": "A lazy Sunday nap",
      "q1.tip": "A high ponytail stays put when you run, jump or dance.",
      "q2.style": "Floral braided bun with gajra", "q2.desc": "Soft braids wrapped into a bun, finished with fresh flowers.",
      "q2.a": "Swimming class", "q2.b": "Sangeet or wedding function", "q2.c": "Morning jog",
      "q2.tip": "Fresh flowers and a secure bun are a classic for long wedding evenings.",
      "q3.style": "Loose beachy waves", "q3.desc": "Relaxed, textured and a little undone.",
      "q3.a": "Wearing a cricket helmet", "q3.b": "Swimming practice", "q3.c": "Weekend café hangout",
      "q3.tip": "Easy waves look effortless for casual plans with friends.",
      "q4.style": "Neat low bun", "q4.desc": "Polished, simple and very tidy.",
      "q4.a": "College interview or presentation", "q4.b": "Pool party dance-off", "q4.c": "Muddy football match",
      "q4.tip": "A low bun looks confident and keeps the focus on what you're saying.",
      "q5.style": "Voluminous blow-dry with soft curls", "q5.desc": "Lots of bounce, shine and movement.",
      "q5.a": "Rainy monsoon trek", "q5.b": "Gym workout", "q5.c": "Diwali party or festive evening",
      "q5.tip": "Big, bouncy curls love a festive night out (and dry weather).",
      /* memory card names */
      "m.floral": "Floral hair accessory", "m.sleek": "Sleek and glossy", "m.waves": "Soft blonde waves",
      "m.copper": "Copper colour", "m.updo": "Elegant updo", "m.long": "Long and nourished",
    },
    hi: {
      "g.introTitle": "खेलने के लिए तैयार?",
      "g.introText": "दो छोटे राउंड। पहले, हर हेयरस्टाइल को उस मौक़े से मिलाएँ जिस पर वह सबसे अच्छा लगे। फिर कार्ड पलटें और मिलते-जुलते जोड़े खोजें। हर सही जवाब पर 20 पॉइंट।",
      "g.start": "गेम शुरू करें",
      "g.round1": "राउंड 1/2 · सही मौक़ा चुनें",
      "g.round2": "राउंड 2/2 · जोड़े खोजें",
      "g.question": "सवाल {n} / {total}",
      "g.ask": "यह लुक कहाँ सबसे ज़्यादा जँचेगा?",
      "g.correct": "बिल्कुल सही! +20 पॉइंट।",
      "g.wrong": "थोड़ा चूक गए। सबसे सही जवाब था: {answer}।",
      "g.next": "अगला",
      "g.toRound2": "राउंड 2 पर चलें",
      "g.memoryHelp": "दो कार्ड पलटने के लिए टैप करें। सभी 6 जोड़े खोजें।",
      "g.pairs": "जोड़े मिले: {n} / 6",
      "g.moves": "चालें: {n}",
      "g.card": "कार्ड {n}, उल्टा रखा है",
      "g.cardOpen": "कार्ड {n}: {name}",
      "g.match": "जोड़ा मिल गया! +20 पॉइंट।",
      "g.doneTitle": "आपका स्टाइल स्कोर",
      "g.doneText": "आपने {max} में से {score} पॉइंट बनाए।",
      "g.doneUnlocked": "अनलॉक हुआ: {list}। ये सिर्फ़ डेमो गेम बैज हैं, सैलून में रिडीम नहीं किए जा सकते।",
      "g.doneNone": "50 पॉइंट पर पहला डेमो बैज अनलॉक करने के लिए फिर से खेलें।",
      "g.restart": "फिर से खेलें",
      "g.book": "अपॉइंटमेंट बुक करें",
      "g.unlockedToast": "{reward} अनलॉक! (डेमो बैज, रिडीम नहीं होगा)",
      "q1.style": "स्लीक हाई पोनीटेल", "q1.desc": "चिकनी, कसी हुई और चेहरे से दूर।",
      "q1.a": "स्कूल का स्पोर्ट्स डे", "q1.b": "शादी के फेरे", "q1.c": "रविवार की आलसी नींद",
      "q1.tip": "हाई पोनीटेल दौड़ते, कूदते या नाचते समय भी अपनी जगह रहती है।",
      "q2.style": "गजरे वाला ब्रेडेड जूड़ा", "q2.desc": "मुलायम चोटियों से बना जूड़ा, ताज़े फूलों के साथ।",
      "q2.a": "स्विमिंग क्लास", "q2.b": "संगीत या शादी का फ़ंक्शन", "q2.c": "सुबह की जॉगिंग",
      "q2.tip": "ताज़े फूल और मज़बूत जूड़ा, शादी की लंबी शामों के लिए एकदम क्लासिक।",
      "q3.style": "खुली बीची वेव्स", "q3.desc": "हल्की, लहरदार और थोड़ी बेफ़िक्र।",
      "q3.a": "क्रिकेट हेलमेट पहनकर", "q3.b": "स्विमिंग प्रैक्टिस", "q3.c": "दोस्तों के साथ वीकेंड कैफ़े",
      "q3.tip": "दोस्तों के साथ कैज़ुअल प्लान के लिए हल्की वेव्स बिना मेहनत के सुंदर लगती हैं।",
      "q4.style": "साफ़-सुथरा लो बन", "q4.desc": "सलीकेदार, सादा और बहुत व्यवस्थित।",
      "q4.a": "कॉलेज इंटरव्यू या प्रेज़ेंटेशन", "q4.b": "पूल पार्टी डांस", "q4.c": "कीचड़ वाला फ़ुटबॉल मैच",
      "q4.tip": "लो बन आत्मविश्वास दिखाता है और ध्यान आपकी बातों पर रहता है।",
      "q5.style": "घने ब्लो-ड्राई और सॉफ़्ट कर्ल्स", "q5.desc": "भरपूर उछाल, चमक और लहर।",
      "q5.a": "बारिश में ट्रेकिंग", "q5.b": "जिम वर्कआउट", "q5.c": "दिवाली पार्टी या त्योहार की शाम",
      "q5.tip": "घने, उछलते कर्ल्स त्योहार की शाम पर ख़ूब जँचते हैं (और सूखे मौसम में)।",
      "m.floral": "फूलों वाली हेयर एक्सेसरी", "m.sleek": "चिकने और चमकदार", "m.waves": "सॉफ़्ट ब्लॉन्ड वेव्स",
      "m.copper": "कॉपर कलर", "m.updo": "सुंदर जूड़ा", "m.long": "लंबे और पोषित बाल",
    },
  });

  /* ---------- Content ---------- */
  const QUIZ = [
    { id: "q1", answer: "a" },
    { id: "q2", answer: "b" },
    { id: "q3", answer: "c" },
    { id: "q4", answer: "a" },
    { id: "q5", answer: "c" },
  ];
  const UNS = "https://images.unsplash.com/";
  const Q = "?auto=format&fit=crop&crop=faces,edges&q=72&w=500&h=625";
  const CARDS = [
    { id: "floral", file: "gallery-2", remote: UNS + "photo-1759675905846-d9ec793714af" + Q },
    { id: "sleek", file: "gallery-4", remote: UNS + "photo-1599407365109-d62ea7d81a42" + Q },
    { id: "waves", file: "gallery-6", remote: UNS + "photo-1610889957733-ce9a7bde0da3" + Q },
    { id: "copper", file: "service-colour", remote: UNS + "photo-1573516193421-e587039fb189" + Q },
    { id: "updo", file: "service-styling", remote: UNS + "photo-1753951494095-a9570d65dfe1" + Q },
    { id: "long", file: "package-revival", remote: UNS + "photo-1668885973738-d9f83d172912" + Q },
  ];
  const POINTS = 20;
  const MAX = QUIZ.length * POINTS + CARDS.length * POINTS;   // 220
  const STEPS = QUIZ.length + CARDS.length;                   // 11
  const REWARDS = [{ at: 50, key: "game.reward50" }, { at: 100, key: "game.reward100" }, { at: 200, key: "game.reward200" }];

  /* ---------- State ---------- */
  const stage = document.getElementById("game-stage");
  const scoreEl = document.getElementById("game-score");
  const bar = document.getElementById("game-progress");
  const barWrap = document.getElementById("game-progressbar");
  if (!stage) return;

  let s;
  const reset = () => {
    s = { screen: "intro", score: 0, steps: 0, q: 0, picked: null,
          deck: [], open: [], matched: new Set(), moves: 0, lock: false, toast: "" };
  };

  /* ---------- Helpers ---------- */
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const rewardName = (key) => (document.querySelector(`[data-i18n="${key}"]`) || {}).textContent || key;
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function addPoints() {
    const before = s.score;
    s.score += POINTS;
    const hit = REWARDS.find((r) => before < r.at && s.score >= r.at);
    if (hit) s.toast = t("g.unlockedToast", { reward: rewardName(hit.key) });
  }

  function hud() {
    scoreEl.textContent = s.score;
    const pct = Math.round((s.steps / STEPS) * 100);
    bar.style.width = pct + "%";
    barWrap.setAttribute("aria-valuenow", String(pct));
    document.querySelectorAll("#rewards-list .reward").forEach((li) => {
      li.classList.toggle("is-unlocked", s.score >= Number(li.dataset.at));
    });
  }

  /* ---------- Screens ---------- */
  function render() {
    stage.textContent = "";
    hud();
    if (s.screen === "intro") renderIntro();
    if (s.screen === "quiz") renderQuiz();
    if (s.screen === "memory") renderMemory();
    if (s.screen === "end") renderEnd();
    if (s.toast) {
      const toast = el("p", "game-toast", "");
      toast.textContent = "✦ " + s.toast;
      stage.prepend(toast);
      s.toast = "";
    }
  }

  function renderIntro() {
    const card = el("div", "game-card game-card--intro");
    card.append(el("h2", "game-card__title", t("g.introTitle")), el("p", "game-card__text", t("g.introText")));
    const go = el("button", "btn btn--solid", t("g.start"));
    go.type = "button";
    go.addEventListener("click", () => { s.screen = "quiz"; render(); focusStage(); });
    card.append(go);
    stage.append(card);
  }

  function renderQuiz() {
    const item = QUIZ[s.q];
    const card = el("div", "game-card");
    card.append(el("p", "game-card__round", t("g.round1")));
    card.append(el("p", "game-card__count", t("g.question", { n: s.q + 1, total: QUIZ.length })));

    const look = el("div", "style-card");
    look.append(el("span", "style-card__icon", "✂"), el("h2", "style-card__name", t(`${item.id}.style`)), el("p", "style-card__desc", t(`${item.id}.desc`)));
    card.append(look, el("p", "game-card__ask", t("g.ask")));

    const opts = el("div", "options");
    ["a", "b", "c"].forEach((k) => {
      const b = el("button", "option", t(`${item.id}.${k}`));
      b.type = "button";
      if (s.picked) {
        b.disabled = true;
        if (k === item.answer) b.classList.add("is-right");
        else if (k === s.picked) b.classList.add("is-wrong");
      }
      b.addEventListener("click", () => {
        if (s.picked) return;
        s.picked = k;
        s.steps += 1;
        if (k === item.answer) addPoints();
        render();
        const next = stage.querySelector(".game-next");
        if (next) next.focus();
      });
      opts.append(b);
    });
    card.append(opts);

    if (s.picked) {
      const ok = s.picked === item.answer;
      const fb = el("div", "feedback " + (ok ? "feedback--ok" : "feedback--no"));
      fb.append(el("p", "feedback__head", ok ? t("g.correct") : t("g.wrong", { answer: t(`${item.id}.${item.answer}`) })));
      fb.append(el("p", "feedback__tip", t(`${item.id}.tip`)));
      card.append(fb);
      const last = s.q === QUIZ.length - 1;
      const next = el("button", "btn btn--solid game-next", last ? t("g.toRound2") : t("g.next"));
      next.type = "button";
      next.addEventListener("click", () => {
        if (last) { s.screen = "memory"; s.deck = shuffle(CARDS.flatMap((c) => [c.id, c.id])); }
        else { s.q += 1; }
        s.picked = null;
        render();
        focusStage();
      });
      card.append(next);
    }
    stage.append(card);
  }

  function renderMemory() {
    const card = el("div", "game-card game-card--memory");
    card.append(el("p", "game-card__round", t("g.round2")), el("p", "game-card__text", t("g.memoryHelp")));
    const stats = el("p", "memory-stats", `${t("g.pairs", { n: s.matched.size })} · ${t("g.moves", { n: s.moves })}`);
    card.append(stats);

    const grid = el("div", "memory-grid");
    s.deck.forEach((id, i) => {
      const info = CARDS.find((c) => c.id === id);
      const faceUp = s.open.includes(i) || s.matched.has(id);
      const b = el("button", "card-flip" + (faceUp ? " is-flipped" : "") + (s.matched.has(id) ? " is-matched" : ""));
      b.type = "button";
      b.setAttribute("aria-label", faceUp ? t("g.cardOpen", { n: i + 1, name: t(`m.${id}`) }) : t("g.card", { n: i + 1 }));
      if (s.matched.has(id)) b.setAttribute("aria-disabled", "true");
      const inner = el("span", "card-flip__inner");
      const back = el("span", "card-flip__back", '<span class="card-flip__mark">G</span>');
      const front = el("span", "card-flip__front");
      const img = document.createElement("img");
      img.src = `assets/images/${info.file}.jpg`;
      img.dataset.remote = info.remote;
      img.alt = "";
      img.width = 500; img.height = 625;
      front.append(img, el("span", "card-flip__name", t(`m.${id}`)));
      inner.append(back, front);
      b.append(inner);
      b.addEventListener("click", () => flip(i));
      grid.append(b);
    });
    card.append(grid);
    stage.append(card);
    if (window.GlimpseLoadImages) window.GlimpseLoadImages(stage);
  }

  function flip(i) {
    const id = s.deck[i];
    if (s.lock || s.open.includes(i) || s.matched.has(id)) return;
    s.open.push(i);
    if (s.open.length === 2) {
      s.moves += 1;
      const [a, b] = s.open;
      if (s.deck[a] === s.deck[b]) {
        s.matched.add(id);
        s.open = [];
        s.steps += 1;
        addPoints();
        if (s.matched.size === CARDS.length) {
          render();
          setTimeout(() => { s.screen = "end"; render(); focusStage(); }, 700);
          return;
        }
      } else {
        s.lock = true;
        setTimeout(() => { s.open = []; s.lock = false; render(); refocus(i); }, 900);
      }
    }
    render();
    refocus(i);
  }
  const refocus = (i) => { const b = stage.querySelectorAll(".card-flip")[i]; if (b) b.focus(); };

  function renderEnd() {
    const card = el("div", "game-card game-card--end");
    card.append(el("p", "game-card__round", t("g.doneTitle")));
    card.append(el("p", "end-score", `${s.score}<span>/${MAX}</span>`));
    card.append(el("p", "game-card__text", t("g.doneText", { score: s.score, max: MAX })));
    const got = REWARDS.filter((r) => s.score >= r.at).map((r) => rewardName(r.key));
    card.append(el("p", "game-card__text", got.length ? t("g.doneUnlocked", { list: got.join(", ") }) : t("g.doneNone")));
    const actions = el("div", "end-actions");
    const again = el("button", "btn btn--solid", t("g.restart"));
    again.type = "button";
    again.addEventListener("click", () => { reset(); s.screen = "quiz"; render(); focusStage(); });
    const book = el("a", "btn btn--ghost", t("g.book"));
    book.href = "index.html#book";
    actions.append(again, book);
    card.append(actions);
    stage.append(card);
  }

  function focusStage() {
    const target = stage.querySelector("h2, .game-card__round");
    if (target) { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: false }); }
  }

  document.addEventListener("glimpse:lang", render);
  reset();
  render();
})();
