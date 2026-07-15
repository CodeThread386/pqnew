const CHARACTER_IMAGES = {
  A: "images/characters/stark.svg",
  B: "images/characters/holmes.svg",
  C: "images/characters/hermione.svg",
  D: "images/characters/sparrow.svg",
  E: "images/characters/scott.svg",
  F: "images/characters/katniss.svg",
};

const QUESTIONS = [
  {
    text: "It's Friday night, no plans. What are you actually doing?",
    options: [
      { key: "A", text: "In your workshop building something nobody asked for" },
      { key: "B", text: "Solving a mystery nobody else noticed was even a mystery" },
      { key: "C", text: "Finishing next week's readings early, obviously" },
      { key: "D", text: "Wherever the night takes you, no plan required" },
      { key: "E", text: "Hosting a party literally nobody asked for, but everyone shows up" },
      { key: "F", text: "Alone in the woods, away from literally everyone" },
    ],
  },
  {
    text: "Group project just went sideways. Your move?",
    options: [
      { key: "A", text: "Rebuild the whole thing solo overnight, tell no one" },
      { key: "B", text: "Point out exactly who caused it and how, out loud" },
      { key: "C", text: "Pull out the backup plan you made three weeks ago" },
      { key: "D", text: "Improvise something wild that somehow works" },
      { key: "E", text: "Give an inspiring speech that makes it slightly worse" },
      { key: "F", text: "Quietly take charge and just get it done, no speeches" },
    ],
  },
  {
    text: "Pick a snack for a long night of work",
    options: [
      { key: "A", text: "Expensive coffee, and lots of it" },
      { key: "B", text: "Whatever's fastest — food is a distraction" },
      { key: "C", text: "Something healthy, portioned, pre-planned" },
      { key: "D", text: "Whatever's left in the fridge, plus something you definitely stole" },
      { key: "E", text: "An entire snack platter, \"for the team\"" },
      { key: "F", text: "Something practical you packed yourself, no waste" },
    ],
  },
  {
    text: "Your biggest flaw, according to your friends",
    options: [
      { key: "A", text: "You think you're the smartest person in the room (you usually are)" },
      { key: "B", text: "Zero social filter, tact was never installed" },
      { key: "C", text: "You correct people. Constantly. Even when unasked" },
      { key: "D", text: "You're allergic to consequences" },
      { key: "E", text: "You need people to like you way too much" },
      { key: "F", text: "You'd rather disappear than talk about your feelings" },
    ],
  },
  {
    text: 'Pick a "weapon" for the apocalypse',
    options: [
      { key: "A", text: "A suit of armor you built yourself" },
      { key: "B", text: "A magnifying glass and pure logic" },
      { key: "C", text: "A bag that somehow has everything you'd ever need" },
      { key: "D", text: "A rusty sword and pure improvisation" },
      { key: "E", text: "A megaphone and unearned confidence" },
      { key: "F", text: "A bow. She doesn't miss" },
    ],
  },
  {
    text: "In a real crisis, your first instinct is to…",
    options: [
      { key: "A", text: "Build a solution, explain it later" },
      { key: "B", text: "Figure out exactly what happened, in seconds" },
      { key: "C", text: "Check what the plan/rules say to do" },
      { key: "D", text: "Run toward the chaos, somehow land on your feet" },
      { key: "E", text: "Make sure everyone knows you're \"handling it\"" },
      { key: "F", text: "Protect the people you actually care about, quietly" },
    ],
  },
  {
    text: "Pick the energy you bring to a room",
    options: [
      { key: "A", text: "Genius, a little arrogant, secretly cares more than they show" },
      { key: "B", text: "Brilliant, blunt, forgets other people have feelings" },
      { key: "C", text: "Overprepared, slightly stressed, always right anyway" },
      { key: "D", text: "Chaotic, charming, impossible to predict" },
      { key: "E", text: "Try-hard, awkward, weirdly good in an actual crisis" },
      { key: "F", text: "Quiet, guarded, will absolutely go down swinging for you" },
    ],
  },
  {
    text: "Your dream trip",
    options: [
      { key: "A", text: "Private jet, somewhere with a view and better wifi" },
      { key: "B", text: "Wherever the next unsolved case is" },
      { key: "C", text: "A library. In another country. For research" },
      { key: "D", text: "Nowhere planned — wherever the tide takes you" },
      { key: "E", text: "A work retreat you turn into a personal vacation" },
      { key: "F", text: "Deep in the woods, off the grid, no signal" },
    ],
  },
];

