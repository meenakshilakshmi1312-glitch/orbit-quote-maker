// Twinkling stars
const starsEl = document.getElementById("stars");
for (let i = 0; i < 90; i++) {
  const s = document.createElement("div");
  s.className = "star";
  const size = Math.random() * 2.5 + 1;
  s.style.width = `${size}px`;
  s.style.height = `${size}px`;
  s.style.top = `${Math.random() * 100}%`;
  s.style.left = `${Math.random() * 100}%`;
  s.style.setProperty("--d", `${Math.random() * 3 + 2}s`);
  starsEl.appendChild(s);
}

// 64 Quotes across 8 categories (8 x 8 = 64)
const quotesBank = [
  { id: 1, category: "Motivation", smiley: "🚀", tags: ["motivate", "start", "action", "dream", "goal", "lazy", "procrastinate"], text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { id: 2, category: "Motivation", smiley: "✨", tags: ["impossible", "start", "action", "dream", "goal"], text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { id: 3, category: "Motivation", smiley: "🌱", tags: ["small", "daily", "habit", "progress", "goal"], text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { id: 4, category: "Motivation", smiley: "🌙", tags: ["moon", "stars", "ambition", "dream", "high"], text: "Shoot for the moon. Even if you miss, you'll land among the stars.", author: "Norman Vincent Peale" },
  { id: 5, category: "Motivation", smiley: "⚡", tags: ["action", "now", "today", "start", "procrastinate"], text: "Do not wait for the perfect moment; take the moment and make it perfect.", author: "Zoey Sayward" },
  { id: 6, category: "Motivation", smiley: "🔮", tags: ["future", "create", "build", "plan"], text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { id: 7, category: "Motivation", smiley: "👣", tags: ["step", "journey", "begin", "start"], text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { id: 8, category: "Motivation", smiley: "🔥", tags: ["excuses", "results", "work", "discipline"], text: "Either you run the day or the day runs you.", author: "Jim Rohn" },

  { id: 9, category: "Sad & Healing", smiley: "🌅", tags: ["sad", "dark", "night", "morning", "hope", "cry"], text: "Even the darkest night will end and the sun will rise.", author: "Victor Hugo" },
  { id: 10, category: "Sad & Healing", smiley: "💛", tags: ["sad", "hurt", "pain", "heal", "broken"], text: "The wound is the place where the light enters you.", author: "Rumi" },
  { id: 11, category: "Sad & Healing", smiley: "⭐", tags: ["sad", "lonely", "alone", "darkness", "stars"], text: "Stars can't shine without darkness. Be gentle with yourself today.", author: "D.H. Sidebottom" },
  { id: 12, category: "Sad & Healing", smiley: "💙", tags: ["sad", "temporary", "hard", "cry", "tears"], text: "Tears come from the heart and not from the brain.", author: "Leonardo da Vinci" },
  { id: 13, category: "Sad & Healing", smiley: "🕊️", tags: ["sad", "strong", "suffering", "heal"], text: "Out of suffering have emerged the strongest souls.", author: "Kahlil Gibran" },
  { id: 14, category: "Sad & Healing", smiley: "🌸", tags: ["sad", "time", "pass", "better", "hope"], text: "This too shall pass. Keep holding on softly.", author: "Persian Proverb" },
  { id: 15, category: "Sad & Healing", smiley: "🤗", tags: ["sad", "kind", "self", "care", "gentle"], text: "Be kind to yourself; you are doing the best you can.", author: "Orbit" },
  { id: 16, category: "Sad & Healing", smiley: "🌈", tags: ["sad", "light", "hope", "rain", "storm"], text: "After every storm, the sky clears up a little brighter.", author: "Orbit" },

  { id: 17, category: "Romantic", smiley: "💖", tags: ["love", "romantic", "soul", "together", "heart"], text: "Whatever our souls are made of, yours and mine are the same.", author: "Emily Brontë" },
  { id: 18, category: "Romantic", smiley: "🥰", tags: ["love", "romantic", "sun", "moon", "stars"], text: "You are my sun, my moon, and all my stars.", author: "E.E. Cummings" },
  { id: 19, category: "Romantic", smiley: "💕", tags: ["love", "romantic", "heart", "world"], text: "In all the world, there is no heart for me like yours.", author: "Maya Angelou" },
  { id: 20, category: "Romantic", smiley: "✨", tags: ["love", "romantic", "miss", "close", "distance"], text: "Distance means so little when someone means so much.", author: "Tom McNeal" },
  { id: 21, category: "Romantic", smiley: "😊", tags: ["love", "romantic", "little", "things", "smile"], text: "It's the little everyday moments with you that stay forever.", author: "Orbit" },
  { id: 22, category: "Romantic", smiley: "🏡", tags: ["love", "romantic", "home", "peace", "feel"], text: "You aren't just my favorite person; you feel like home.", author: "Orbit" },
  { id: 23, category: "Romantic", smiley: "🌹", tags: ["love", "romantic", "dream", "awake"], text: "If I had a flower for every time I thought of you, I could walk through my garden forever.", author: "Alfred Tennyson" },
  { id: 24, category: "Romantic", smiley: "🌌", tags: ["love", "romantic", "galaxy", "moon", "forever"], text: "I love you to the moon and back, across every galaxy.", author: "Anonymous" },

  { id: 25, category: "Study & Focus", smiley: "🎯", tags: ["study", "exam", "focus", "distracted", "concentrate"], text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { id: 26, category: "Study & Focus", smiley: "📚", tags: ["study", "exam", "learn", "knowledge", "read"], text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
  { id: 27, category: "Study & Focus", smiley: "⚡", tags: ["study", "exam", "focus", "attention", "one"], text: "Where focus goes, energy flows. Pick one task right now.", author: "Tony Robbins" },
  { id: 28, category: "Study & Focus", smiley: "💡", tags: ["study", "exam", "mistake", "learn", "grow"], text: "Mistakes are proof that you are trying and learning.", author: "Jennifer Lim" },
  { id: 29, category: "Study & Focus", smiley: "📖", tags: ["study", "exam", "page", "chapter", "slow"], text: "Just one topic at a time. Steady steps win exams.", author: "Orbit" },
  { id: 30, category: "Study & Focus", smiley: "🧠", tags: ["study", "exam", "curious", "question", "mind"], text: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
  { id: 31, category: "Study & Focus", smiley: "🏆", tags: ["study", "exam", "practice", "skill"], text: "We are what we repeatedly do. Excellence is a habit.", author: "Will Durant" },
  { id: 32, category: "Study & Focus", smiley: "🔭", tags: ["study", "exam", "focus", "laser", "goal"], text: "Starve your distractions, feed your focus.", author: "Anonymous" },

  { id: 33, category: "Stress & Anxiety", smiley: "🍃", tags: ["stress", "anxious", "anxiety", "worry", "overthink"], text: "You do not have to control every thought. Let the loud ones pass by.", author: "Orbit" },
  { id: 34, category: "Stress & Anxiety", smiley: "🌤️", tags: ["stress", "worry", "future", "fear"], text: "We suffer more often in imagination than in reality.", author: "Seneca" },
  { id: 35, category: "Stress & Anxiety", smiley: "🌬️", tags: ["stress", "breath", "breathe", "calm", "panic"], text: "Take a slow breath in, hold for four seconds, and exhale.", author: "Orbit" },
  { id: 36, category: "Stress & Anxiety", smiley: "🕊️", tags: ["stress", "overthink", "mind", "quiet"], text: "Quiet the mind and the soul will speak.", author: "Ma Jaya Sati Bhagavati" },
  { id: 37, category: "Stress & Anxiety", smiley: "✨", tags: ["stress", "today", "present", "now"], text: "Let go of what you cannot control and focus on this moment.", author: "Orbit" },
  { id: 38, category: "Stress & Anxiety", smiley: "🌿", tags: ["stress", "heavy", "burden", "step"], text: "Set down the heavy bag for five minutes; breathe easy.", author: "Orbit" },
  { id: 39, category: "Stress & Anxiety", smiley: "🧘", tags: ["stress", "peace", "inner", "calm"], text: "Peace comes from within. Do not seek it without.", author: "Buddha" },
  { id: 40, category: "Stress & Anxiety", smiley: "🌌", tags: ["stress", "sky", "look up", "perspective"], text: "Look up at the stars and not down at your feet.", author: "Stephen Hawking" },

  { id: 41, category: "Confidence", smiley: "💪", tags: ["confidence", "believe", "doubt", "self", "unsure"], text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { id: 42, category: "Confidence", smiley: "🦁", tags: ["confidence", "doubt", "scared", "fear", "brave"], text: "Courage is not the absence of fear, but acting despite it.", author: "Mark Twain" },
  { id: 43, category: "Confidence", smiley: "🌟", tags: ["confidence", "capable", "enough", "worthy"], text: "You are enough just as you are right now.", author: "Meghan Markle" },
  { id: 44, category: "Confidence", smiley: "😎", tags: ["confidence", "compare", "others", "own"], text: "Don't compare your behind-the-scenes with everyone else's highlight reel.", author: "Steven Furtick" },
  { id: 45, category: "Confidence", smiley: "🎤", tags: ["confidence", "voice", "speak", "bold"], text: "Your voice matters. Speak up with confidence.", author: "Orbit" },
  { id: 46, category: "Confidence", smiley: "✨", tags: ["confidence", "can", "try", "win"], text: "Whether you think you can or think you can't, you're right.", author: "Henry Ford" },
  { id: 47, category: "Confidence", smiley: "⭐", tags: ["confidence", "shine", "bright", "star"], text: "You were born to stand out, not to blend into the noise.", author: "Orbit" },
  { id: 48, category: "Confidence", smiley: "🧭", tags: ["confidence", "trust", "gut", "instinct"], text: "Trust your instincts; you know more than you think.", author: "Orbit" },

  { id: 49, category: "Tired & Burnout", smiley: "😴", tags: ["tired", "exhausted", "burnout", "sleep", "rest"], text: "Rest is not a reward for finishing everything; it is fuel to keep going.", author: "Orbit" },
  { id: 50, category: "Tired & Burnout", smiley: "🔌", tags: ["tired", "unplug", "break", "pause", "rest"], text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
  { id: 51, category: "Tired & Burnout", smiley: "🔋", tags: ["tired", "drained", "energy", "recharge"], text: "Even batteries need time to recharge before powering up again.", author: "Orbit" },
  { id: 52, category: "Tired & Burnout", smiley: "🐢", tags: ["tired", "slow", "pace", "rest"], text: "There is more to life than increasing its speed.", author: "Mahatma Gandhi" },
  { id: 53, category: "Tired & Burnout", smiley: "🌙", tags: ["tired", "burnout", "guilt", "rest"], text: "Taking a break today is not giving up—it is resetting.", author: "Orbit" },
  { id: 54, category: "Tired & Burnout", smiley: "💤", tags: ["tired", "night", "calm"], text: "Let the night quiet your mind so tomorrow greets you fresh.", author: "Orbit" },
  { id: 55, category: "Tired & Burnout", smiley: "🤍", tags: ["tired", "weak", "drain", "support"], text: "It is okay to pause when you feel worn out.", author: "Orbit" },
  { id: 56, category: "Tired & Burnout", smiley: "☀️", tags: ["tired", "energy", "morning", "new day"], text: "A fresh morning brings fresh energy—rest well.", author: "Orbit" },

  { id: 57, category: "Growth & Resilience", smiley: "🥋", tags: ["fail", "failure", "fall", "get up", "resilience"], text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
  { id: 58, category: "Growth & Resilience", smiley: "🔁", tags: ["fail", "learn", "grow", "mistake"], text: "Failure is simply the opportunity to begin again, this time more intelligently.", author: "Henry Ford" },
  { id: 59, category: "Growth & Resilience", smiley: "🌱", tags: ["change", "grow", "new", "adapt"], text: "Growth begins at the end of your comfort zone.", author: "Neale Donald Walsch" },
  { id: 60, category: "Growth & Resilience", smiley: "⏳", tags: ["keep going", "persist", "never give up", "fight"], text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { id: 61, category: "Growth & Resilience", smiley: "🛡️", tags: ["storm", "strong", "endure", "survive"], text: "You have survived 100% of your hardest days so far.", author: "Orbit" },
  { id: 62, category: "Growth & Resilience", smiley: "🍂", tags: ["change", "seasons", "grow", "time"], text: "Just like seasons shift, your chapter is shifting toward growth.", author: "Orbit" },
  { id: 63, category: "Growth & Resilience", smiley: "🍎", tags: ["patience", "wait", "grow", "seed"], text: "Patience is bitter, but its fruit is sweet.", author: "Jean-Jacques Rousseau" },
  { id: 64, category: "Growth & Resilience", smiley: "🧭", tags: ["purpose", "path", "way", "future"], text: "The only way out is through—keep moving forward.", author: "Robert Frost" }
];

const welcomeWindow = document.getElementById("welcome-window");
const orbitCenterWindow = document.getElementById("orbit-center-window");
const quoteShowcase = document.getElementById("quote-showcase");
const openSmileBtn = document.getElementById("open-smile-btn");

const micBtn = document.getElementById("mic-btn");
const orbitForm = document.getElementById("orbit-form");
const orbitInput = document.getElementById("orbit-input");
const orbitStatus = document.getElementById("orbit-status");

const displayQuote = document.getElementById("display-quote");
const displayAuthor = document.getElementById("display-author");
const displaySmiley = document.getElementById("display-smiley");

let activePool = quotesBank;
let lastShownId = -1;

// Mild Xylophone & Soft Piano background tune
let audioCtx = null;
let tuneStarted = false;

function playPluckNote(freq, duration = 1.2, volume = 0.055) {
  if (!audioCtx || audioCtx.state === "closed") return;
  const now = audioCtx.currentTime;

  // Fundamental tone (soft piano/marimba body)
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, now);

  // Gentle xylophone overtone
  const overtone = audioCtx.createOscillator();
  const overtoneGain = audioCtx.createGain();
  overtone.type = "sine";
  overtone.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0005, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

  overtoneGain.gain.setValueAtTime(0.0003, now);
  overtoneGain.gain.linearRampToValueAtTime(volume * 0.35, now + 0.012);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0004, now + duration * 0.45);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  overtone.connect(overtoneGain);
  overtoneGain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.05);

  overtone.start(now);
  overtone.stop(now + duration * 0.5 + 0.05);
}

function playBackgroundTune() {
  if (tuneStarted) {
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return;
  }
  tuneStarted = true;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  // Gentle melody pattern (C5, E5, G5, B5, A5, G5, E5, D5)
  const melody = [
    523.25, 659.25, 783.99, 987.77,
    880.00, 783.99, 659.25, 587.33,
    493.88, 587.33, 659.25, 783.99,
    659.25, 587.33, 523.25, 392.00
  ];
  let step = 0;

  function triggerStep() {
    if (!audioCtx || audioCtx.state === "closed") return;
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const note = melody[step % melody.length];
    playPluckNote(note, 1.35, 0.055);

    // Soft low piano root every 4th note
    if (step % 4 === 0) {
      playPluckNote(note / 2, 2.2, 0.04);
    }
    step++;
  }

  triggerStep();
  setInterval(triggerStep, 650);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 1.0;
  utter.pitch = 1.05;
  window.speechSynthesis.speak(utter);
}

window.addEventListener("load", () => {
  playBackgroundTune();
});
document.addEventListener("click", () => playBackgroundTune());

// Stage 1 -> Stage 2
openSmileBtn.addEventListener("click", () => {
  playBackgroundTune();
  welcomeWindow.classList.add("hidden");
  orbitCenterWindow.classList.remove("hidden");
  orbitStatus.textContent = "Orbit is listening...";
  speak("How can I help you?");
});

function matchProblem(problem) {
  const lower = problem.toLowerCase();
  const words = lower.split(/[^a-z0-9]+/).filter(Boolean);

  const scored = quotesBank
    .map((q) => {
      let score = 0;
      q.tags.forEach((t) => {
        if (lower.includes(t)) score += 3;
        if (words.includes(t)) score += 2;
      });
      if (lower.includes(q.category.toLowerCase())) score += 4;
      return { q, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    const bestCat = scored[0].q.category;
    return quotesBank.filter((q) => q.category === bestCat);
  }
  return quotesBank;
}

function showQuoteInCenter(pool) {
  const list = pool && pool.length ? pool : quotesBank;
  let chosen;
  do {
    chosen = list[Math.floor(Math.random() * list.length)];
  } while (chosen.id === lastShownId && list.length > 1);
  lastShownId = chosen.id;

  orbitCenterWindow.classList.add("hidden");
  quoteShowcase.classList.remove("hidden");

  displayQuote.textContent = `"${chosen.text}"`;
  displayAuthor.textContent = `— ${chosen.author}`;
  displaySmiley.textContent = chosen.smiley.trim() || "😊";

  speak(`${chosen.text} By ${chosen.author}.`);
}

function handleProblemInput(text) {
  const clean = text.trim();
  if (!clean) return;
  activePool = matchProblem(clean);
  showQuoteInCenter(activePool);
}

orbitForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleProblemInput(orbitInput.value);
  orbitInput.value = "";
});

// Voice input (like Siri)
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRec) {
  const rec = new SpeechRec();
  rec.lang = "en-US";

  micBtn.addEventListener("click", () => {
    playBackgroundTune();
    micBtn.classList.add("listening");
    micBtn.textContent = "🎙️ Listening...";
    orbitStatus.textContent = "How can I help you? Speak your problem...";
    speak("How can I help you?");
    try {
      rec.start();
    } catch (err) {
      // Ignore if recognition is already running
    }
  });

  rec.onresult = (ev) => {
    const heard = ev.results[0][0].transcript;
    orbitInput.value = heard;
    handleProblemInput(heard);
  };

  rec.onerror = () => {
    micBtn.classList.remove("listening");
    micBtn.textContent = "🎤 Talk to Orbit";
    orbitStatus.textContent = "Couldn't hear clearly—try again or type below.";
  };

  rec.onend = () => {
    micBtn.classList.remove("listening");
    micBtn.textContent = "🎤 Talk to Orbit";
  };
} else {
  micBtn.addEventListener("click", () => {
    orbitStatus.textContent = "Mic isn't supported here—please type your problem below!";
  });
}

// Stage 3 Controls
document.getElementById("another-quote-btn").addEventListener("click", () => {
  showQuoteInCenter(activePool);
});

document.getElementById("back-to-orbit-btn").addEventListener("click", () => {
  quoteShowcase.classList.add("hidden");
  orbitCenterWindow.classList.remove("hidden");
  orbitStatus.textContent = "";
  speak("How can I help you?");
});
