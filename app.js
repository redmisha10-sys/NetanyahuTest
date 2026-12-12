/* ============================================================
   1. CONFIG — edit everything here
   ============================================================ */
const CONFIG = {

  title: "The Bibi Test",
  subtitle: "How much of a King Bibi are you? Answer honestly. The results are legally non-binding, but emotionally devastating.",
  disclaimer: "The State Council of the Bibi Test has issued this questionnaire under the authority of nobody in particular. It has no scientific basis, no predictive power, and no legal force. Side effects may include spontaneous chanting and a sudden interest in cigars.",

  /* ---------- the 12 images ----------
     Rename these if your files are different.
     Keep 12 if you want the joke to be symbolic. */
  images: [
    "bibi1.png",  "bibi2.png",  "bibi3.png",  "bibi4.png",
    "bibi5.png",  "bibi6.png",  "bibi7.png",  "bibi8.png",
    "bibi9.png",  "bibi10.png", "bibi11.png", "bibi12.png"
  ],

  /* ---------- questions ----------
     Each option adds its `score` to the total.
     Max score for this test: 30 (10 questions × 3). */
  questions: [
    {
      text: "Someone cuts you off in traffic. You:",
      options: [
        { label: "Honk. Like a normal person.",                                              score: 0 },
        { label: "Say 'Netanyahu, please' and hope for the best.",                           score: 1 },
        { label: "Call Bibi. He owes me a favor.",                                           score: 2 },
        { label: "I am Bibi. Traffic does not apply to me.",                                 score: 3 }
      ]
    },
    {
      text: "A billionaire sends you a box of cigars. Your move:",
      options: [
        { label: "Decline politely.",                                                        score: 0 },
        { label: "Accept, but declare them to the tax authority.",                           score: 1 },
        { label: "Accept, and 'accidentally' pass a tax break for his industry.",            score: 2 },
        { label: "Accept. The cigars are metaphorical. The tax break is not.",               score: 3 }
      ]
    },
    {
      text: "You're at a rally. Someone starts chanting 'Bibi, King of Israel!' You:",
      options: [
        { label: "Look around awkwardly.",                                                   score: 0 },
        { label: "Hum along.",                                                               score: 1 },
        { label: "Sing louder than everyone.",                                               score: 2 },
        { label: "Correct them: 'King of Israel, Defender of the Realm, Keeper of the Cigars.'", score: 3 }
      ]
    },
    {
      text: "The judge says your case is collapsing. You:",
      options: [
        { label: "Respect the process.",                                                     score: 0 },
        { label: "Wait for the verdict.",                                                    score: 1 },
        { label: "Hold a press conference demanding the trial end 'immediately.'",           score: 2 },
        { label: "Compare the judge to the Ayatollah. Call the legal system North Korea.",   score: 3 }
      ]
    },
    {
      text: "Your coalition partner threatens to bring down the government. You:",
      options: [
        { label: "Negotiate in good faith.",                                                 score: 0 },
        { label: "Offer him a ministry.",                                                    score: 1 },
        { label: "Offer him two ministries and a settlement.",                               score: 2 },
        { label: "Offer him the Finance Ministry. Nobody survives that job anyway.",         score: 3 }
      ]
    },
    {
      text: "A newspaper publishes a critical op-ed about you. You:",
      options: [
        { label: "Read it carefully.",                                                       score: 0 },
        { label: "Write an angry letter to the editor.",                                     score: 1 },
        { label: "Call the editor. Politely. At 3 a.m.",                                     score: 2 },
        { label: "Buy the newspaper. Then call the editor.",                                 score: 3 }
      ]
    },
    {
      text: "Your wife tells you off at a state dinner. You:",
      options: [
        { label: "Apologize publicly.",                                                      score: 0 },
        { label: "Apologize privately, later.",                                              score: 1 },
        { label: "Smile and wave at the cameras.",                                           score: 2 },
        { label: "Sara runs the palace. I merely live in it.",                               score: 3 }
      ]
    },
    {
      text: "You need to travel abroad. Which country do you visit?",
      options: [
        { label: "Anywhere. I'm a free man.",                                                score: 0 },
        { label: "Somewhere without an arrest warrant.",                                     score: 1 },
        { label: "Somewhere with an arrest warrant that pretends it doesn't.",               score: 2 },
        { label: "Somewhere whose leader owes me a favor and a cigar.",                      score: 3 }
      ]
    },
    {
      text: "A reporter asks you a difficult question. You:",
      options: [
        { label: "Answer it.",                                                               score: 0 },
        { label: "Deflect to the Iranian threat.",                                           score: 1 },
        { label: "Call the reporter a foreign agent.",                                       score: 2 },
        { label: "End the press conference and let the spokesperson deal with it.",          score: 3 }
      ]
    },
    {
      text: "You're asked about judicial reform. You say:",
      options: [
        { label: "It's a delicate balance.",                                                 score: 0 },
        { label: "We need to strengthen the courts.",                                        score: 1 },
        { label: "The courts need strengthening — by me.",                                   score: 2 },
        { label: "I'm not weakening democracy. I'm strengthening it. For me. I mean, for you.", score: 3 }
      ]
    }
  ],

  /* ---------- result bands ----------
     Total possible: 30.
     First matching band wins. */
  results: [
    {
      min: 0, max: 7,
      title: "Concerned Citizen",
      text: "You have no cigars, no coalition, and no one calls you 'King.' You are, however, allowed to vote. Use it wisely — Bibi will not call you back. He is busy. He is always busy."
    },
    {
      min: 8, max: 15,
      title: "Coalition Partner",
      text: "You don't actually run anything, but you can bring the government down at any moment. Enjoy the power. It lasts about nine months. Then you'll be offered a ministry you've never heard of, and a budget crisis you didn't ask for."
    },
    {
      min: 16, max: 22,
      title: "Minister",
      text: "You have a portfolio, a driver, and a very strong opinion about the Supreme Court. You are one scandal away from being a coalition partner again. Bibi is watching. Bibi is always watching. Bibi is, in fact, behind you."
    },
    {
      min: 23, max: 30,
      title: "King Bibi",
      text: "You are the King. The cases are collapsing. The cigars are complimentary. The only thing standing between you and total victory is a Supreme Court you're about to reform. Mazel tov. Now go stand in traffic. You'll love it."
    }
  ],

  /* ---------- random toasts shown on each answer ---------- */
  toasts: [
    "Noted.",
    "Bibi has been informed.",
    "The cigars have been dispatched.",
    "Please wait.",
    "This has been recorded.",
    "Netanyahu please.",
    "Your vote has been counted. Twice.",
    "The coalition is stable. For now.",
    "A spokesperson will respond shortly.",
    "Mazel tov.",
    "Bibi is watching.",
    "Please proceed."
  ]
};

