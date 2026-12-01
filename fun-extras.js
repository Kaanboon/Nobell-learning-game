// Fun Extras for น้องโนเบลล์:
// 1. Gacha Surprise Machine + Mascot/Pet Wardrobe
// 2. Virtual Pet Room (Feed & Level Up)
// 3. Memory Match Mini-Game & Balloon Pop Mini-Game
// 4. Daily Quests & Secret Treasure Chest

(() => {
  const G = window.NOBEL_GAME;
  if (!G) return;

  const EXTRAS_KEY = "k3_nobel_extras_v1";
  const GACHA_COST = 5;

  const ACCESSORIES = [
    { id: "crown", emoji: "👑", name: "มงกุฎเจ้าหญิง" },
    { id: "bow", emoji: "🎀", name: "โบว์คุโรมิ" },
    { id: "wings", emoji: "🦋", name: "ปีกผีเสื้อ" },
    { id: "wand", emoji: "🪄", name: "คทาวิเศษ" },
    { id: "glasses", emoji: "🕶️", name: "แว่นสุดเท่" },
    { id: "flower", emoji: "🌸", name: "ดอกไม้ซากุระ" },
    { id: "headphones", emoji: "🎧", name: "หูฟังดนตรี" },
    { id: "star", emoji: "🌟", name: "ดาววิเศษ" },
    { id: "gem", emoji: "💎", name: "เพชรสีม่วง" },
    { id: "heart", emoji: "💖", name: "หัวใจวิ้ง" },
    { id: "cupcake", emoji: "🧁", name: "หมวกคัพเค้ก" },
    { id: "rainbow", emoji: "🌈", name: "สายรุ้งจิ๋ว" }
  ];

  const PETS = [
    { id: "cat", emoji: "🐱", name: "น้องเหมียว", sound: "เมี้ยวๆ ขอบคุณนะน้องโนเบลล์!" },
    { id: "rabbit", emoji: "🐰", name: "น้องกระต่าย", sound: "อร่อยจังเลยจ้า น้องโนเบลล์!" },
    { id: "unicorn", emoji: "🦄", name: "ยูนิคอร์น", sound: "วิ้งๆ อร่อยสุดยอดไปเลย!" },
    { id: "panda", emoji: "🐼", name: "น้องแพนด้า", sound: "ง่ำๆ ชอบมากเลยจ้า!" }
  ];

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  const extraState = {
    ownedAcc: [],
    equippedAcc: "",
    petId: "cat",
    petLevel: 1,
    petExp: 0,
    questDate: todayStr(),
    qCorrect: 0,
    qRounds: 0,
    qFeed: 0,
    treasureClaimed: false
  };

  function loadExtras() {
    try {
      const raw = localStorage.getItem(EXTRAS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(extraState, parsed);
      }
    } catch {
      // ignore
    }
    if (extraState.questDate !== todayStr()) {
      extraState.questDate = todayStr();
      extraState.qCorrect = 0;
      extraState.qRounds = 0;
      extraState.qFeed = 0;
      extraState.treasureClaimed = false;
      saveExtras();
    }
  }

  function saveExtras() {
    try {
      localStorage.setItem(EXTRAS_KEY, JSON.stringify(extraState));
    } catch {
      // ignore
    }
  }

  // DOM References
  const elHeroAcc = document.getElementById("hero-equipped-acc");
  const elHomePetIcon = document.getElementById("home-pet-icon");
  const elHomePetLv = document.getElementById("home-pet-lv");
  const elQuestBadge = document.getElementById("quest-badge");

  // Gacha DOM
  const elGachaMachine = document.getElementById("gacha-machine");
  const elGachaSlot = document.getElementById("gacha-slot");
  const elGachaResultBox = document.getElementById("gacha-result-box");
  const elGachaPrizeEmoji = document.getElementById("gacha-prize-emoji");
  const elGachaPrizeName = document.getElementById("gacha-prize-name");
  const elGachaPrizeNote = document.getElementById("gacha-prize-note");
  const elBtnSpinGacha = document.getElementById("btn-spin-gacha");
  const elWardrobeGrid = document.getElementById("wardrobe-grid");

  // Pet DOM
  const elPetSelector = document.getElementById("pet-selector");
  const elPetAvatarWrap = document.getElementById("pet-avatar-wrap");
  const elPetAccOverlay = document.getElementById("pet-acc-overlay");
  const elPetEmoji = document.getElementById("pet-emoji");
  const elPetName = document.getElementById("pet-name");
  const elPetExpFill = document.getElementById("pet-exp-fill");
  const elPetMood = document.getElementById("pet-mood");

  // Memory DOM
  const elMemoryGrid = document.getElementById("memory-grid");
  const elMemoryPairs = document.getElementById("memory-pairs");
  const elBtnMemoryRestart = document.getElementById("btn-memory-restart");

  // Balloon DOM
  const elBalloonDots = document.getElementById("balloon-progress-dots");
  const elBalloonHeading = document.getElementById("balloon-heading");
  const elBalloonField = document.getElementById("balloon-field");
  const elBtnBalloonSpeak = document.getElementById("btn-balloon-speak");

  // Quest Dialog DOM
  const elBtnQuests = document.getElementById("btn-quests");
  const elQuestDialog = document.getElementById("quest-dialog");
  const elQuestList = document.getElementById("quest-list");
  const elTreasureIcon = document.getElementById("treasure-icon");
  const elBtnOpenTreasure = document.getElementById("btn-open-treasure");

  function getEquippedEmoji() {
    const found = ACCESSORIES.find((a) => a.id === extraState.equippedAcc);
    return found ? found.emoji : "";
  }

  function syncHomeVisuals() {
    const accEmoji = getEquippedEmoji();
    if (elHeroAcc) elHeroAcc.textContent = accEmoji;
    if (elPetAccOverlay) elPetAccOverlay.textContent = accEmoji;

    const pet = PETS.find((p) => p.id === extraState.petId) || PETS[0];
    if (elHomePetIcon) elHomePetIcon.textContent = pet.emoji;
    if (elHomePetLv) elHomePetLv.textContent = `Lv.${extraState.petLevel}`;

    const allQuestsDone =
      extraState.qCorrect >= 5 && extraState.qRounds >= 2 && extraState.qFeed >= 1;
    if (elQuestBadge) {
      elQuestBadge.hidden = !(allQuestsDone && !extraState.treasureClaimed);
    }
  }

  // ==========================================
  // 1. Gacha Surprise Machine
  // ==========================================
  let gachaBusy = false;

  function renderWardrobe() {
    elWardrobeGrid.innerHTML = "";
    ACCESSORIES.forEach((acc) => {
      const owned = extraState.ownedAcc.includes(acc.id);
      const equipped = extraState.equippedAcc === acc.id;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wardrobe-item" + (owned ? "" : " locked") + (equipped ? " equipped" : "");
      btn.disabled = !owned;
      btn.innerHTML = `
        <span class="wardrobe-emoji" aria-hidden="true">${acc.emoji}</span>
        <span class="wardrobe-name">${owned ? (equipped ? "✓ ใส่อยู่" : acc.name) : "???"}</span>
      `;
      if (owned) {
        btn.addEventListener("click", () => {
          extraState.equippedAcc = equipped ? "" : acc.id;
          saveExtras();
          syncHomeVisuals();
          renderWardrobe();
          G.playCorrectSfx();
          if (!equipped) G.speak(`ใส่${acc.name} น่ารักมากเลย!`, "th-TH");
        });
      }
      elWardrobeGrid.appendChild(btn);
    });
  }

  function openGacha() {
    elGachaResultBox.hidden = true;
    renderWardrobe();
    G.showScreen("gacha");
    G.speak("ยินดีต้อนรับสู่ตู้สุ่มไข่กาชาปองจ้า ใช้ 5 ดาวหมุนได้เลย!", "th-TH");
  }

  elBtnSpinGacha.addEventListener("click", () => {
    if (gachaBusy) return;
    if (!G.spendStars(GACHA_COST)) {
      G.playWrongSfx();
      G.speak("ดาวยังไม่พอ 5 ดวงนะคนเก่ง ไปเล่นเกมเก็บดาวเพิ่มกันก่อน!", "th-TH");
      return;
    }

    gachaBusy = true;
    elGachaResultBox.hidden = true;
    elGachaMachine.classList.add("shaking");
    elGachaSlot.textContent = "🥚";
    G.playCorrectSfx();

    setTimeout(() => {
      elGachaMachine.classList.remove("shaking");
      const unowned = ACCESSORIES.filter((a) => !extraState.ownedAcc.includes(a.id));
      const pool = unowned.length > 0 ? unowned : ACCESSORIES;
      const prize = G.pickRandom(pool);
      const isNew = !extraState.ownedAcc.includes(prize.id);

      if (isNew) {
        extraState.ownedAcc.push(prize.id);
      }
      extraState.equippedAcc = prize.id;
      saveExtras();
      syncHomeVisuals();
      renderWardrobe();

      elGachaSlot.textContent = prize.emoji;
      elGachaPrizeEmoji.textContent = prize.emoji;
      elGachaPrizeName.textContent = prize.name;
      elGachaPrizeNote.textContent = isNew
        ? "🎉 ของใหม่! ใส่ให้มาสคอตและสัตว์เลี้ยงแล้ว!"
        : "✨ ได้ซ้ำแต่รับโบนัสคืน +2 ⭐ จ้า!";
      if (!isNew) G.addStars(2);

      elGachaResultBox.hidden = false;
      G.playFanfareSfx();
      G.spawnConfetti();
      G.speak(`เย้! ได้รับ ${prize.name} น่ารักมากเลยจ้า!`, "th-TH");
      gachaBusy = false;
    }, 1150);
  });

  // ==========================================
  // 2. Virtual Pet Room
  // ==========================================
  function renderPetRoom() {
    elPetSelector.innerHTML = "";
    PETS.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pet-choice-btn" + (p.id === extraState.petId ? " active" : "");
      btn.innerHTML = `<span aria-hidden="true">${p.emoji}</span><span>${p.name}</span>`;
      btn.addEventListener("click", () => {
        extraState.petId = p.id;
        saveExtras();
        syncHomeVisuals();
        renderPetRoom();
        G.playCorrectSfx();
        G.speak(`สวัสดีจ้า หนูชื่อ${p.name}`, "th-TH");
      });
      elPetSelector.appendChild(btn);
    });

    const pet = PETS.find((p) => p.id === extraState.petId) || PETS[0];
    elPetEmoji.textContent = pet.emoji;
    elPetName.innerHTML = `${pet.name} <span class="pet-lv-tag" id="pet-lv-tag">Lv.${extraState.petLevel}</span>`;
    elPetExpFill.style.width = `${Math.min(100, extraState.petExp)}%`;
    elPetAccOverlay.textContent = getEquippedEmoji();
  }

  function openPetRoom() {
    renderPetRoom();
    elPetMood.textContent = "ป้อนขนมด้วยดาว ⭐ เพื่อช่วยให้สัตว์เลี้ยงโตขึ้นนะ!";
    G.showScreen("pet");
    G.speak("มาป้อนขนมให้สัตว์เลี้ยงคู่ใจกันเถอะ!", "th-TH");
  }

  document.querySelectorAll(".food-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cost = Number(btn.dataset.cost);
      const exp = Number(btn.dataset.exp);
      const food = btn.dataset.food;
      const pet = PETS.find((p) => p.id === extraState.petId) || PETS[0];

      if (!G.spendStars(cost)) {
        G.playWrongSfx();
        elPetMood.textContent = `ต้องใช้ ${cost} ⭐ นะคนเก่ง ไปตอบคำถามเก็บดาวกันก่อน!`;
        G.speak(`ดาวยังไม่พอนะคนเก่ง ไปตอบคำถามเก็บดาวกันก่อน!`, "th-TH");
        return;
      }

      extraState.petExp += exp;
      extraState.qFeed += 1;
      let leveledUp = false;
      while (extraState.petExp >= 100) {
        extraState.petExp -= 100;
        extraState.petLevel += 1;
        leveledUp = true;
      }
      saveExtras();
      syncHomeVisuals();
      renderPetRoom();

      elPetAvatarWrap.classList.remove("happy-jump");
      void elPetAvatarWrap.offsetWidth;
      elPetAvatarWrap.classList.add("happy-jump");

      const r = elPetAvatarWrap.getBoundingClientRect();
      G.burstSparklesAt(r.left + r.width / 2, r.top + r.height / 2);

      if (leveledUp) {
        elPetMood.textContent = `🎉 เย้! ${pet.name} โตขึ้นเป็นเลเวล ${extraState.petLevel} แล้ว!`;
        G.playFanfareSfx();
        G.spawnConfetti();
        G.speak(`เย้! ${pet.name} โตขึ้นเป็นเลเวล ${extraState.petLevel} แล้วจ้า!`, "th-TH");
      } else {
        elPetMood.textContent = `😋 ง่ำๆ กิน${food}อร่อยจังเลย! (${pet.sound})`;
        G.playCorrectSfx();
        G.speak(pet.sound, "th-TH");
      }
    });
  });

  // ==========================================
  // 3A. Memory Match Mini-Game (6 Pairs)
  // ==========================================
  const MEMORY_POOL = [
    { emoji: "🐱", label: "แมว" },
    { emoji: "🐶", label: "หมา" },
    { emoji: "🐰", label: "กระต่าย" },
    { emoji: "🐼", label: "แพนด้า" },
    { emoji: "🦄", label: "ยูนิคอร์น" },
    { emoji: "🍓", label: "สตรอว์เบอร์รี" },
    { emoji: "🍉", label: "แตงโม" },
    { emoji: "🍌", label: "กล้วย" },
    { emoji: "🌈", label: "สายรุ้ง" },
    { emoji: "🚀", label: "จรวด" },
    { emoji: "🎂", label: "เค้ก" },
    { emoji: "🦋", label: "ผีเสื้อ" }
  ];

  let memFlipped = [];
  let memMatched = 0;
  let memLocked = false;

  function startMemoryGame() {
    memFlipped = [];
    memMatched = 0;
    memLocked = false;
    elMemoryPairs.textContent = "0 / 6";
    elMemoryGrid.innerHTML = "";

    const chosen = G.shuffle(MEMORY_POOL).slice(0, 6);
    const deck = G.shuffle([...chosen, ...chosen]);

    deck.forEach((card) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "memory-card";
      btn.innerHTML = `
        <span class="mem-back" aria-hidden="true">🎀</span>
        <span class="mem-front">
          <span class="mem-emoji" aria-hidden="true">${card.emoji}</span>
          <span class="mem-label">${card.label}</span>
        </span>
      `;
      btn.addEventListener("click", () => handleMemoryClick(btn, card));
      elMemoryGrid.appendChild(btn);
    });

    G.showScreen("memory");
    G.speak("มาเปิดการ์ดจับคู่ภาพที่เหมือนกันให้ครบ 6 คู่เลยนะ!", "th-TH");
  }

  function handleMemoryClick(btn, card) {
    if (memLocked || btn.classList.contains("flipped") || btn.classList.contains("matched")) return;

    btn.classList.add("flipped");
    memFlipped.push({ btn, card });

    if (memFlipped.length === 2) {
      memLocked = true;
      const [first, second] = memFlipped;
      if (first.card.label === second.card.label) {
        first.btn.classList.add("matched");
        second.btn.classList.add("matched");
        first.btn.disabled = true;
        second.btn.disabled = true;
        memMatched += 1;
        elMemoryPairs.textContent = `${memMatched} / 6`;
        G.addStars(1);
        extraState.qCorrect += 1;
        saveExtras();
        syncHomeVisuals();

        G.playCorrectSfx();
        const r = second.btn.getBoundingClientRect();
        G.burstSparklesAt(r.left + r.width / 2, r.top + r.height / 2);

        memFlipped = [];
        memLocked = false;

        if (memMatched >= 6) {
          G.speakAndWait(`เก่งมากเลย! จับคู่ครบทุกภาพแล้ว!`, "th-TH", 0.9, 500).then(() => {
            if (!G.screens.memory.hidden) G.finishRound();
          });
        } else {
          G.speak(`เย้! เจอคู่${card.label}แล้ว!`, "th-TH");
        }
      } else {
        G.playWrongSfx();
        setTimeout(() => {
          first.btn.classList.remove("flipped");
          second.btn.classList.remove("flipped");
          memFlipped = [];
          memLocked = false;
        }, 850);
      }
    }
  }

  elBtnMemoryRestart.addEventListener("click", startMemoryGame);

  // ==========================================
  // 3B. Balloon Pop Mini-Game (5 Rounds)
  // ==========================================
  const BALLOON_COLORS = ["#ec4899", "#a855f7", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"];
  const BALLOON_TARGETS = [
    { label: "1", prompt: "จิ้มลูกโป่งเลข 1!", speak: "จิ้มลูกโป่งเลข หนึ่ง เลยจ้า", pool: ["1", "2", "3", "4", "5", "6"] },
    { label: "5", prompt: "จิ้มลูกโป่งเลข 5!", speak: "จิ้มลูกโป่งเลข ห้า เลยจ้า", pool: ["2", "4", "5", "7", "8", "9"] },
    { label: "9", prompt: "จิ้มลูกโป่งเลข 9!", speak: "จิ้มลูกโป่งเลข เก้า เลยจ้า", pool: ["3", "6", "7", "8", "9", "10"] },
    { label: "ก", prompt: "จิ้มลูกโป่ง ก.ไก่!", speak: "จิ้มลูกโป่ง กอ ไก่ เลยจ้า", pool: ["ก", "ข", "ค", "ง", "จ", "ช"] },
    { label: "ช", prompt: "จิ้มลูกโป่ง ช.ช้าง!", speak: "จิ้มลูกโป่ง ชอ ช้าง เลยจ้า", pool: ["ก", "ง", "ช", "ต", "ป", "ม"] },
    { label: "ส", prompt: "จิ้มลูกโป่ง ส.เสือ!", speak: "จิ้มลูกโป่ง สอ เสือ เลยจ้า", pool: ["น", "ป", "ม", "ร", "ล", "ส"] },
    { label: "A", prompt: "จิ้มลูกโป่งตัว A!", speak: "จิ้มลูกโป่งตัว เอ เลยจ้า", pool: ["A", "B", "C", "D", "E", "F"] },
    { label: "M", prompt: "จิ้มลูกโป่งตัว M!", speak: "จิ้มลูกโป่งตัว เอ็ม เลยจ้า", pool: ["H", "K", "L", "M", "N", "P"] },
    { label: "S", prompt: "จิ้มลูกโป่งตัว S!", speak: "จิ้มลูกโป่งตัว เอส เลยจ้า", pool: ["O", "P", "R", "S", "T", "Z"] }
  ];

  let balloonRounds = [];
  let balloonIdx = 0;
  let balloonLocked = false;

  function startBalloonGame() {
    balloonRounds = G.shuffle(BALLOON_TARGETS).slice(0, 5);
    balloonIdx = 0;
    G.showScreen("balloon");
    renderBalloonRound();
  }

  function renderBalloonRound() {
    const q = balloonRounds[balloonIdx];
    if (!q) return;
    balloonLocked = false;

    elBalloonDots.innerHTML = "";
    for (let i = 0; i < balloonRounds.length; i++) {
      const dot = document.createElement("div");
      dot.className = "dot" + (i < balloonIdx ? " done" : i === balloonIdx ? " current" : "");
      dot.textContent = i < balloonIdx ? "⭐" : String(i + 1);
      elBalloonDots.appendChild(dot);
    }

    elBalloonHeading.textContent = `🎈 ${q.prompt}`;
    elBalloonField.innerHTML = "";

    const colors = G.shuffle(BALLOON_COLORS);
    G.shuffle(q.pool).forEach((text, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "balloon-btn";
      btn.style.backgroundColor = colors[i % colors.length];
      btn.textContent = text;
      btn.addEventListener("click", () => handleBalloonPop(btn, text, q));
      elBalloonField.appendChild(btn);
    });

    G.speak(q.speak, "th-TH");
  }

  function handleBalloonPop(btn, text, q) {
    if (balloonLocked) return;
    if (text === q.label) {
      balloonLocked = true;
      btn.classList.add("popped");
      const r = btn.getBoundingClientRect();
      G.burstSparklesAt(r.left + r.width / 2, r.top + r.height / 2);
      G.addStars(1);
      extraState.qCorrect += 1;
      saveExtras();
      syncHomeVisuals();
      G.playCorrectSfx();

      G.speakAndWait("ป๊อป! เก่งมากเลยจ้า!", "th-TH", 0.92, 400).then(() => {
        if (G.screens.balloon.hidden) return;
        balloonIdx += 1;
        if (balloonIdx >= balloonRounds.length) {
          G.finishRound();
        } else {
          renderBalloonRound();
        }
      });
    } else {
      btn.classList.remove("wrong");
      void btn.offsetWidth;
      btn.classList.add("wrong");
      G.playWrongSfx();
      G.speak("ยังไม่ใช่นะ ลองจิ้มลูกอื่นดูสิ!", "th-TH");
    }
  }

  elBtnBalloonSpeak.addEventListener("click", () => {
    const q = balloonRounds[balloonIdx];
    if (q) G.speak(q.speak, "th-TH");
  });

  // ==========================================
  // 4. Daily Quests & Secret Treasure Chest
  // ==========================================
  function renderQuestDialog() {
    const quests = [
      { label: "⭐ ตอบถูกหรือจับคู่ 5 ครั้ง", cur: Math.min(5, extraState.qCorrect), max: 5 },
      { label: "🏆 เล่นผ่านด่าน 2 รอบ", cur: Math.min(2, extraState.qRounds), max: 2 },
      { label: "🐾 ป้อนอาหารสัตว์เลี้ยง 1 ครั้ง", cur: Math.min(1, extraState.qFeed), max: 1 }
    ];

    elQuestList.innerHTML = "";
    quests.forEach((q) => {
      const done = q.cur >= q.max;
      const row = document.createElement("div");
      row.className = "quest-row" + (done ? " done" : "");
      row.innerHTML = `
        <span class="quest-text">${done ? "✅ " : ""}${q.label}</span>
        <span class="quest-prog">${q.cur} / ${q.max}</span>
      `;
      elQuestList.appendChild(row);
    });

    const allDone = quests.every((q) => q.cur >= q.max);
    if (extraState.treasureClaimed) {
      elTreasureIcon.textContent = "✨";
      elBtnOpenTreasure.disabled = true;
      elBtnOpenTreasure.textContent = "✅ เปิดกล่องสมบัติวันนี้ไปแล้ว (+10 ⭐)";
    } else if (allDone) {
      elTreasureIcon.textContent = "🎁";
      elBtnOpenTreasure.disabled = false;
      elBtnOpenTreasure.textContent = "🎉 เปิดกล่องสมบัติลับ รับ +10 ⭐!";
    } else {
      elTreasureIcon.textContent = "🎁";
      elBtnOpenTreasure.disabled = true;
      elBtnOpenTreasure.textContent = "🔒 ทำภารกิจให้ครบ 3 อย่างเพื่อเปิดกล่องสมบัติ";
    }
  }

  elBtnQuests.addEventListener("click", () => {
    renderQuestDialog();
    elQuestDialog.showModal();
  });

  elBtnOpenTreasure.addEventListener("click", () => {
    if (extraState.treasureClaimed) return;
    extraState.treasureClaimed = true;
    saveExtras();
    G.addStars(10);
    syncHomeVisuals();
    renderQuestDialog();
    G.playFanfareSfx();
    G.spawnConfetti();
    G.speak("ว้าว! เปิดกล่องสมบัติลับสำเร็จ น้องโนเบลล์ได้รับโบนัส 10 ดาวเลยจ้า!", "th-TH");
  });

  // Progressive fallback for closedby="any" on quest-dialog
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    elQuestDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e, elQuestDialog);
    });
    elQuestDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e, elQuestDialog)) elQuestDialog.close();
    });
  }

  elQuestDialog.addEventListener("close", () => {
    elQuestDialog.returnValue = "";
  });

  // Home Fun Zone Buttons
  document.getElementById("btn-open-gacha").addEventListener("click", openGacha);
  document.getElementById("btn-open-pet").addEventListener("click", openPetRoom);
  document.getElementById("btn-open-memory").addEventListener("click", startMemoryGame);
  document.getElementById("btn-open-balloon").addEventListener("click", startBalloonGame);

  // Hooks called by game.js
  window.FUN_EXTRAS = {
    onCorrectAnswer() {
      extraState.qCorrect += 1;
      saveExtras();
      syncHomeVisuals();
    },
    onRoundFinished() {
      extraState.qRounds += 1;
      saveExtras();
      syncHomeVisuals();
    }
  };

  loadExtras();
  syncHomeVisuals();
})();
