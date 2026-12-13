(function () {
  var starsEl = document.getElementById("stars");
  if (starsEl) {
    for (var i = 0; i < 85; i++) {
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
    { id: 1, category: "Happiness & Joy", smiley: "😄", tags: ["happy", "happiness", "joy", "smile", "cheerful", "excited", "good mood"], text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
    { id: 2, category: "Happiness & Joy", smiley: "🌞", tags: ["happy", "happiness", "joy", "bright", "sunny", "positive"], text: "Keep your face always toward the sunshine and shadows will fall behind you.", author: "Walt Whitman" },
    { id: 3, category: "Happiness & Joy", smiley: "🎉", tags: ["happy", "happiness", "joy", "laugh", "smile", "fun"], text: "Sometimes your joy is the source of your smile, but sometimes your smile can be the source of your joy.", author: "Thich Nhat Hanh" },
    { id: 4, category: "Happiness & Joy", smiley: "✨", tags: ["happy", "happiness", "joy", "grateful", "light"], text: "Joy is the simplest form of gratitude.", author: "Karl Barth" },
    { id: 5, category: "Happiness & Joy", smiley: "🌈", tags: ["happy", "happiness", "joy", "good day", "alive"], text: "Enjoy the little things, for one day you may look back and realize they were the big things.", author: "Robert Brault" },
    { id: 6, category: "Happiness & Joy", smiley: "☀️", tags: ["happy", "happiness", "joy", "bright", "smile"], text: "A genuine smile changes the whole room. Keep yours glowing today.", author: "Orbit" },

    { id: 7, category: "Sad & Healing", smiley: "🌅", tags: ["sad", "dark", "night", "morning", "hope", "cry"], text: "Even the darkest night will end and the sun will rise.", author: "Victor Hugo" },
    { id: 8, category: "Sad & Healing", smiley: "💛", tags: ["sad", "hurt", "pain", "heal", "broken"], text: "The wound is the place where the light enters you.", author: "Rumi" },
    { id: 9, category: "Sad & Healing", smiley: "⭐", tags: ["sad", "lonely", "alone", "darkness", "stars"], text: "Stars can't shine without darkness. Be gentle with yourself today.", author: "D.H. Sidebottom" },
    { id: 10, category: "Sad & Healing", smiley: "🌸", tags: ["sad", "time", "pass", "better", "hope"], text: "This too shall pass. Keep holding on softly.", author: "Persian Proverb" },
    { id: 11, category: "Sad & Healing", smiley: "🤗", tags: ["sad", "kind", "self", "care", "gentle"], text: "Be kind to yourself; you are doing the best you can.", author: "Orbit" },

    { id: 12, category: "Angry & Frustrated", smiley: "🌊", tags: ["angry", "anger", "mad", "frustrated", "irritated", "furious", "upset"], text: "Holding onto anger is like grasping a hot coal with the intent of throwing it at someone else; you are the one who gets burned.", author: "Buddha" },
    { id: 13, category: "Angry & Frustrated", smiley: "🌬️", tags: ["angry", "anger", "mad", "frustrated", "temper", "calm"], text: "For every minute you remain angry, you give up sixty seconds of peace of mind.", author: "Ralph Waldo Emerson" },
    { id: 14, category: "Angry & Frustrated", smiley: "🍃", tags: ["angry", "anger", "mad", "frustrated", "irritated", "breathe"], text: "You don't have to react immediately to every spark. Cooling down gives you back your power.", author: "Orbit" },
    { id: 15, category: "Angry & Frustrated", smiley: "🕊️", tags: ["angry", "anger", "mad", "frustrated", "let go", "calm"], text: "Peace is worth more than winning an argument in your own head.", author: "Orbit" },

    { id: 16, category: "Motivation", smiley: "🚀", tags: ["motivate", "start", "action", "dream", "goal", "lazy"], text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { id: 17, category: "Motivation", smiley: "✨", tags: ["impossible", "start", "action", "dream", "goal"], text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { id: 18, category: "Motivation", smiley: "🌱", tags: ["small", "daily", "habit", "progress", "goal"], text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
    { id: 19, category: "Motivation", smiley: "👣", tags: ["step", "journey", "begin", "start"], text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },

    { id: 20, category: "Stress & Anxiety", smiley: "🍃", tags: ["stress", "anxious", "anxiety", "worry", "overthink"], text: "You do not have to control every thought. Let the loud ones pass by.", author: "Orbit" },
    { id: 21, category: "Stress & Anxiety", smiley: "🌬️", tags: ["stress", "breath", "breathe", "calm", "panic"], text: "Take a slow breath in, hold for four seconds, and exhale.", author: "Orbit" },
    { id: 22, category: "Stress & Anxiety", smiley: "🧘", tags: ["stress", "peace", "inner", "calm"], text: "Peace comes from within. Do not seek it without.", author: "Buddha" },

    { id: 23, category: "Confidence", smiley: "💪", tags: ["confidence", "believe", "doubt", "self", "unsure"], text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { id: 24, category: "Confidence", smiley: "🦁", tags: ["confidence", "doubt", "scared", "fear", "brave"], text: "Courage is not the absence of fear, but acting despite it.", author: "Mark Twain" },
    { id: 25, category: "Confidence", smiley: "🌟", tags: ["confidence", "capable", "enough", "worthy"], text: "You are enough just as you are right now.", author: "Meghan Markle" },

    { id: 26, category: "Tired & Burnout", smiley: "😴", tags: ["tired", "exhausted", "burnout", "sleep", "rest"], text: "Rest is not a reward for finishing everything; it is fuel to keep going.", author: "Orbit" },
    { id: 27, category: "Tired & Burnout", smiley: "🔌", tags: ["tired", "unplug", "break", "pause", "rest"], text: "Almost everything will work again if you unplug it for a few minutes, including you.", author: "Anne Lamott" },
    { id: 28, category: "Tired & Burnout", smiley: "🔋", tags: ["tired", "drained", "energy", "recharge"], text: "Even batteries need time to recharge before powering up again.", author: "Orbit" },

    { id: 29, category: "Growth & Resilience", smiley: "🥋", tags: ["fail", "failure", "fall", "get up", "resilience"], text: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
    { id: 30, category: "Growth & Resilience", smiley: "🔁", tags: ["fail", "learn", "grow", "mistake"], text: "Failure is simply the opportunity to begin again, this time more intelligently.", author: "Henry Ford" },
    { id: 31, category: "Growth & Resilience", smiley: "🧭", tags: ["purpose", "path", "way", "future"], text: "The only way out is through. Keep moving forward.", author: "Robert Frost" }
  ];

  var welcomeWindow = document.getElementById("welcome-window");
  var orbitCenterWindow = document.getElementById("orbit-center-window");
  var quoteShowcase = document.getElementById("quote-showcase");
  var openSmileBtn = document.getElementById("open-smile-btn");

  var micBtn = document.getElementById("mic-btn");
  var orbitForm = document.getElementById("orbit-form");
  var orbitInput = document.getElementById("orbit-input");
  var orbitStatus = document.getElementById("orbit-status");

  var displayQuote = document.getElementById("display-quote");
  var displayAuthor = document.getElementById("display-author");
  var displaySmiley = document.getElementById("display-smiley");

  var anotherQuoteBtn = document.getElementById("another-quote-btn");
  var backToOrbitBtn = document.getElementById("back-to-orbit-btn");

  var activePool = quotesBank;
  var lastShownId = -1;

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.0;
      utter.pitch = 1.05;
      window.speechSynthesis.speak(utter);
    } catch (err) {
      // Ignore if blocked by browser
    }
  }

  function openOrbitWindow(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (welcomeWindow) welcomeWindow.classList.add("hidden");
    if (quoteShowcase) quoteShowcase.classList.add("hidden");
    if (orbitCenterWindow) orbitCenterWindow.classList.remove("hidden");
    if (orbitStatus) orbitStatus.textContent = "Orbit is listening...";
    speak("How can I help you?");
  }

  if (openSmileBtn) {
    openSmileBtn.addEventListener("click", openOrbitWindow);
    openSmileBtn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") openOrbitWindow(e);
    });
  }

  function matchProblem(problem) {
    var lower = problem.toLowerCase();
    var words = lower.split(/[^a-z0-9]+/).filter(Boolean);

    if (
      lower.indexOf("happy") !== -1 ||
      lower.indexOf("happiness") !== -1 ||
      lower.indexOf("joy") !== -1 ||
      lower.indexOf("cheerful") !== -1 ||
      lower.indexOf("excited") !== -1
    ) {
      var happyPool = quotesBank.filter(function (q) {
        return q.category === "Happiness & Joy";
      });
      if (happyPool.length) return happyPool;
    }

    var scored = quotesBank
      .map(function (q) {
        var score = 0;
        q.tags.forEach(function (t) {
          if (words.indexOf(t) !== -1) score += 4;
          else if (t.length > 3 && lower.indexOf(t) !== -1) score += 2;
        });
        if (lower.indexOf(q.category.toLowerCase()) !== -1) score += 4;
        return { q: q, score: score };
      })
      .filter(function (item) {
        return item.score > 0;
      })
      .sort(function (a, b) {
        return b.score - a.score;
      });

    if (scored.length > 0) {
      var topScore = scored[0].score;
      var blended = scored
        .filter(function (item) {
          return item.score >= Math.max(2, topScore - 2);
        })
        .map(function (item) {
          return item.q;
        });
      return blended.length ? blended : [scored[0].q];
    }
    return quotesBank;
  }

  function showQuoteInCenter(pool) {
    var list = pool && pool.length ? pool : quotesBank;
    var chosen;
    do {
      chosen = list[Math.floor(Math.random() * list.length)];
    } while (chosen.id === lastShownId && list.length > 1);
    lastShownId = chosen.id;

    if (orbitCenterWindow) orbitCenterWindow.classList.add("hidden");
    if (welcomeWindow) welcomeWindow.classList.add("hidden");
    if (quoteShowcase) quoteShowcase.classList.remove("hidden");

    if (displayQuote) displayQuote.textContent = '"' + chosen.text + '"';
    if (displayAuthor) displayAuthor.textContent = "- " + chosen.author;
    if (displaySmiley) displaySmiley.textContent = chosen.smiley || "✨";

    speak(chosen.text + " By " + chosen.author + ".");
  }

  function handleProblemInput(text) {
    var clean = text.trim();
    if (!clean) return;
    activePool = matchProblem(clean);
    showQuoteInCenter(activePool);
  }

  if (orbitForm && orbitInput) {
    orbitForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleProblemInput(orbitInput.value);
      orbitInput.value = "";
    });
  }

  var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (micBtn && SpeechRec) {
    var rec = new SpeechRec();
    rec.lang = "en-US";

    micBtn.addEventListener("click", function () {
      micBtn.classList.add("listening");
      micBtn.textContent = "Listening...";
      if (orbitStatus) orbitStatus.textContent = "How can I help you? Speak your mood...";
      speak("How can I help you?");
      try {
        rec.start();
      } catch (err) {
        // Ignore if already active
      }
    });

    rec.onresult = function (ev) {
      var heard = ev.results[0][0].transcript;
      if (orbitInput) orbitInput.value = heard;
      handleProblemInput(heard);
    };

    rec.onerror = function () {
      micBtn.classList.remove("listening");
      micBtn.textContent = "Talk to Orbit";
      if (orbitStatus) orbitStatus.textContent = "Couldn't hear clearly. Try again or type below.";
    };

    rec.onend = function () {
      micBtn.classList.remove("listening");
      micBtn.textContent = "Talk to Orbit";
    };
  } else if (micBtn) {
    micBtn.addEventListener("click", function () {
      if (orbitStatus) orbitStatus.textContent = "Voice input isn't supported here. Type your mood below.";
    });
  }

  if (anotherQuoteBtn) {
    anotherQuoteBtn.addEventListener("click", function () {
      showQuoteInCenter(activePool);
    });
  }

  if (backToOrbitBtn) {
    backToOrbitBtn.addEventListener("click", function () {
      if (quoteShowcase) quoteShowcase.classList.add("hidden");
      if (orbitCenterWindow) orbitCenterWindow.classList.remove("hidden");
      if (orbitStatus) orbitStatus.textContent = "";
      speak("How can I help you?");
    });
  }
})();