/* ============================================================
   2. STATE
   ============================================================ */
const $ = (sel) => document.querySelector(sel);

const state = { index: 0, score: 0, locked: false };

/* ============================================================
   3. BACKGROUND — 12-image crossfade cycler
   ============================================================ */
const bgLayers = [document.querySelector(".bg-a"), document.querySelector(".bg-b")];
let bgIndex = 0;
let bgActiveLayer = 0; // 0 = .bg-a, 1 = .bg-b

function preloadImages() {
  CONFIG.images.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

function setBackground(index) {
  const next = bgLayers[1 - bgActiveLayer];
  const prev = bgLayers[bgActiveLayer];

  next.style.backgroundImage = `url("${CONFIG.images[index]}")`;
  void next.offsetWidth; // force reflow so the transition runs
  next.classList.add("active");
  prev.classList.remove("active");

  bgActiveLayer = 1 - bgActiveLayer;
}

function initBackground() {
  bgLayers[0].style.backgroundImage = `url("${CONFIG.images[0]}")`;
  bgLayers[0].classList.add("active");
  bgActiveLayer = 0;
  bgIndex = 0;
}

function cycleBackground() {
  bgIndex = (bgIndex + 1) % CONFIG.images.length;
  setBackground(bgIndex);
}

/* ============================================================
   4. TOAST
   ============================================================ */
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1400);
}

/* ============================================================
   5. MUSIC
   ============================================================ */
const music = document.getElementById("bg-music");
const muteBtn = document.getElementById("mute-btn");
let musicStarted = false;

function startMusic() {
  if (musicStarted) return;
  musicStarted = true;

  music.volume = 0;
  const p = music.play();
  if (p) p.catch(() => {});

  let v = 0;
  const fade = setInterval(() => {
    v = Math.min(0.35, v + 0.02);
    music.volume = v;
    if (v >= 0.35) clearInterval(fade);
  }, 100);
}

muteBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play().catch(() => {});
    muteBtn.textContent = "🔊";
  } else {
    music.pause();
    muteBtn.textContent = "🔇";
  }
});

/* ============================================================
   6. ENGINE
   ============================================================ */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => {
    s.classList.toggle("active", s.id === id);
  });
}

function findResult(score) {
  return (
    CONFIG.results.find((r) => score >= r.min && score <= r.max) ||
    CONFIG.results[CONFIG.results.length - 1]
  );
}

function getMaxScore() {
  return CONFIG.questions.reduce((sum, q) => {
    return sum + Math.max(...q.options.map((o) => o.score || 0));
  }, 0);
}

function initStartScreen() {
  $("#test-title").textContent = CONFIG.title;
  $("#test-subtitle").textContent = CONFIG.subtitle;
  $("#test-disclaimer").textContent = CONFIG.disclaimer;
}

function startQuiz() {
  startMusic();
  state.index = 0;
  state.score = 0;
  state.locked = false;

  if (!CONFIG.questions.length) {
    console.warn("No questions configured.");
    return;
  }

  showScreen("screen-quiz");
  renderQuestion();
}