const RESULTS = {
  A: {
    name: "Tony Stark",
    title: "The Genius Billionaire",
    image: CHARACTER_IMAGES.A,
    body: "You solve problems by building your way out of them, usually alone, usually at 3am. You're sharper than most people in the room and you know it — the sarcasm is armor for the fact that you actually care a lot. People assume you don't need help. You do. You just build first, ask later.",
  },
  B: {
    name: "Sherlock Holmes",
    title: "The Master Detective",
    image: CHARACTER_IMAGES.B,
    body: "You notice everything and say what you notice, tact be damned. You'd rather be right than liked, though people around you know your bluntness usually comes from actually paying attention to them. You're happiest with a real problem to chew on.",
  },
  C: {
    name: "Hermione Granger",
    title: "The Prepared Perfectionist",
    image: CHARACTER_IMAGES.C,
    body: "You're the reason group projects don't collapse. You've read the material, made the backup plan, and made a backup for the backup. People lean on you more than they say — and you secretly like being needed, even while complaining about it.",
  },
  D: {
    name: "Captain Jack Sparrow",
    title: "The Chaotic Wildcard",
    image: CHARACTER_IMAGES.D,
    body: "Plans are for people who don't trust themselves to improvise. You walk into chaos and somehow walk out fine, usually with a story nobody believes. You're more strategic than you let on — the chaos is half performance.",
  },
  E: {
    name: "Michael Scott",
    title: "The Lovable Chaos Agent",
    image: CHARACTER_IMAGES.E,
    body: "You want everyone to like you and you try way too hard at it, and somehow it mostly works. You overshare, you misjudge the room constantly — and when something actually goes wrong, you're the one who shows up for people without hesitation.",
  },
  F: {
    name: "Katniss Everdeen",
    title: "The Reluctant Hero",
    image: CHARACTER_IMAGES.F,
    body: "You don't want the spotlight and you'll actively avoid it, but when it matters you're the one who acts while everyone else is still talking. Feelings stay locked down until they really don't — you protect people fiercely and rarely say it out loud.",
  },
};

const TIE_ORDER = ["A", "B", "C", "D", "E", "F"];

const screens = {
  welcome: document.getElementById("screen-welcome"),
  quiz: document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result"),
};

const qLabel = document.getElementById("q-label");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const btnBack = document.getElementById("btn-back");

let currentIndex = 0;
let answers = [];

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  qLabel.textContent = `Q${currentIndex + 1} / ${QUESTIONS.length}`;
  progressBar.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;
  questionText.textContent = q.text;
  optionsList.innerHTML = "";

  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.setAttribute("role", "option");
    btn.innerHTML = `
      <span class="option-key">${opt.key}</span>
      <span class="option-text">${opt.text}</span>
    `;

    if (answers[currentIndex] === opt.key) {
      btn.classList.add("selected");
    }

    btn.addEventListener("click", () => selectAnswer(opt.key, btn));
    optionsList.appendChild(btn);
  });

  btnBack.disabled = currentIndex === 0;
}

function spawnConfetti() {
  const container = document.getElementById("confetti");
  container.innerHTML = "";
  const colors = ["#ff4d88", "#ffd700", "#ffb8d0", "#ff6b9d", "#fff8f2"];

  for (let i = 0; i < 40; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.style.animationDuration = `${2 + Math.random() * 1.5}s`;
    if (Math.random() > 0.5) piece.style.borderRadius = "50%";
    container.appendChild(piece);
  }
}

function selectAnswer(key, btnEl) {
  answers[currentIndex] = key;
  optionsList.querySelectorAll(".option").forEach((o) => o.classList.remove("selected"));
  btnEl.classList.add("selected");

  setTimeout(() => {
    if (currentIndex < QUESTIONS.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      showResult();
    }
  }, 280);
}

function calculateResult() {
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
  answers.forEach((k) => counts[k]++);

  let maxCount = 0;
  TIE_ORDER.forEach((k) => {
    if (counts[k] > maxCount) maxCount = counts[k];
  });

  const winner = TIE_ORDER.find((k) => counts[k] === maxCount);
  return { winner, counts };
}

function showResult() {
  const { winner, counts } = calculateResult();
  const result = RESULTS[winner];

  const portrait = document.getElementById("result-portrait");
  portrait.src = result.image;
  portrait.alt = result.name;

  document.getElementById("result-title").textContent = result.name;
  document.getElementById("result-subtitle").textContent = result.title;
  document.getElementById("result-body").textContent = result.body;

  const breakdown = document.getElementById("score-breakdown");
  breakdown.innerHTML = "";
  TIE_ORDER.forEach((k) => {
    const item = document.createElement("div");
    item.className = "score-item" + (k === winner ? " winner" : "");
    item.innerHTML = `
      <img class="score-avatar" src="${CHARACTER_IMAGES[k]}" alt="${RESULTS[k].name}" />
      <span class="letter">${k}</span>
      ${counts[k]} pick${counts[k] !== 1 ? "s" : ""}
    `;
    breakdown.appendChild(item);
  });

  spawnConfetti();
  showScreen("result");
  window.__lastResult = { winner, result, counts };
}

function resetQuiz() {
  currentIndex = 0;
  answers = [];
  renderQuestion();
  showScreen("quiz");
}

document.getElementById("btn-start").addEventListener("click", resetQuiz);

btnBack.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

document.getElementById("btn-retry").addEventListener("click", () => {
  showScreen("welcome");
});

document.getElementById("btn-share").addEventListener("click", async () => {
  const data = window.__lastResult;
  if (!data) return;

  const text = `I'm ${data.result.name} — ${data.result.title}! ✨ Take the quiz: ${location.href}`;

  try {
    if (navigator.share) {
      await navigator.share({ title: "Which Icon Are You?", text });
    } else {
      await navigator.clipboard.writeText(text);
      const btn = document.getElementById("btn-share");
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = original), 2000);
    }
  } catch {
    /* user cancelled share */
  }
});
