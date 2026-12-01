(() => {
  const DATA = window.GAME_DATA;
  const BANK = window.VOCAB_BANK || {};
  const EXTRA = window.EXTRA_WORLDS || {};
  const ROUND_LENGTH = 5;
  const STORAGE_KEY = "k3_fun_learning_nobel_v2";

  // Merge extra worlds, modes, categories, and stickers
  if (EXTRA.extraSubjects) {
    Object.assign(DATA.subjects, EXTRA.extraSubjects);
  }
  if (EXTRA.extraMathModes && DATA.subjects.math) {
    DATA.subjects.math.modes.push(...EXTRA.extraMathModes);
  }
  if (EXTRA.extraEnglishModes && DATA.subjects.english) {
    DATA.subjects.english.modes.push(...EXTRA.extraEnglishModes);
  }
  if (EXTRA.extraEnglishCategories && BANK.englishCategories) {
    Object.assign(BANK.englishCategories, EXTRA.extraEnglishCategories);
  }
  if (EXTRA.extraStickers) {
    DATA.stickers.push(...EXTRA.extraStickers);
  }

  // State
  const state = {
    stars: 0,
    stickers: [],
    soundEnabled: true,
    currentSubject: null,
    currentMode: null,
    questions: [],
    currentIndex: 0,
    locked: false
  };

  // DOM References
  const screens = {
    home: document.getElementById("screen-home"),
    modes: document.getElementById("screen-modes"),
    play: document.getElementById("screen-play"),
    spell: document.getElementById("screen-spell"),
    trace: document.getElementById("screen-trace"),
    celebrate: document.getElementById("screen-celebrate"),
    gacha: document.getElementById("screen-gacha"),
    pet: document.getElementById("screen-pet"),
    memory: document.getElementById("screen-memory"),
    balloon: document.getElementById("screen-balloon")
  };

  const elBtnHome = document.getElementById("btn-home");
  const elBtnStickers = document.getElementById("btn-stickers");
  const elBtnSound = document.getElementById("btn-sound");
  const elSoundIcon = document.getElementById("sound-icon");
  const elStarCount = document.getElementById("star-count");

  const elModesIcon = document.getElementById("modes-icon");
  const elModesHeading = document.getElementById("modes-heading");
  const elModesGrid = document.getElementById("modes-grid");

  const elProgressDots = document.getElementById("progress-dots");
  const elComboPill = document.getElementById("combo-pill");
  const elComboNum = document.getElementById("combo-num");
  const elBtnSpeak = document.getElementById("btn-speak");
  const elQuestionPrompt = document.getElementById("question-prompt");
  const elQuestionVisual = document.getElementById("question-visual");
  const elFeedbackBar = document.getElementById("feedback-bar");
  const elFeedbackMascot = document.getElementById("feedback-mascot");
  const elFeedbackText = document.getElementById("feedback-text");
  const elChoicesGrid = document.getElementById("choices-grid");

  const elCelebratePhoto = document.getElementById("celebrate-photo");
  const elCelebrateSummary = document.getElementById("celebrate-summary");
  const elNewStickerBox = document.getElementById("new-sticker-box");
  const elStickerReveal = document.getElementById("sticker-reveal");
  const elStickerName = document.getElementById("sticker-name");
  const elBtnPlayAgain = document.getElementById("btn-play-again");
  const elBtnBackModes = document.getElementById("btn-back-modes");

  const elStickerDialog = document.getElementById("sticker-dialog");
  const elStickerProgressText = document.getElementById("sticker-progress-text");
  const elStickerAlbumGrid = document.getElementById("sticker-album-grid");
  const elBtnResetProgress = document.getElementById("btn-reset-progress");
  const elConfettiLayer = document.getElementById("confetti-layer");

  // Name Spelling DOM
  const elSpellProgressDots = document.getElementById("spell-progress-dots");
  const elBtnSpellHint = document.getElementById("btn-spell-hint");
  const elSpellHintLabel = document.getElementById("spell-hint-label");
  const elBtnSpellSpeak = document.getElementById("btn-spell-speak");
  const elSpellBadge = document.getElementById("spell-badge");
  const elSpellPrompt = document.getElementById("spell-prompt");
  const elSpellReading = document.getElementById("spell-reading");
  const elSpellSlots = document.getElementById("spell-slots");
  const elSpellFeedbackBar = document.getElementById("spell-feedback-bar");
  const elSpellFeedbackMascot = document.getElementById("spell-feedback-mascot");
  const elSpellFeedbackText = document.getElementById("spell-feedback-text");
  const elSpellTiles = document.getElementById("spell-tiles");

  // Name Tracing DOM
  const elTraceCatTabs = document.getElementById("trace-cat-tabs");
  const elTraceTabs = document.getElementById("trace-tabs");
  const elTraceReading = document.getElementById("trace-reading");
  const elBtnTraceSpeak = document.getElementById("btn-trace-speak");
  const elTraceCanvas = document.getElementById("trace-canvas");
  const elPenColors = document.getElementById("pen-colors");
  const elBtnTraceGuide = document.getElementById("btn-trace-guide");
  const elTraceGuideLabel = document.getElementById("trace-guide-label");
  const elBtnTraceClear = document.getElementById("btn-trace-clear");
  const elBtnTraceDone = document.getElementById("btn-trace-done");

  // Audio Context (Synthesized kid-friendly SFX)
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type = "sine", volume = 0.16) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
    gain.gain.setValueAtTime(volume, ctx.currentTime + startOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + startOffset);
    osc.stop(ctx.currentTime + startOffset + duration);
  }

  function playCorrectSfx() {
    playTone(523.25, 0, 0.14, "triangle", 0.2); // C5
    playTone(659.25, 0.1, 0.14, "triangle", 0.2); // E5
    playTone(783.99, 0.2, 0.26, "triangle", 0.22); // G5
  }

  function playWrongSfx() {
    playTone(280, 0, 0.14, "sine", 0.15);
    playTone(220, 0.12, 0.22, "sine", 0.15);
  }

  function playFanfareSfx() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => playTone(n, i * 0.11, 0.3, "triangle", 0.2));
  }

  // Speech Engine: Use persistent HTML5 <audio> MP3 TTS as primary (works on Google TV / BrowseHere / All devices!)
  // Automatically falls back to browser speechSynthesis if offline.
  const ttsPlayer = document.createElement("audio");
  ttsPlayer.setAttribute("referrerpolicy", "no-referrer");
  ttsPlayer.preload = "auto";
  document.body.appendChild(ttsPlayer);

  let ttsFallbackTimer = null;

  function stopAllSpeech() {
    if (ttsFallbackTimer) {
      clearTimeout(ttsFallbackTimer);
      ttsFallbackTimer = null;
    }
    try {
      ttsPlayer.pause();
      ttsPlayer.onended = null;
      ttsPlayer.onerror = null;
    } catch {
      // ignore
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  function speakNativeFallback(text, lang, rate, onFinish) {
    if (!("speechSynthesis" in window)) {
      if (onFinish) onFinish();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = rate;
      utter.pitch = 1.08;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        if (onFinish) onFinish();
      };
      const t = setTimeout(finish, Math.max(2000, text.length * 160));
      utter.onend = () => {
        clearTimeout(t);
        finish();
      };
      utter.onerror = () => {
        clearTimeout(t);
        finish();
      };
      window.speechSynthesis.speak(utter);
    } catch {
      if (onFinish) onFinish();
    }
  }

  function playAudioTts(text, lang = "th-TH", rate = 0.9, onFinish = null) {
    const tl = lang.toLowerCase().startsWith("en") ? "en" : "th";
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${encodeURIComponent(text)}`;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (ttsFallbackTimer) {
        clearTimeout(ttsFallbackTimer);
        ttsFallbackTimer = null;
      }
      if (onFinish) onFinish();
    };

    ttsFallbackTimer = setTimeout(finish, Math.max(2600, text.length * 170));

    ttsPlayer.onended = finish;
    ttsPlayer.onerror = () => {
      if (ttsFallbackTimer) {
        clearTimeout(ttsFallbackTimer);
        ttsFallbackTimer = null;
      }
      speakNativeFallback(text, lang, rate, finish);
    };

    ttsPlayer.src = url;
    const playPromise = ttsPlayer.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        if (ttsFallbackTimer) {
          clearTimeout(ttsFallbackTimer);
          ttsFallbackTimer = null;
        }
        speakNativeFallback(text, lang, rate, finish);
      });
    }
  }

  function speak(text, lang = "th-TH", rate = 0.9) {
    if (!state.soundEnabled || !text) return;
    stopAllSpeech();
    playAudioTts(text, lang, rate);
  }

  // Wait until speech finishes (with safe fallback) so praise is never cut off!
  function speakAndWait(text, lang = "th-TH", rate = 0.9, extraPauseMs = 450) {
    return new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        setTimeout(resolve, extraPauseMs);
      };

      if (!state.soundEnabled || !text) {
        setTimeout(done, 1100);
        return;
      }

      stopAllSpeech();
      playAudioTts(text, lang, rate, done);
    });
  }

  function speakSequence(items) {
    if (!state.soundEnabled || !items || items.length === 0) return;
    stopAllSpeech();
    const firstLang = items[0].lang || "th-TH";
    const combined = items.map((i) => i.text).join(" ");
    playAudioTts(combined, firstLang, items[0].rate || 0.9);
  }

  // Persistence
  function loadProgress() {
    try {
      localStorage.removeItem("k3_fun_learning_v1");
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed.stars === "number") state.stars = parsed.stars;
      if (Array.isArray(parsed.stickers)) state.stickers = parsed.stickers;
    } catch {
      // ignore corrupted storage
    }
    updateStarDisplay();
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ stars: state.stars, stickers: state.stickers })
      );
    } catch {
      // ignore storage quota errors
    }
  }

  function updateStarDisplay() {
    elStarCount.textContent = String(state.stars);
  }

  // Helpers
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.hidden = key !== name;
    });
    elBtnHome.hidden = name === "home";
  }

  // Question Generators
  function buildNumberChoices(correct, minVal, maxVal) {
    const set = new Set([correct]);
    while (set.size < 4) {
      const candidate = randInt(minVal, maxVal);
      set.add(candidate);
    }
    return shuffle([...set]).map((n) => ({
      label: String(n),
      value: String(n)
    }));
  }

  function generateQuestions(modeId) {
    const list = [];

    if (modeId === "math-count") {
      const usedCounts = new Set();
      for (let i = 0; i < ROUND_LENGTH; i++) {
        let count = randInt(2, 12);
        while (usedCounts.has(count)) count = randInt(1, 15);
        usedCounts.add(count);
        const item = pickRandom(DATA.countEmojis);
        list.push({
          prompt: `มี${item.name}ทั้งหมดกี่อัน?`,
          speech: [{ text: `ช่วยกันนับสิว่า มี${item.name}ทั้งหมดกี่อัน`, lang: "th-TH" }],
          renderVisual: (container) => {
            const grid = document.createElement("div");
            grid.className = "count-grid";
            for (let k = 0; k < count; k++) {
              const span = document.createElement("span");
              span.className = "count-item";
              span.textContent = item.emoji;
              grid.appendChild(span);
            }
            container.appendChild(grid);
          },
          answer: String(count),
          choices: buildNumberChoices(count, Math.max(1, count - 4), Math.min(15, count + 4))
        });
      }
      return list;
    }

    if (modeId === "math-add") {
      for (let i = 0; i < ROUND_LENGTH; i++) {
        const a = randInt(1, 5);
        const b = randInt(1, 5);
        const sum = a + b;
        const item = pickRandom(DATA.countEmojis);
        list.push({
          prompt: `${a} + ${b} เท่ากับเท่าไร?`,
          speech: [{ text: `${a} บวก ${b} เท่ากับเท่าไรเอ่ย`, lang: "th-TH" }],
          renderVisual: (container) => {
            const row = document.createElement("div");
            row.className = "equation-row";
            row.innerHTML = `
              <div class="eq-group">
                <div class="eq-emojis">${item.emoji.repeat(a)}</div>
                <div class="eq-num">${a}</div>
              </div>
              <span class="eq-op">+</span>
              <div class="eq-group">
                <div class="eq-emojis">${item.emoji.repeat(b)}</div>
                <div class="eq-num">${b}</div>
              </div>
              <span class="eq-op">= ?</span>
            `;
            container.appendChild(row);
          },
          answer: String(sum),
          choices: buildNumberChoices(sum, 2, 10)
        });
      }
      return list;
    }

    if (modeId === "math-sub") {
      for (let i = 0; i < ROUND_LENGTH; i++) {
        const a = randInt(3, 9);
        const b = randInt(1, a - 1);
        const diff = a - b;
        const item = pickRandom(DATA.countEmojis);
        list.push({
          prompt: `${a} − ${b} เหลือเท่าไร?`,
          speech: [{ text: `มี${item.name} ${a} อัน เอาออกไป ${b} อัน เหลือกี่อันเอ่ย`, lang: "th-TH" }],
          renderVisual: (container) => {
            const grid = document.createElement("div");
            grid.className = "count-grid";
            for (let k = 0; k < a; k++) {
              const span = document.createElement("span");
              span.className = k >= diff ? "count-item crossed" : "count-item";
              span.textContent = item.emoji;
              grid.appendChild(span);
            }
            const hint = document.createElement("div");
            hint.className = "visual-hint";
            hint.textContent = `${a} − ${b} = ?`;
            container.append(grid, hint);
          },
          answer: String(diff),
          choices: buildNumberChoices(diff, 0, 9)
        });
      }
      return list;
    }

    if (modeId === "math-compare") {
      for (let i = 0; i < ROUND_LENGTH; i++) {
        let a = randInt(1, 10);
        let b = randInt(1, 10);
        while (b === a) b = randInt(1, 10);
        const askGreater = Math.random() < 0.5;
        const ans = askGreater ? Math.max(a, b) : Math.min(a, b);
        const word = askGreater ? "มากกว่า" : "น้อยกว่า";
        list.push({
          prompt: `เลขไหน${word}?`,
          speech: [{ text: `ระหว่าง ${a} กับ ${b} เลขไหน${word}เอ่ย`, lang: "th-TH" }],
          renderVisual: (container) => {
            const row = document.createElement("div");
            row.className = "compare-row";
            row.innerHTML = `
              <div class="compare-box">
                <div class="compare-num">${a}</div>
                <div class="compare-dots">${"🔵".repeat(a)}</div>
              </div>
              <div class="compare-box">
                <div class="compare-num">${b}</div>
                <div class="compare-dots">${"🟢".repeat(b)}</div>
              </div>
            `;
            container.appendChild(row);
          },
          answer: String(ans),
          choices: [
            { label: String(a), value: String(a) },
            { label: String(b), value: String(b) }
          ]
        });
      }
      return list;
    }

    if (modeId === "thai-consonants") {
      const source = BANK.thaiConsonants44 || DATA.thaiConsonants;
      const pool = shuffle(source).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(
          source.filter((c) => c.letter !== target.letter)
        ).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((c) => ({
          label: c.letter,
          value: c.letter
        }));
        return {
          prompt: `ภาพนี้คือพยัญชนะตัวไหน?`,
          speech: [{ text: `${target.speak} คือพยัญชนะตัวไหนเอ่ย`, lang: "th-TH" }],
          renderVisual: (container) => {
            const em = document.createElement("div");
            em.className = "big-emoji";
            em.textContent = target.emoji;
            const hint = document.createElement("div");
            hint.className = "visual-hint";
            hint.textContent = target.word;
            container.append(em, hint);
          },
          answer: target.letter,
          choices
        };
      });
    }

    if (modeId === "thai-words" || modeId.startsWith("thai-cat-")) {
      const catKey = modeId.replace("thai-cat-", "");
      const source =
        (BANK.thaiWordCategories && BANK.thaiWordCategories[catKey]) || DATA.thaiWords;
      const pool = shuffle(source).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(
          source.filter((w) => w.word !== target.word)
        ).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((w) => ({
          label: w.word,
          value: w.word
        }));
        return {
          prompt: `ภาพนี้อ่านว่าอะไรเอ่ย?`,
          speech: [{ text: `คำว่า ${target.speak} เขียนยังไงนะ`, lang: "th-TH" }],
          renderVisual: (container) => {
            const em = document.createElement("div");
            em.className = "big-emoji";
            em.textContent = target.emoji;
            container.appendChild(em);
          },
          answer: target.word,
          choices
        };
      });
    }

    if (modeId === "thai-vowels") {
      const pool = shuffle(DATA.thaiVowels).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(
          DATA.thaiVowels.filter((v) => v.vowel !== target.vowel)
        ).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((v) => ({
          label: v.vowel,
          sub: v.name,
          value: v.vowel
        }));
        return {
          prompt: `คำว่า "${target.example}" ใช้สระอะไร?`,
          speech: [{ text: target.speak, lang: "th-TH" }],
          renderVisual: (container) => {
            const em = document.createElement("div");
            em.className = "big-emoji";
            em.textContent = target.emoji;
            const hint = document.createElement("div");
            hint.className = "visual-hint";
            hint.textContent = target.example;
            container.append(em, hint);
          },
          answer: target.vowel,
          choices
        };
      });
    }

    if (modeId === "en-alphabet") {
      const pool = shuffle(DATA.englishAlphabet).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(
          DATA.englishAlphabet.filter((item) => item.letter !== target.letter)
        ).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((item) => ({
          label: item.letter,
          value: item.letter
        }));
        return {
          prompt: `${target.word} (${target.thai}) ขึ้นต้นด้วยตัวอะไร?`,
          speech: [
            { text: `${target.letter[0]}. ${target.word}`, lang: "en-US", rate: 0.85 }
          ],
          renderVisual: (container) => {
            const em = document.createElement("div");
            em.className = "big-emoji";
            em.textContent = target.emoji;
            const hint = document.createElement("div");
            hint.className = "visual-hint";
            hint.textContent = target.word;
            container.append(em, hint);
          },
          answer: target.letter,
          choices
        };
      });
    }

    if (modeId === "en-animals" || modeId === "en-fruits" || modeId.startsWith("en-cat-")) {
      const catKey = modeId.startsWith("en-cat-")
        ? modeId.replace("en-cat-", "")
        : modeId === "en-animals"
          ? "animals"
          : "food";
      const source =
        (BANK.englishCategories && BANK.englishCategories[catKey]) ||
        (modeId === "en-animals" ? DATA.englishAnimals : DATA.englishFruits);
      const pool = shuffle(source).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(source.filter((item) => item.word !== target.word)).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((item) => ({
          label: item.word,
          sub: item.thai,
          value: item.word
        }));
        return {
          prompt: `ภาษาอังกฤษเรียกว่าอะไรเอ่ย?`,
          speech: [{ text: target.word, lang: "en-US", rate: 0.85 }],
          renderVisual: (container) => {
            const em = document.createElement("div");
            em.className = "big-emoji";
            em.textContent = target.emoji;
            container.appendChild(em);
          },
          answer: target.word,
          choices
        };
      });
    }

    if (modeId === "en-colors") {
      const pool = shuffle(DATA.englishColors).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(
          DATA.englishColors.filter((c) => c.word !== target.word)
        ).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((c) => ({
          label: c.word,
          sub: c.thai,
          value: c.word
        }));
        return {
          prompt: `สีนี้ภาษาอังกฤษเรียกว่าอะไร?`,
          speech: [{ text: target.word, lang: "en-US", rate: 0.85 }],
          renderVisual: (container) => {
            const swatch = document.createElement("div");
            swatch.className = "color-swatch";
            swatch.style.backgroundColor = target.hex;
            swatch.setAttribute("aria-label", target.thai);
            container.appendChild(swatch);
          },
          answer: target.word,
          choices
        };
      });
    }

    // Extra Math: Thai Numerals (๑–๑๐)
    if (modeId === "math-thai-num" && EXTRA.thaiNumerals) {
      const pool = shuffle(EXTRA.thaiNumerals).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(
          EXTRA.thaiNumerals.filter((n) => n.thai !== target.thai)
        ).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((n) => ({
          label: n.thai,
          value: n.thai
        }));
        return {
          prompt: `เลข ${target.arabic} เขียนเป็นเลขไทยยังไงเอ่ย?`,
          speech: [{ text: `เลข ${target.word} เขียนเป็นเลขไทยตัวไหนเอ่ย`, lang: "th-TH" }],
          renderVisual: (container) => {
            const num = document.createElement("div");
            num.className = "big-emoji";
            num.textContent = target.arabic;
            const hint = document.createElement("div");
            hint.className = "visual-hint";
            hint.textContent = target.word;
            container.append(num, hint);
          },
          answer: target.thai,
          choices
        };
      });
    }

    // Extra Math: Missing Number (1–20)
    if (modeId === "math-missing") {
      for (let i = 0; i < ROUND_LENGTH; i++) {
        const start = randInt(1, 16);
        const seq = [start, start + 1, start + 2, start + 3];
        const hideIdx = randInt(1, 3);
        const ans = seq[hideIdx];
        list.push({
          prompt: `เลขที่หายไปคือเลขอะไรเอ่ย?`,
          speech: [{ text: `ช่วยเติมตัวเลขที่หายไปหน่อยนะคนเก่ง`, lang: "th-TH" }],
          renderVisual: (container) => {
            const row = document.createElement("div");
            row.className = "missing-row";
            seq.forEach((n, idx) => {
              const cell = document.createElement("div");
              cell.className = idx === hideIdx ? "missing-cell blank" : "missing-cell";
              cell.textContent = idx === hideIdx ? "?" : String(n);
              row.appendChild(cell);
            });
            container.appendChild(row);
          },
          answer: String(ans),
          choices: buildNumberChoices(ans, Math.max(1, ans - 3), Math.min(20, ans + 3))
        });
      }
      return list;
    }

    // Brain: Shapes
    if (modeId === "brain-shapes" && EXTRA.shapes) {
      const pool = shuffle(EXTRA.shapes).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(
          EXTRA.shapes.filter((s) => s.name !== target.name)
        ).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((s) => ({
          label: s.name,
          sub: s.eng,
          value: s.name
        }));
        return {
          prompt: `รูปทรงนี้เรียกว่าอะไรเอ่ย?`,
          speech: [{ text: `รูปทรงนี้เรียกว่าอะไรเอ่ย`, lang: "th-TH" }],
          renderVisual: (container) => {
            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("viewBox", "0 0 120 120");
            svg.setAttribute("class", "shape-svg");
            svg.innerHTML = target.svg;
            container.appendChild(svg);
          },
          answer: target.name,
          choices
        };
      });
    }

    // Brain: Analog Clock (O'clock)
    if (modeId === "brain-clock") {
      const hours = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, ROUND_LENGTH);
      return hours.map((hr) => {
        const hourAngle = (hr % 12) * 30;
        const choiceNums = buildNumberChoices(hr, 1, 12).map((c) => ({
          label: `${c.label} นาฬิกา`,
          value: String(c.value)
        }));
        return {
          prompt: `นาฬิกาบอกเวลากี่นาฬิกาเอ่ย?`,
          speech: [{ text: `ดูเข็มสั้นสิว่า นาฬิกาบอกเวลากี่นาฬิกาเอ่ย`, lang: "th-TH" }],
          renderVisual: (container) => {
            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("viewBox", "0 0 140 140");
            svg.setAttribute("class", "clock-svg");
            let marks = "";
            for (let m = 1; m <= 12; m++) {
              const rad = ((m * 30 - 90) * Math.PI) / 180;
              const tx = 70 + Math.cos(rad) * 48;
              const ty = 70 + Math.sin(rad) * 48 + 5;
              marks += `<text x="${tx}" y="${ty}" text-anchor="middle" font-size="13" font-weight="700" fill="#2d223c">${m}</text>`;
            }
            svg.innerHTML = `
              <circle cx="70" cy="70" r="64" fill="#ffffff" stroke="#2d223c" stroke-width="5"/>
              <circle cx="70" cy="70" r="58" fill="#fdf4ff"/>
              ${marks}
              <line x1="70" y1="70" x2="70" y2="28" stroke="#9333ea" stroke-width="4" stroke-linecap="round"/>
              <line x1="70" y1="70" x2="70" y2="40" stroke="#ec4899" stroke-width="6.5" stroke-linecap="round" transform="rotate(${hourAngle} 70 70)"/>
              <circle cx="70" cy="70" r="5" fill="#2d223c"/>
            `;
            container.appendChild(svg);
          },
          answer: String(hr),
          choices: choiceNums
        };
      });
    }

    // Brain: Days of the Week & Colors
    if (modeId === "brain-days" && EXTRA.daysOfWeek) {
      const pool = shuffle(EXTRA.daysOfWeek).slice(0, ROUND_LENGTH);
      return pool.map((target) => {
        const distractors = shuffle(
          EXTRA.daysOfWeek.filter((d) => d.day !== target.day)
        ).slice(0, 3);
        const choices = shuffle([target, ...distractors]).map((d) => ({
          label: d.day,
          value: d.day
        }));
        return {
          prompt: `สีประจำวัน "${target.colorName}" คือวันอะไร?`,
          speech: [{ text: `${target.colorName} เป็นสีประจำวันอะไรเอ่ย`, lang: "th-TH" }],
          renderVisual: (container) => {
            const swatch = document.createElement("div");
            swatch.className = "color-swatch";
            swatch.style.backgroundColor = target.hex;
            const hint = document.createElement("div");
            hint.className = "visual-hint";
            hint.textContent = target.colorName;
            container.append(swatch, hint);
          },
          answer: target.day,
          choices
        };
      });
    }

    // Brain: Pattern Logic (IQ)
    if (modeId === "brain-pattern" && EXTRA.patterns) {
      const pool = shuffle(EXTRA.patterns).slice(0, ROUND_LENGTH);
      return pool.map((target) => ({
        prompt: `ภาพต่อไปที่หายไปคืออะไรเอ่ย?`,
        speech: [{ text: `ดูลำดับภาพแล้วทายสิว่า ภาพต่อไปคืออะไรเอ่ย`, lang: "th-TH" }],
        renderVisual: (container) => {
          const row = document.createElement("div");
          row.className = "pattern-row";
          target.seq.forEach((em) => {
            const cell = document.createElement("div");
            cell.className = "pattern-cell";
            cell.textContent = em;
            row.appendChild(cell);
          });
          const blank = document.createElement("div");
          blank.className = "pattern-cell blank";
          blank.textContent = "?";
          row.appendChild(blank);
          container.appendChild(row);
        },
        answer: target.answer,
        choices: shuffle(target.choices).map((c) => ({ label: c, value: c }))
      }));
    }

    // Brain: Odd One Out
    if (modeId === "brain-odd" && EXTRA.oddOneOut) {
      const pool = shuffle(EXTRA.oddOneOut).slice(0, ROUND_LENGTH);
      return pool.map((target) => ({
        prompt: target.prompt,
        speech: [{ text: target.speak, lang: "th-TH" }],
        renderVisual: (container) => {
          const row = document.createElement("div");
          row.className = "pattern-row";
          target.items.forEach((em) => {
            const cell = document.createElement("div");
            cell.className = "pattern-cell";
            cell.textContent = em;
            row.appendChild(cell);
          });
          container.appendChild(row);
        },
        answer: target.answer,
        choices: shuffle(target.items).map((em) => ({ label: em, value: em }))
      }));
    }

    // Brain: Opposites
    if (modeId === "brain-opposites" && EXTRA.opposites) {
      const pool = shuffle(EXTRA.opposites).slice(0, ROUND_LENGTH);
      return pool.map((target) => ({
        prompt: target.prompt,
        speech: [{ text: target.speak, lang: "th-TH" }],
        renderVisual: (container) => {
          const em = document.createElement("div");
          em.className = "big-emoji";
          em.textContent = target.emoji;
          const hint = document.createElement("div");
          hint.className = "visual-hint";
          hint.textContent = target.word;
          container.append(em, hint);
        },
        answer: target.answer,
        choices: shuffle([target.answer, ...target.distractors]).map((w) => ({
          label: w,
          value: w
        }))
      }));
    }

    // Science & Life Skills Worlds
    const sciMap = {
      "sci-animals": EXTRA.scienceAnimals,
      "sci-weather": EXTRA.scienceWeather,
      "sci-habits": EXTRA.scienceHabits,
      "sci-jobs": EXTRA.scienceJobs
    };
    if (sciMap[modeId]) {
      const pool = shuffle(sciMap[modeId]).slice(0, ROUND_LENGTH);
      return pool.map((target) => ({
        prompt: target.prompt,
        speech: [{ text: target.speak, lang: "th-TH" }],
        renderVisual: (container) => {
          const em = document.createElement("div");
          em.className = "big-emoji";
          em.textContent = target.emoji;
          container.appendChild(em);
        },
        answer: target.answer,
        choices: shuffle([target.answer, ...target.distractors]).map((c) => ({
          label: c,
          value: c
        }))
      }));
    }

    return [];
  }

  // Flow
  function openSubject(subjectKey) {
    const subj = DATA.subjects[subjectKey];
    if (!subj) return;
    state.currentSubject = subjectKey;
    elModesIcon.textContent = subj.icon;
    elModesHeading.textContent = subj.title;
    elModesGrid.innerHTML = "";

    subj.modes.forEach((mode) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-card";
      btn.innerHTML = `
        <span class="mode-emoji" aria-hidden="true">${mode.emoji}</span>
        <span class="mode-title">${mode.title}</span>
        <span class="mode-sub">${mode.sub}</span>
      `;
      btn.addEventListener("click", () => startMode(mode.id));
      elModesGrid.appendChild(btn);
    });

    showScreen("modes");
    speak(subj.title, "th-TH");
  }

  function startMode(modeId) {
    state.currentMode = modeId;

    if (modeId === "name-spell-nick") {
      startNameSpelling(DATA.nameSpelling.nickname);
      return;
    }
    if (modeId === "name-spell-full") {
      startNameSpelling(DATA.nameSpelling.fullname);
      return;
    }
    if (modeId === "name-spell-school") {
      startNameSpelling(DATA.nameSpelling.school);
      return;
    }
    if (
      modeId === "name-spell-family" ||
      modeId === "name-spell-classroom" ||
      modeId === "name-spell-animals" ||
      modeId === "name-spell-foodNature"
    ) {
      const catKey = modeId.replace("name-spell-", "");
      const pool = (BANK.spellingCategories && BANK.spellingCategories[catKey]) || DATA.nameSpelling.k3words;
      startNameSpelling(shuffle(pool).slice(0, ROUND_LENGTH));
      return;
    }
    if (modeId === "name-spell-k3") {
      startNameSpelling(shuffle(DATA.nameSpelling.k3words).slice(0, ROUND_LENGTH));
      return;
    }
    if (modeId === "name-trace") {
      openNameTracing();
      return;
    }

    state.questions = generateQuestions(modeId);
    state.currentIndex = 0;
    state.locked = false;
    showScreen("play");
    renderCurrentQuestion();
  }

  function renderProgressDots() {
    elProgressDots.innerHTML = "";
    for (let i = 0; i < ROUND_LENGTH; i++) {
      const dot = document.createElement("div");
      dot.className = "dot";
      if (i < state.currentIndex) {
        dot.classList.add("done");
        dot.textContent = "⭐";
      } else if (i === state.currentIndex) {
        dot.classList.add("current");
        dot.textContent = String(i + 1);
      } else {
        dot.textContent = String(i + 1);
      }
      elProgressDots.appendChild(dot);
    }
  }

  function setFeedback(type, mascot, text) {
    elFeedbackBar.className = "feedback-bar";
    if (type) elFeedbackBar.classList.add(type);
    elFeedbackMascot.textContent = mascot;
    elFeedbackText.textContent = text;
  }

  function renderCurrentQuestion() {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    state.locked = false;
    renderProgressDots();
    elQuestionPrompt.textContent = q.prompt;
    elQuestionVisual.innerHTML = "";
    q.renderVisual(elQuestionVisual);

    setFeedback("", "🎀", "เลือกคำตอบที่ถูกต้องเลยนะ!");

    elChoicesGrid.innerHTML = "";
    q.choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.innerHTML = `<span>${choice.label}</span>${
        choice.sub ? `<span class="choice-sub">${choice.sub}</span>` : ""
      }`;
      btn.addEventListener("click", () => handleChoice(btn, choice.value, q));
      elChoicesGrid.appendChild(btn);
    });

    speakSequence(q.speech);
  }

  let comboStreak = 0;

  function updateComboUI() {
    if (!elComboPill || !elComboNum) return;
    if (comboStreak >= 2) {
      elComboPill.hidden = false;
      elComboNum.textContent = String(comboStreak);
    } else {
      elComboPill.hidden = true;
    }
  }

  function handleChoice(btn, selectedValue, q) {
    if (state.locked) return;

    if (selectedValue === q.answer) {
      state.locked = true;
      // Disable all choice buttons so hover state never washes out the green correct button
      elChoicesGrid.querySelectorAll(".choice-btn").forEach((b) => {
        b.disabled = true;
      });
      btn.classList.add("correct");
      state.stars += 1;
      comboStreak += 1;
      updateComboUI();
      updateStarDisplay();
      saveProgress();
      if (window.FUN_EXTRAS && window.FUN_EXTRAS.onCorrectAnswer) {
        window.FUN_EXTRAS.onCorrectAnswer();
      }

      const praise =
        comboStreak >= 3
          ? `ว้าว! ถูกติดกัน ${comboStreak} ข้อแล้ว เก่งสุดยอด!`
          : pickRandom(DATA.praiseThai);
      setFeedback("is-correct", comboStreak >= 3 ? "🔥" : "🥳", praise);
      playCorrectSfx();
      if (comboStreak >= 3) {
        const r = btn.getBoundingClientRect();
        burstSparklesAt(r.left + r.width / 2, r.top + r.height / 2);
      }

      // Wait for praise speech to completely finish before advancing to the next question!
      speakAndWait(praise, "th-TH", 0.92, 450).then(() => {
        if (screens.play.hidden) return;
        state.currentIndex += 1;
        if (state.currentIndex >= ROUND_LENGTH) {
          finishRound();
        } else {
          renderCurrentQuestion();
        }
      });
    } else {
      comboStreak = 0;
      updateComboUI();
      btn.classList.add("wrong");
      btn.disabled = true;
      const enc = pickRandom(DATA.encourageThai);
      setFeedback("is-wrong", "🤗", enc);
      playWrongSfx();
      speak(enc, "th-TH");
    }
  }

  function spawnConfetti() {
    elConfettiLayer.innerHTML = "";
    const icons = ["💜", "🩷", "🎀", "✨", "⭐", "🌙"];
    for (let i = 0; i < 22; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent = pickRandom(icons);
      piece.style.left = `${randInt(4, 94)}%`;
      piece.style.animationDelay = `${(Math.random() * 0.5).toFixed(2)}s`;
      elConfettiLayer.appendChild(piece);
    }
    setTimeout(() => {
      elConfettiLayer.innerHTML = "";
    }, 2400);
  }

  const celebratePhotos = [
    "assets/nobel-thai.jpg",
    "assets/nobel-cutout.png",
    "assets/nobel-mom.png",
    "assets/nobel-dad.jpg"
  ];

  function burstSparklesAt(x, y) {
    const icons = ["💖", "💜", "✨", "🎀", "⭐", "🩷"];
    for (let i = 0; i < 8; i++) {
      const span = document.createElement("span");
      span.className = "pop-burst-icon";
      span.textContent = pickRandom(icons);
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const dist = 55 + Math.random() * 45;
      span.style.setProperty("--bx", `${Math.cos(angle) * dist}px`);
      span.style.setProperty("--by", `${Math.sin(angle) * dist - 30}px`);
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 1000);
    }
  }

  function finishRound() {
    playFanfareSfx();
    spawnConfetti();
    if (elCelebratePhoto) {
      elCelebratePhoto.src = pickRandom(celebratePhotos);
    }
    if (window.FUN_EXTRAS && window.FUN_EXTRAS.onRoundFinished) {
      window.FUN_EXTRAS.onRoundFinished();
    }

    const lockedStickers = DATA.stickers.filter((s) => !state.stickers.includes(s.id));
    if (lockedStickers.length > 0) {
      const reward = pickRandom(lockedStickers);
      state.stickers.push(reward.id);
      saveProgress();
      elNewStickerBox.hidden = false;
      elStickerReveal.textContent = reward.emoji;
      elStickerName.textContent = reward.name;
      elCelebrateSummary.textContent = `หนูตอบถูกครบ ${ROUND_LENGTH} ข้อ ได้รับดาวเพิ่ม ${ROUND_LENGTH} ดวง!`;
      speak(`เย้ เก่งมากเลย หนูได้รับสติกเกอร์ ${reward.name}`, "th-TH");
    } else {
      elNewStickerBox.hidden = true;
      elCelebrateSummary.textContent = `สุดยอด! หนูสะสมสติกเกอร์ครบทุกดวงแล้ว เก่งมากๆ เลย!`;
      speak("สุดยอดไปเลย หนูเก่งมากๆ เลยจ้า", "th-TH");
    }

    showScreen("celebrate");
  }

  // Sticker Album Dialog
  function renderStickerAlbum() {
    elStickerProgressText.textContent = `สะสมได้ ${state.stickers.length} / ${DATA.stickers.length} ดวง (ดาวทั้งหมด ${state.stars} ดวง)`;
    elStickerAlbumGrid.innerHTML = "";

    DATA.stickers.forEach((sticker) => {
      const unlocked = state.stickers.includes(sticker.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = unlocked ? "album-slot" : "album-slot locked";
      btn.disabled = !unlocked;
      btn.innerHTML = `
        <span class="album-emoji" aria-hidden="true">${sticker.emoji}</span>
        <span class="album-name">${unlocked ? sticker.name : "???"}</span>
      `;
      if (unlocked) {
        btn.addEventListener("click", () => {
          playCorrectSfx();
          speak(sticker.name, "th-TH");
        });
      }
      elStickerAlbumGrid.appendChild(btn);
    });
  }

  function openStickerDialog() {
    renderStickerAlbum();
    elStickerDialog.showModal();
  }

  // Progressive fallback for closedby="any" where not supported (e.g. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    elStickerDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e, elStickerDialog);
    });
    elStickerDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e, elStickerDialog)) {
        elStickerDialog.close();
      }
    });
  }

  elStickerDialog.addEventListener("close", () => {
    elStickerDialog.returnValue = "";
  });

  // Event Listeners
  document.querySelectorAll(".subject-card").forEach((card) => {
    card.addEventListener("click", () => openSubject(card.dataset.subject));
  });

  elBtnHome.addEventListener("click", () => {
    stopAllSpeech();
    showScreen("home");
  });

  elBtnStickers.addEventListener("click", openStickerDialog);

  elBtnSound.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    elSoundIcon.textContent = state.soundEnabled ? "🔊" : "🔇";
    if (!state.soundEnabled) {
      stopAllSpeech();
    } else {
      playCorrectSfx();
      speak("เปิดเสียงแล้วจ้า น้องโนเบลล์", "th-TH");
    }
  });

  elBtnSpeak.addEventListener("click", () => {
    const q = state.questions[state.currentIndex];
    if (q) speakSequence(q.speech);
  });

  elBtnPlayAgain.addEventListener("click", () => {
    if (state.currentMode) startMode(state.currentMode);
  });

  elBtnBackModes.addEventListener("click", () => {
    if (state.currentSubject) openSubject(state.currentSubject);
    else showScreen("home");
  });

  elBtnResetProgress.addEventListener("click", () => {
    if (window.confirm("ต้องการล้างดาวและสติกเกอร์ทั้งหมดเพื่อเริ่มสะสมใหม่ใช่ไหมคะ?")) {
      state.stars = 0;
      state.stickers = [];
      saveProgress();
      updateStarDisplay();
      renderStickerAlbum();
    }
  });

  // ==========================================
  // Name Spelling (Order Letters for Nobel)
  // ==========================================
  const spellState = {
    stages: [],
    stageIndex: 0,
    filledCount: 0,
    showHint: true,
    locked: false
  };

  function setSpellFeedback(type, mascot, text) {
    elSpellFeedbackBar.className = "feedback-bar";
    if (type) elSpellFeedbackBar.classList.add(type);
    elSpellFeedbackMascot.textContent = mascot;
    elSpellFeedbackText.textContent = text;
  }

  function renderSpellProgress() {
    elSpellProgressDots.innerHTML = "";
    spellState.stages.forEach((_, idx) => {
      const dot = document.createElement("div");
      dot.className = "dot";
      if (idx < spellState.stageIndex) {
        dot.classList.add("done");
        dot.textContent = "⭐";
      } else if (idx === spellState.stageIndex) {
        dot.classList.add("current");
        dot.textContent = String(idx + 1);
      } else {
        dot.textContent = String(idx + 1);
      }
      elSpellProgressDots.appendChild(dot);
    });
  }

  function startNameSpelling(stages) {
    spellState.stages = stages;
    spellState.stageIndex = 0;
    spellState.showHint = true;
    elSpellHintLabel.textContent = "ซ่อนตัวช่วย";
    showScreen("spell");
    renderSpellStage();
  }

  function renderSpellStage() {
    const stage = spellState.stages[spellState.stageIndex];
    if (!stage) return;

    spellState.filledCount = 0;
    spellState.locked = false;
    renderSpellProgress();

    elSpellBadge.textContent = stage.label;
    elSpellPrompt.textContent = `เรียงตัวอักษรคำว่า "${stage.fullText}"`;
    elSpellReading.textContent = `อ่านว่า: ${stage.reading}`;
    setSpellFeedback("", "🎀", "แตะตัวอักษรทีละตัวตามลำดับนะคนเก่ง!");

    renderSpellSlots();

    elSpellTiles.innerHTML = "";
    const shuffledParts = shuffle(stage.parts.map((ch, idx) => ({ ch, id: idx })));
    shuffledParts.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "spell-tile";
      btn.textContent = item.ch;
      btn.addEventListener("click", () => handleSpellTileClick(btn, item.ch, stage));
      elSpellTiles.appendChild(btn);
    });

    speak(`มาสะกดคำว่า ${stage.speak} กันนะ`, "th-TH");
  }

  function renderSpellSlots() {
    const stage = spellState.stages[spellState.stageIndex];
    if (!stage) return;
    elSpellSlots.innerHTML = "";
    stage.parts.forEach((ch, idx) => {
      const slot = document.createElement("div");
      slot.className = "spell-slot";
      if (idx < spellState.filledCount) {
        slot.classList.add("filled");
        slot.textContent = ch;
      } else {
        if (idx === spellState.filledCount) slot.classList.add("next-slot");
        if (!spellState.showHint) slot.classList.add("no-hint");
        slot.textContent = ch;
      }
      elSpellSlots.appendChild(slot);
    });
  }

  function handleSpellTileClick(btn, char, stage) {
    if (spellState.locked) return;
    const expected = stage.parts[spellState.filledCount];

    if (char === expected) {
      btn.classList.add("used");
      btn.disabled = true;
      spellState.filledCount += 1;
      renderSpellSlots();
      playCorrectSfx();

      if (spellState.filledCount >= stage.parts.length) {
        spellState.locked = true;
        state.stars += 1;
        updateStarDisplay();
        saveProgress();

        const isLast = spellState.stageIndex >= spellState.stages.length - 1;
        setSpellFeedback("is-correct", "🥳", `เก่งมาก! สะกดคำว่า "${stage.fullText}" ถูกต้องแล้ว!`);
        speakAndWait(`เก่งมากเลย! ${stage.speak}`, "th-TH", 0.9, 500).then(() => {
          if (screens.spell.hidden) return;
          if (isLast) {
            finishRound();
          } else {
            spellState.stageIndex += 1;
            renderSpellStage();
          }
        });
      } else {
        setSpellFeedback("is-correct", "💜", "ถูกต้อง! เลือกตัวต่อไปเลยจ้า");
      }
    } else {
      btn.classList.remove("wrong");
      void btn.offsetWidth;
      btn.classList.add("wrong");
      playWrongSfx();
      const enc = pickRandom(DATA.encourageThai);
      setSpellFeedback("is-wrong", "🤗", enc);
      speak(enc, "th-TH");
    }
  }

  elBtnSpellHint.addEventListener("click", () => {
    spellState.showHint = !spellState.showHint;
    elSpellHintLabel.textContent = spellState.showHint ? "ซ่อนตัวช่วย" : "เปิดตัวช่วย";
    renderSpellSlots();
  });

  elBtnSpellSpeak.addEventListener("click", () => {
    const stage = spellState.stages[spellState.stageIndex];
    if (stage) speak(stage.speak, "th-TH", 0.85);
  });

  // ==========================================
  // Name Tracing Canvas (Categorized Groups)
  // ==========================================
  const tracingGroups = BANK.tracingGroups || [
    { id: "all", label: "🎀 ชื่อหนู", items: DATA.nameTracingItems }
  ];

  const traceState = {
    currentGroup: tracingGroups[0],
    currentItem: tracingGroups[0].items[0],
    color: "#7c3aed",
    showGuide: true,
    drawing: false,
    strokes: [],
    currentStroke: null
  };

  const traceCtx = elTraceCanvas.getContext("2d");

  function openNameTracing() {
    renderTraceCategoryTabs();
    selectTraceGroup(tracingGroups[0]);
    showScreen("trace");
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => redrawTraceCanvas());
    }
  }

  function renderTraceCategoryTabs() {
    elTraceCatTabs.innerHTML = "";
    tracingGroups.forEach((group) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "trace-cat-tab";
      btn.textContent = group.label;
      btn.dataset.id = group.id;
      btn.addEventListener("click", () => selectTraceGroup(group));
      elTraceCatTabs.appendChild(btn);
    });
  }

  function selectTraceGroup(group) {
    traceState.currentGroup = group;
    elTraceCatTabs.querySelectorAll(".trace-cat-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.id === group.id);
    });
    renderTraceTabs();
    selectTraceItem(group.items[0]);
  }

  function renderTraceTabs() {
    elTraceTabs.innerHTML = "";
    traceState.currentGroup.items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "trace-tab";
      btn.setAttribute("role", "tab");
      btn.textContent = item.label;
      btn.dataset.id = item.id;
      btn.addEventListener("click", () => selectTraceItem(item));
      elTraceTabs.appendChild(btn);
    });
  }

  function selectTraceItem(item) {
    traceState.currentItem = item;
    traceState.strokes = [];
    traceState.currentStroke = null;
    elTraceReading.textContent = item.reading;

    elTraceTabs.querySelectorAll(".trace-tab").forEach((tab) => {
      const isActive = tab.dataset.id === item.id;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    redrawTraceCanvas();
    speak(`มาหัดเขียนคำว่า ${item.speak} กันนะ`, "th-TH", 0.88);
  }

  function redrawTraceCanvas() {
    const w = elTraceCanvas.width;
    const h = elTraceCanvas.height;
    traceCtx.clearRect(0, 0, w, h);

    // Soft notebook guidelines
    const lines = traceState.currentItem.lines;
    traceCtx.save();
    traceCtx.strokeStyle = "#f3e8ff";
    traceCtx.lineWidth = 2;
    traceCtx.setLineDash([10, 8]);
    if (lines.length === 1) {
      [h * 0.28, h * 0.74].forEach((y) => {
        traceCtx.beginPath();
        traceCtx.moveTo(24, y);
        traceCtx.lineTo(w - 24, y);
        traceCtx.stroke();
      });
    } else {
      [h * 0.44, h * 0.84].forEach((y) => {
        traceCtx.beginPath();
        traceCtx.moveTo(24, y);
        traceCtx.lineTo(w - 24, y);
        traceCtx.stroke();
      });
    }
    traceCtx.restore();

    // Guide text for tracing (auto-fits width so long words like วัดหนองสะเดา never clip)
    if (traceState.showGuide) {
      traceCtx.save();
      traceCtx.textAlign = "center";
      traceCtx.textBaseline = "middle";
      let fontSize = lines.length === 1 ? 124 : 80;
      const maxWidth = w - 64;

      lines.forEach((lineText) => {
        traceCtx.font = `700 ${fontSize}px "Mali", "Sarabun", sans-serif`;
        const measured = traceCtx.measureText(lineText).width;
        if (measured > maxWidth) {
          fontSize = Math.floor(fontSize * (maxWidth / measured));
        }
      });

      traceCtx.font = `700 ${fontSize}px "Mali", "Sarabun", sans-serif`;

      lines.forEach((lineText, idx) => {
        const y = lines.length === 1 ? h * 0.54 : idx === 0 ? h * 0.30 : h * 0.72;
        // Soft pastel fill
        traceCtx.fillStyle = "rgba(192, 132, 252, 0.22)";
        traceCtx.fillText(lineText, w / 2, y);
        // Dotted outline
        traceCtx.strokeStyle = "rgba(147, 51, 234, 0.48)";
        traceCtx.lineWidth = 3;
        traceCtx.setLineDash([7, 7]);
        traceCtx.strokeText(lineText, w / 2, y);
      });
      traceCtx.restore();
    }

    // User strokes
    traceCtx.save();
    traceCtx.lineCap = "round";
    traceCtx.lineJoin = "round";
    traceState.strokes.forEach((stroke) => {
      if (stroke.points.length < 1) return;
      traceCtx.strokeStyle = stroke.color;
      traceCtx.lineWidth = 14;
      traceCtx.beginPath();
      traceCtx.moveTo(stroke.points[0].x, stroke.points[0].y);
      if (stroke.points.length === 1) {
        traceCtx.lineTo(stroke.points[0].x + 0.1, stroke.points[0].y + 0.1);
      } else {
        for (let i = 1; i < stroke.points.length; i++) {
          traceCtx.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
      }
      traceCtx.stroke();
    });
    traceCtx.restore();
  }

  function getCanvasPoint(e) {
    const rect = elTraceCanvas.getBoundingClientRect();
    const scaleX = elTraceCanvas.width / rect.width;
    const scaleY = elTraceCanvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  }

  elTraceCanvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    elTraceCanvas.setPointerCapture(e.pointerId);
    traceState.drawing = true;
    const pt = getCanvasPoint(e);
    traceState.currentStroke = { color: traceState.color, points: [pt] };
    traceState.strokes.push(traceState.currentStroke);
    redrawTraceCanvas();
  });

  elTraceCanvas.addEventListener("pointermove", (e) => {
    if (!traceState.drawing || !traceState.currentStroke) return;
    e.preventDefault();
    traceState.currentStroke.points.push(getCanvasPoint(e));
    redrawTraceCanvas();
  });

  function stopDrawing() {
    traceState.drawing = false;
    traceState.currentStroke = null;
  }

  elTraceCanvas.addEventListener("pointerup", stopDrawing);
  elTraceCanvas.addEventListener("pointercancel", stopDrawing);

  elPenColors.querySelectorAll(".color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      traceState.color = dot.dataset.color;
      elPenColors.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
    });
  });

  elBtnTraceGuide.addEventListener("click", () => {
    traceState.showGuide = !traceState.showGuide;
    elTraceGuideLabel.textContent = traceState.showGuide ? "ซ่อนเส้นประ" : "แสดงเส้นประ";
    redrawTraceCanvas();
  });

  elBtnTraceClear.addEventListener("click", () => {
    traceState.strokes = [];
    redrawTraceCanvas();
  });

  elBtnTraceSpeak.addEventListener("click", () => {
    speak(traceState.currentItem.speak, "th-TH", 0.85);
  });

  elBtnTraceDone.addEventListener("click", () => {
    if (traceState.strokes.length === 0) {
      speak("ลองลากเส้นเขียนชื่อก่อนนะคนเก่ง", "th-TH");
      return;
    }
    state.stars += 1;
    updateStarDisplay();
    saveProgress();
    playFanfareSfx();
    spawnConfetti();
    speak(`เก่งมากเลยจ้า น้องโนเบลล์เขียนคำว่า ${traceState.currentItem.speak} สวยมาก!`, "th-TH");
  });

  // ==========================================
  // Google TV Remote / D-Pad Keyboard Support
  // ==========================================
  document.addEventListener("keydown", (e) => {
    if (elStickerDialog.open) return;

    if (e.key === "Backspace" || e.key === "Escape") {
      if (!screens.home.hidden) return;
      e.preventDefault();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      if (!screens.play.hidden || !screens.spell.hidden || !screens.trace.hidden || !screens.celebrate.hidden) {
        if (state.currentSubject) openSubject(state.currentSubject);
        else showScreen("home");
      } else {
        showScreen("home");
      }
      return;
    }

    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;

    const focusables = [...document.querySelectorAll("button:not([disabled])")].filter(
      (el) => el.offsetParent !== null && !el.closest("[hidden]")
    );
    if (focusables.length === 0) return;

    e.preventDefault();
    const current = document.activeElement;
    const idx = focusables.indexOf(current);
    if (idx === -1) {
      focusables[0].focus();
      return;
    }

    const curRect = current.getBoundingClientRect();
    const curX = curRect.left + curRect.width / 2;
    const curY = curRect.top + curRect.height / 2;

    let best = null;
    let bestScore = Infinity;

    for (const candidate of focusables) {
      if (candidate === current) continue;
      const r = candidate.getBoundingClientRect();
      const dx = r.left + r.width / 2 - curX;
      const dy = r.top + r.height / 2 - curY;

      if (e.key === "ArrowRight" && dx <= 10) continue;
      if (e.key === "ArrowLeft" && dx >= -10) continue;
      if (e.key === "ArrowDown" && dy <= 10) continue;
      if (e.key === "ArrowUp" && dy >= -10) continue;

      const primary = e.key === "ArrowLeft" || e.key === "ArrowRight" ? Math.abs(dx) : Math.abs(dy);
      const secondary = e.key === "ArrowLeft" || e.key === "ArrowRight" ? Math.abs(dy) : Math.abs(dx);
      const score = primary + secondary * 2.2;
      if (score < bestScore) {
        bestScore = score;
        best = candidate;
      }
    }

    if (best) {
      best.focus();
      best.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });

  // Interactive Cute Photo Effects
  const elBtnHeroNobel = document.getElementById("btn-hero-nobel");
  if (elBtnHeroNobel) {
    elBtnHeroNobel.addEventListener("click", (e) => {
      const r = elBtnHeroNobel.getBoundingClientRect();
      burstSparklesAt(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
      playCorrectSfx();
      speak("สวัสดีจ้า น้องโนเบลล์คนเก่ง มาเล่นเกมกันเถอะ!", "th-TH");
    });
  }

  document.querySelectorAll(".polaroid-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      const r = card.getBoundingClientRect();
      burstSparklesAt(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
      playCorrectSfx();
      const text = card.dataset.speak || "น่ารักมากเลยจ้า";
      speak(text, "th-TH");
    });
  });

  // Expose shared bridge for fun-extras.js (Gacha, Pet Room, Mini-Games, Daily Quests)
  window.NOBEL_GAME = {
    state,
    screens,
    showScreen,
    addStars(n) {
      state.stars += n;
      updateStarDisplay();
      saveProgress();
    },
    spendStars(cost) {
      if (state.stars < cost) return false;
      state.stars -= cost;
      updateStarDisplay();
      saveProgress();
      return true;
    },
    speak,
    speakAndWait,
    stopAllSpeech,
    playCorrectSfx,
    playWrongSfx,
    playFanfareSfx,
    spawnConfetti,
    burstSparklesAt,
    finishRound,
    shuffle,
    pickRandom
  };

  // Init
  loadProgress();
  showScreen("home");
})();