function renderQuestion() {
  const total = CONFIG.questions.length;
  const question = CONFIG.questions[state.index];

  if (!question) {
    renderResult();
    return;
  }

  $("#progress-bar").style.width = `${(state.index / total) * 100}%`;
  $("#counter").textContent = `Question ${state.index + 1} of ${total}`;
  $("#question-text").textContent = question.text;

  const optionsEl = $("#options");
  optionsEl.innerHTML = "";

  question.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.type = "button";
    btn.textContent = option.label;

    btn.addEventListener("click", () => {
      if (state.locked) return;
      state.locked = true;

      state.score += option.score || 0;
      state.index += 1;

      // THE GOOD PART: cycle the background on every answer
      cycleBackground();

      // tiny flavour toast
      const msg = CONFIG.toasts[Math.floor(Math.random() * CONFIG.toasts.length)];
      showToast(msg);

      setTimeout(() => {
        state.locked = false;
        renderQuestion();
      }, 140);
    });

    optionsEl.appendChild(btn);
  });

  const screen = $("#screen-quiz");
  screen.classList.remove("active");
  void screen.offsetWidth;
  screen.classList.add("active");
}

function renderResult() {
  $("#progress-bar").style.width = "100%";

  const result = findResult(state.score);
  const max = getMaxScore();
  const pct = Math.round((state.score / max) * 100);

  $("#result-title").textContent = result.title;
  $("#result-text").textContent = result.text;
  $("#result-score").textContent = `Bibi Level: ${state.score} / ${max} (${pct}%)`;

  showScreen("screen-result");
}

/* ============================================================
   7. CERTIFICATE DOWNLOAD
   ============================================================ */
function downloadCertificate() {
  const result = findResult(state.score);
  const max = getMaxScore();
  const pct = Math.round((state.score / max) * 100);

  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 1000;
  const ctx = canvas.getContext("2d");

  // Background
  ctx.fillStyle = "#161a23";
  ctx.fillRect(0, 0, 800, 1000);

  // Double border
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, 740, 940);
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 46, 708, 908);

  // Header
  ctx.textAlign = "center";
  ctx.fillStyle = "#3b82f6";
  ctx.font = "bold 22px sans-serif";
  ctx.fillText("STATE COUNCIL OF THE BIBI TEST", 400, 120);

  ctx.fillStyle = "#e9ecf3";
  ctx.font = "bold 42px sans-serif";
  ctx.fillText("CERTIFICATE", 400, 200);
  ctx.font = "bold 28px sans-serif";
  ctx.fillText("of Bibi-ness", 400, 250);

  // Divider
  ctx.strokeStyle = "#262c39";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 300);
  ctx.lineTo(650, 300);
  ctx.stroke();

  // Result title
  ctx.fillStyle = "#60a5fa";
  ctx.font = "bold 32px sans-serif";
  wrapText(ctx, result.title, 400, 380, 680, 42);

  // Score
  ctx.fillStyle = "#98a1b3";
  ctx.font = "20px sans-serif";
  ctx.fillText(`Bibi Level: ${state.score} / ${max} (${pct}%)`, 400, 500);

  // Result text
  ctx.fillStyle = "#e9ecf3";
  ctx.font = "18px sans-serif";
  wrapText(ctx, result.text, 400, 560, 660, 28);

  // Seal
  ctx.beginPath();
  ctx.arc(400, 800, 52, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(59,130,246,.15)";
  ctx.fill();
  ctx.strokeStyle = "#3b82f6";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#60a5fa";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("BIBI", 400, 793);
  ctx.fillText("APPROVED", 400, 813);

  // Footer
  ctx.strokeStyle = "#262c39";
  ctx.beginPath();
  ctx.moveTo(150, 880);
  ctx.lineTo(650, 880);
  ctx.stroke();

  ctx.fillStyle = "#6b7385";
  ctx.font = "italic 16px sans-serif";
  ctx.fillText("This certificate has no legal force. Probably.", 400, 920);

  ctx.font = "14px sans-serif";
  ctx.fillText("Signed: Bibi. Countersigned: Sara.", 400, 955);

  // Trigger download
  const link = document.createElement("a");
  link.download = `bibi-${state.score}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let lineY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, lineY);
      line = words[i] + " ";
      lineY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, lineY);
}

/* ============================================================
   8. WIRING
   ============================================================ */
$("#start-btn").addEventListener("click", startQuiz);

$("#restart-btn").addEventListener("click", () => {
  showScreen("screen-start");
  state.index = 0;
  state.score = 0;
  state.locked = false;
  $("#progress-bar").style.width = "0%";
  initBackground(); // reset the image cycler
});

$("#download-btn").addEventListener("click", downloadCertificate);

/* ============================================================
   9. BOOT
   ============================================================ */
preloadImages();
initBackground();
initStartScreen();