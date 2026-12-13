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
    { category: "Happiness & Joy", smiley: "😄", tags: ["happy", "happiness", "joy", "smile", "cheerful", "excited", "good mood"], text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
    { category: "Happiness & Joy", smiley: "🌞", tags: ["happy", "happiness", "joy", "bright", "sunny", "positive"], text: "Keep your face always toward the sunshine and shadows will fall behind you.", author: "Walt Whitman" },
    { category: "Happiness & Joy", smiley: "🎉", tags: ["happy", "happiness", "joy", "laugh", "smile", "fun"], text: "Sometimes your joy is the source of your smile, but sometimes your smile can be the source of your joy.", author: "Thich Nhat Hanh" },
    { category: "Happiness & Joy", smiley: "☀️", tags: ["happy", "happiness", "joy", "bright", "smile"], text: "A genuine smile changes the whole room. Keep yours glowing today.", author: "Orbit" },
    { category: "Sad & Healing", smiley: "🌅", tags: ["sad", "dark", "night", "morning", "hope", "cry"], text: "Even the darkest night will end and the sun will rise.", author: "Victor Hugo" },
    { category: "Sad & Healing", smiley: "💛", tags: ["sad", "hurt", "pain", "heal", "broken"], text: "The wound is the place where the light enters you.", author: "Rumi" },
    { category: "Sad & Healing", smiley: "🌸", tags: ["sad", "time", "pass", "better", "hope"], text: "This too shall pass. Keep holding on softly.", author: "Persian Proverb" },
    { category: "Angry & Frustrated", smiley: "🌊", tags: ["angry", "anger", "mad", "frustrated", "irritated", "furious", "upset"], text: "Holding onto anger is like grasping a hot coal with the intent of throwing it at someone else; you are the one who gets burned.", author: "Buddha" },
    { category: "Angry & Frustrated", smiley: "🌬️", tags: ["angry", "anger", "mad", "frustrated", "temper", "calm"], text: "For every minute you remain angry, you give up sixty seconds of peace of mind.", author: "Ralph Waldo Emerson" },
    { category: "Angry & Frustrated", smiley: "🕊️", tags: ["angry", "anger", "mad", "frustrated", "let go", "calm"], text: "Peace is worth more than winning an argument in your own head.", author: "Orbit" },
    { category: "Motivation", smiley: "🚀", tags: ["motivate", "start", "action", "dream", "goal", "lazy"], text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { category: "Motivation", smiley: "🌱", tags: ["small", "daily", "habit", "progress", "goal"], text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
    { category: "Stress & Anxiety", smiley: "🍃", tags: ["stress", "anxious", "anxiety", "worry", "overthink"], text: "You do not have to control every thought. Let the loud ones pass by.", author: "Orbit" },
    { category: "Stress & Anxiety", smiley: "🧘", tags: ["stress", "peace", "inner", "calm"], text: "Peace comes from within. Do not seek it without.", author: "Buddha" },
    { category: "Confidence", smiley: "💪", tags: ["confidence", "believe", "doubt", "self", "unsure"], text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { category: "Confidence", smiley: "🌟", tags: ["confidence", "capable", "enough", "worthy"], text: "You are enough just as you are right now.", author: "Meghan Markle" },
    { category: "Tired & Burnout", smiley: "😴", tags: ["tired", "exhausted", "burnout", "sleep", "rest"], text: "Rest is not a reward for finishing everything; it is fuel to keep going.", author: "Orbit" },
    { category: "Tired & Burnout", smiley: "🔌", tags: ["tired", "unplug", "break", "pause", "rest"], text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
    { category: "Growth & Resilience", smiley: "🥋", tags: ["fail", "failure", "fall", "get up", "resilience"], text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
    { category: "Growth & Resilience", smiley: "🧭", tags: ["purpose", "path", "way", "future"], text: "The only way out is through. Keep moving forward.", author: "Robert Frost" }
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

  function openNext(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (welcomeWindow) welcomeWindow.classList.add("hidden");
    if (quoteShowcase) quoteShowcase.classList.add("hidden");
    if (orbitCenterWindow) orbitCenterWindow.classList.remove("hidden");
    if (orbitStatus) orbitStatus.textContent = "How can I help you? Type or speak your mood.";
  }

  if (openSmileBtn) {
    openSmileBtn.addEventListener("click", openNext);
    openSmileBtn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") openNext(e);
    });
    openSmileBtn.onclick = openNext;
  }

  function pickQuote(moodText) {
    var lower = (moodText || "").toLowerCase();
    var matches = quotesBank.filter(function (q) {
      return q.tags.some(function (tag) {
        return lower.indexOf(tag) !== -1;
      });
    });
    var pool = matches.length ? matches : quotesBank;
    activePool = pool;
    var chosen = pool[Math.floor(Math.random() * pool.length)];

    if (orbitCenterWindow) orbitCenterWindow.classList.add("hidden");
    if (welcomeWindow) welcomeWindow.classList.add("hidden");
    if (quoteShowcase) quoteShowcase.classList.remove("hidden");

    if (displaySmiley) displaySmiley.textContent = chosen.smiley;
    if (displayQuote) displayQuote.textContent = '"' + chosen.text + '"';
    if (displayAuthor) displayAuthor.textContent = "- " + chosen.author;
  }

  if (orbitForm && orbitInput) {
    orbitForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = orbitInput.value.trim();
      if (!val) return;
      pickQuote(val);
      orbitInput.value = "";
    });
  }

  if (anotherQuoteBtn) {
    anotherQuoteBtn.addEventListener("click", function () {
      var chosen = activePool[Math.floor(Math.random() * activePool.length)];
      if (displaySmiley) displaySmiley.textContent = chosen.smiley;
      if (displayQuote) displayQuote.textContent = '"' + chosen.text + '"';
      if (displayAuthor) displayAuthor.textContent = "- " + chosen.author;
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
      micBtn.textContent = "Listening...";
      try { rec.start(); } catch (e) {}
    });
    rec.onresult = function (ev) {
      var heard = ev.results[0][0].transcript;
      pickQuote(heard);
    };
    rec.onend = function () {
      micBtn.textContent = "Talk to Orbit";
    };
  }
})();
