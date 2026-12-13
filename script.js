(function () {
  var starsEl = document.getElementById("stars");
  if (starsEl) {
    starsEl.innerHTML = "";
    for (var i = 0; i < 80; i++) {
      var s = document.createElement("div");
      s.className = "star";
      var size = (Math.random() * 2.5 + 1).toFixed(2);
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.top = (Math.random() * 100).toFixed(2) + "%";
      s.style.left = (Math.random() * 100).toFixed(2) + "%";
      s.style.setProperty("--d", (Math.random() * 3 + 2).toFixed(2) + "s");
      starsEl.appendChild(s);
    }
  }

  var quotesBank = [
    // Cheerful & Joyful Happy Quotes
    { id: 1, category: "Happiness & Joy", smiley: "😄", tags: ["happy", "happiness", "joy", "smile", "cheerful", "excited", "good mood", "yay", "bliss"], text: "Let your smile light up the whole room today—joy looks wonderful on you!", author: "Orbit" },
    { id: 2, category: "Happiness & Joy", smiley: "🌞", tags: ["happy", "happiness", "joy", "bright", "sunny", "positive", "good mood"], text: "Keep your face always toward the sunshine, and let every happy moment dance in your heart.", author: "Walt Whitman" },
    { id: 3, category: "Happiness & Joy", smiley: "🎉", tags: ["happy", "happiness", "joy", "laugh", "smile", "fun", "cheerful"], text: "Sometimes your joy is the source of your smile, and sometimes a bright smile is the spark that makes your whole day sing!", author: "Thich Nhat Hanh" },
    { id: 4, category: "Happiness & Joy", smiley: "🌈", tags: ["happy", "happiness", "joy", "good day", "alive", "excited"], text: "Enjoy the sweetest little sparkles of today—the laughter, the warmth, and the pure delight of being alive!", author: "Robert Brault" },
    { id: 5, category: "Happiness & Joy", smiley: "🥳", tags: ["happy", "happiness", "joy", "celebrate", "smile", "cheerful", "fun"], text: "The most wasted of all days is one without laughter—so laugh big, shine bright, and celebrate this good feeling!", author: "E.E. Cummings" },
    { id: 6, category: "Happiness & Joy", smiley: "🌻", tags: ["happy", "happiness", "joy", "warm", "bright", "positive", "good mood"], text: "Happiness blooms like golden sunflowers when you let yourself soak in every cheerful beat of the moment.", author: "Orbit" },
    { id: 7, category: "Happiness & Joy", smiley: "✨", tags: ["happy", "happiness", "joy", "grateful", "light", "good mood"], text: "Your good mood is pure sunshine—carry that bright, buoyant energy everywhere you go today!", author: "Orbit" },

    // Sad & Healing
    { id: 8, category: "Sad & Healing", smiley: "🌅", tags: ["sad", "dark", "night", "morning", "hope", "cry"], text: "Even the darkest night will end and the sun will rise.", author: "Victor Hugo" },
    { id: 9, category: "Sad & Healing", smiley: "💛", tags: ["sad", "hurt", "pain", "heal", "broken"], text: "The wound is the place where the light enters you.", author: "Rumi" },
    { id: 10, category: "Sad & Healing", smiley: "🌸", tags: ["sad", "time", "pass", "better", "hope"], text: "This too shall pass. Keep holding on softly.", author: "Persian Proverb" },

    // Angry & Frustrated
    { id: 11, category: "Angry & Frustrated", smiley: "🌊", tags: ["angry", "anger", "mad", "frustrated", "irritated", "furious", "upset"], text: "Holding onto anger is like grasping a hot coal with the intent of throwing it at someone else; you are the one who gets burned.", author: "Buddha" },
    { id: 12, category: "Angry & Frustrated", smiley: "🌬️", tags: ["angry", "anger", "mad", "frustrated", "temper", "calm"], text: "For every minute you remain angry, you give up sixty seconds of peace of mind.", author: "Ralph Waldo Emerson" },
    { id: 13, category: "Angry & Frustrated", smiley: "🕊️", tags: ["angry", "anger", "mad", "frustrated", "let go", "calm"], text: "Peace is worth more than winning an argument in your own head.", author: "Orbit" },

    // Motivation
    { id: 14, category: "Motivation", smiley: "🚀", tags: ["motivate", "start", "action", "dream", "goal", "lazy"], text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { id: 15, category: "Motivation", smiley: "🌱", tags: ["small", "daily", "habit", "progress", "goal"], text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },

    // Stress & Anxiety
    { id: 16, category: "Stress & Anxiety", smiley: "🍃", tags: ["stress", "anxious", "anxiety", "worry", "overthink"], text: "You do not have to control every thought. Let the loud ones pass by.", author: "Orbit" },
    { id: 17, category: "Stress & Anxiety", smiley: "🧘", tags: ["stress", "peace", "inner", "calm"], text: "Peace comes from within. Do not seek it without.", author: "Buddha" },

    // Confidence
    { id: 18, category: "Confidence", smiley: "💪", tags: ["confidence", "believe", "doubt", "self", "unsure"], text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { id: 19, category: "Confidence", smiley: "🌟", tags: ["confidence", "capable", "enough", "worthy"], text: "You are enough just as you are right now.", author: "Meghan Markle" },

    // Tired & Burnout
    { id: 20, category: "Tired & Burnout", smiley: "😴", tags: ["tired", "exhausted", "burnout", "sleep", "rest"], text: "Rest is not a reward for finishing everything; it is fuel to keep going.", author: "Orbit" },
    { id: 21, category: "Tired & Burnout", smiley: "🔌", tags: ["tired", "unplug", "break", "pause", "rest"], text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },

    // Growth & Resilience
    { id: 22, category: "Growth & Resilience", smiley: "🥋", tags: ["fail", "failure", "fall", "get up", "resilience"], text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
    { id: 23, category: "Growth & Resilience", smiley: "🧭", tags: ["purpose", "path", "way", "future"], text: "The only way out is through. Keep moving forward.", author: "Robert Frost" }
  ];

  var welcomeWindow = document.getElementById("welcome-window");
  var orbitCenterWindow = document.getElementById("orbit-center-window");
  var quoteShowcase = document.getElementById("quote-showcase");
  var openSmileBtn = document.getElementById("open-smile-btn");

  var orbitForm = document.getElementById("orbit-form");
  var orbitInput = document.getElementById("orbit-input");
  var orbitStatus = document.getElementById("orbit-status");
  var micBtn = document.getElementById("mic-btn");

  var displayQuote = document.getElementById("display-quote");
  var displayAuthor = document.getElementById("display-author");
  var displaySmiley = document.getElementById("display-smiley");

  var anotherQuoteBtn = document.getElementById("another-quote-btn");
  var backToOrbitBtn = document.getElementById("back-to-orbit-btn");

  var activePool = quotesBank;
  var lastShownId = -1;

  // Mild Xylophone & Soft Piano background tune
  var audioCtx = null;
  var tuneStarted = false;

  function playPianoXylophoneNote(freq, duration, volume) {
    if (!audioCtx || audioCtx.state === "closed") return;
    var now = audioCtx.currentTime;

    var pianoOsc = audioCtx.createOscillator();
    var pianoGain = audioCtx.createGain();
    pianoOsc.type = "triangle";
    pianoOsc.frequency.setValueAtTime(freq, now);

    var xyloOsc = audioCtx.createOscillator();
    var xyloGain = audioCtx.createGain();
    xyloOsc.type = "sine";
    xyloOsc.frequency.setValueAtTime(freq * 2, now);

    pianoGain.gain.setValueAtTime(0.0005, now);
    pianoGain.gain.linearRampToValueAtTime(volume, now + 0.025);
    pianoGain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    xyloGain.gain.setValueAtTime(0.0004, now);
    xyloGain.gain.linearRampToValueAtTime(volume * 0.4, now + 0.01);
    xyloGain.gain.exponentialRampToValueAtTime(0.0004, now + duration * 0.45);

    pianoOsc.connect(pianoGain);
    pianoGain.connect(audioCtx.destination);

    xyloOsc.connect(xyloGain);
    xyloGain.connect(audioCtx.destination);

    pianoOsc.start(now);
    pianoOsc.stop(now + duration + 0.05);

    xyloOsc.start(now);
    xyloOsc.stop(now + duration * 0.5 + 0.05);
  }

  function startBackgroundMusic() {
    if (tuneStarted) {
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      return;
    }
    tuneStarted = true;
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    var notes = [
      523.25, 659.25, 783.99, 987.77,
      880.00, 783.99, 659.25, 587.33,
      493.88, 587.33, 659.25, 783.99,
      659.25, 587.33, 523.25, 392.00
    ];
    var step = 0;

    function tick() {
      if (!audioCtx || audioCtx.state === "closed") return;
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      var freq = notes[step % notes.length];
      playPianoXylophoneNote(freq, 1.35, 0.055);
      if (step % 4 === 0) {
        playPianoXylophoneNote(freq / 2, 2.2, 0.04);
      }
      step++;
    }

    tick();
    setInterval(tick, 650);
  }

  window.addEventListener("load", startBackgroundMusic);
  document.addEventListener("click", startBackgroundMusic, { once: true });

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.0;
      utter.pitch = 1.05;
      window.speechSynthesis.speak(utter);
    } catch (err) {}
  }

  function openNext(e) {
    if (e && e.preventDefault) e.preventDefault();
    startBackgroundMusic();
    if (welcomeWindow) welcomeWindow.classList.add("hidden");
    if (quoteShowcase) quoteShowcase.classList.add("hidden");
    if (orbitCenterWindow) orbitCenterWindow.classList.remove("hidden");
    if (orbitStatus) orbitStatus.textContent = "How can I help you? Type or speak your mood.";
    speak("How can I help you?");
  }

  if (openSmileBtn) {
    openSmileBtn.addEventListener("click", openNext);
    openSmileBtn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") openNext(e);
    });
    openSmileBtn.onclick = openNext;
  }

  function matchMood(moodText) {
    var lower = (moodText || "").toLowerCase();

    if (
      lower.indexOf("happy") !== -1 ||
      lower.indexOf("happiness") !== -1 ||
      lower.indexOf("joy") !== -1 ||
      lower.indexOf("cheerful") !== -1 ||
      lower.indexOf("excited") !== -1 ||
      lower.indexOf("good mood") !== -1 ||
      lower.indexOf("smile") !== -1
    ) {
      var happyList = quotesBank.filter(function (q) {
        return q.category === "Happiness & Joy";
      });
      if (happyList.length) return happyList;
    }

    var matches = quotesBank.filter(function (q) {
      return q.tags.some(function (tag) {
        return lower.indexOf(tag) !== -1;
      });
    });

    return matches.length ? matches : quotesBank;
  }

  function renderQuoteFromPool(pool) {
    var list = pool && pool.length ? pool : quotesBank;
    var chosen;
    do {
      chosen = list[Math.floor(Math.random() * list.length)];
    } while (chosen.id === lastShownId && list.length > 1);
    lastShownId = chosen.id;

    if (orbitCenterWindow) orbitCenterWindow.classList.add("hidden");
    if (welcomeWindow) welcomeWindow.classList.add("hidden");
    if (quoteShowcase) quoteShowcase.classList.remove("hidden");

    if (displaySmiley) displaySmiley.textContent = chosen.smiley;
    if (displayQuote) displayQuote.textContent = '"' + chosen.text + '"';
    if (displayAuthor) displayAuthor.textContent = "- " + chosen.author;

    speak(chosen.text + " By " + chosen.author + ".");
  }

  if (orbitForm && orbitInput) {
    orbitForm.addEventListener("submit", function (e) {
      e.preventDefault();
      startBackgroundMusic();
      var val = orbitInput.value.trim();
      if (!val) return;
      activePool = matchMood(val);
      renderQuoteFromPool(activePool);
      orbitInput.value = "";
    });
  }

  if (anotherQuoteBtn) {
    anotherQuoteBtn.addEventListener("click", function () {
      startBackgroundMusic();
      renderQuoteFromPool(activePool);
    });
  }

  if (backToOrbitBtn) {
    backToOrbitBtn.addEventListener("click", openNext);
  }

  var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (micBtn && SpeechRec) {
    var rec = new SpeechRec();
    rec.lang = "en-US";
    micBtn.addEventListener("click", function () {
      startBackgroundMusic();
      micBtn.textContent = "Listening...";
      speak("How can I help you?");
      try { rec.start(); } catch (e) {}
    });
    rec.onresult = function (ev) {
      var heard = ev.results[0][0].transcript;
      if (orbitInput) orbitInput.value = heard;
      activePool = matchMood(heard);
      renderQuoteFromPool(activePool);
    };
    rec.onend = function () {
      micBtn.textContent = "Talk to Orbit";
    };
  }
})();
