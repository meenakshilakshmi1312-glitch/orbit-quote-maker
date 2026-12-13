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

// 120 Quotes across 8 categories (15 per category)
const quotesBank = [
  // 1. Motivation
  { id: 1, category: "Motivation", smiley: "🚀", tags: ["motivate", "start", "action", "dream", "goal", "lazy", "procrastinate"], text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { id: 2, category: "Motivation", smiley: "✨", tags: ["impossible", "start", "action", "dream", "goal"], text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { id: 3, category: "Motivation", smiley: "🌱", tags: ["small", "daily", "habit", "progress", "goal"], text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { id: 4, category: "Motivation", smiley: "🌙", tags: ["moon", "stars", "ambition", "dream", "high"], text: "Shoot for the moon. Even if you miss, you'll land among the stars.", author: "Norman Vincent Peale" },
  { id: 5, category: "Motivation", smiley: "⚡", tags: ["action", "now", "today", "start", "procrastinate"], text: "Do not wait for the perfect moment; take the moment and make it perfect.", author: "Zoey Sayward" },
  { id: 6, category: "Motivation", smiley: "🔮", tags: ["future", "create", "build", "plan"], text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { id: 7, category: "Motivation", smiley: "👣", tags: ["step", "journey", "begin", "start"], text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { id: 8, category: "Motivation", smiley: "🔥", tags: ["excuses", "results", "work", "discipline"], text: "Either you run the day or the day runs you.", author: "Jim Rohn" },
  { id: 65, category: "Motivation", smiley: "🌤️", tags: ["stuck", "unmotivated", "blank", "start", "tiny"], text: "You don't need a whole burst of motivation; just enough to open the door an inch.", author: "Orbit" },
  { id: 66, category: "Motivation", smiley: "🕯️", tags: ["slow", "behind", "spark", "try", "begin"], text: "A dim candle still pushes back the dark in the corner where it sits.", author: "Orbit" },
  { id: 67, category: "Motivation", smiley: "🌊", tags: ["hesitate", "fear", "start", "motion", "alive"], text: "Action doesn't wait for certainty; sometimes clarity shows up after the first step.", author: "Orbit" },
  { id: 68, category: "Motivation", smiley: "📌", tags: ["messy", "imperfect", "done", "begin", "today"], text: "Messy effort today beats waiting for a version of yourself that feels ready.", author: "Orbit" },
  { id: 97, category: "Motivation", smiley: "🧭", tags: ["stuck", "direction", "purpose", "lost", "move"], text: "When life feels stuck on pause, doing one small honest thing breaks the freeze.", author: "Orbit" },
  { id: 98, category: "Motivation", smiley: "🌦️", tags: ["give up", "quitting", "hopeless", "try", "keep going"], text: "Wanting to quit doesn't make you weak—it just means you've been carrying it alone for too long.", author: "Orbit" },
  { id: 99, category: "Motivation", smiley: "🪴", tags: ["slow progress", "frustrated", "effort", "unseen", "grow"], text: "Roots grow in the dark long before anyone sees a single leaf above ground.", author: "Orbit" },

  // 2. Sad & Healing
  { id: 9, category: "Sad & Healing", smiley: "🌅", tags: ["sad", "dark", "night", "morning", "hope", "cry"], text: "Even the darkest night will end and the sun will rise.", author: "Victor Hugo" },
  { id: 10, category: "Sad & Healing", smiley: "💛", tags: ["sad", "hurt", "pain", "heal", "broken"], text: "The wound is the place where the light enters you.", author: "Rumi" },
  { id: 11, category: "Sad & Healing", smiley: "⭐", tags: ["sad", "lonely", "alone", "darkness", "stars"], text: "Stars can't shine without darkness. Be gentle with yourself today.", author: "D.H. Sidebottom" },
  { id: 12, category: "Sad & Healing", smiley: "💙", tags: ["sad", "temporary", "hard", "cry", "tears"], text: "Tears come from the heart and not from the brain.", author: "Leonardo da Vinci" },
  { id: 13, category: "Sad & Healing", smiley: "🕊️", tags: ["sad", "strong", "suffering", "heal"], text: "Out of suffering have emerged the strongest souls.", author: "Kahlil Gibran" },
  { id: 14, category: "Sad & Healing", smiley: "🌸", tags: ["sad", "time", "pass", "better", "hope"], text: "This too shall pass. Keep holding on softly.", author: "Persian Proverb" },
  { id: 15, category: "Sad & Healing", smiley: "🤗", tags: ["sad", "kind", "self", "care", "gentle"], text: "Be kind to yourself; you are doing the best you can.", author: "Orbit" },
  { id: 16, category: "Sad & Healing", smiley: "🌈", tags: ["sad", "light", "hope", "rain", "storm"], text: "After every storm, the sky clears up a little brighter.", author: "Orbit" },
  { id: 69, category: "Sad & Healing", smiley: "🌧️", tags: ["numb", "empty", "sad", "heavy", "quiet"], text: "Feeling numb or heavy for no clear reason is still a real weight to carry.", author: "Orbit" },
  { id: 70, category: "Sad & Healing", smiley: "🫂", tags: ["lonely", "unseen", "left out", "sad", "alone"], text: "Being surrounded by people and still feeling invisible hurts in its own quiet way.", author: "Orbit" },
  { id: 71, category: "Sad & Healing", smiley: "🍃", tags: ["disappointed", "let down", "sad", "hurt", "heal"], text: "You're allowed to grieve a hope that didn't turn out the way you prayed it would.", author: "Orbit" },
  { id: 72, category: "Sad & Healing", smiley: "🕯️", tags: ["heartbreak", "missing", "sad", "soft", "time"], text: "Healing rarely feels dramatic; mostly it's just hurting a little less loudly.", author: "Orbit" },
  { id: 100, category: "Sad & Healing", smiley: "🤍", tags: ["pretending", "fake smile", "hide", "sad", "exhausted"], text: "Putting on a smile so nobody worries about you is one of the heaviest jobs there is.", author: "Orbit" },
  { id: 101, category: "Sad & Healing", smiley: "🏡", tags: ["homesick", "home", "miss", "far", "alone"], text: "Missing home isn't childish—it's just your heart reaching for where it feels safe.", author: "Orbit" },
  { id: 102, category: "Sad & Healing", smiley: "🫧", tags: ["misunderstood", "nobody understands", "alone", "sad", "hurt"], text: "It aches when you explain your heart and still feel misunderstood—your feelings remain real anyway.", author: "Orbit" },

  // 3. Romantic
  { id: 17, category: "Romantic", smiley: "💖", tags: ["love", "romantic", "soul", "together", "heart"], text: "Whatever our souls are made of, yours and mine are the same.", author: "Emily Brontë" },
  { id: 18, category: "Romantic", smiley: "🥰", tags: ["love", "romantic", "sun", "moon", "stars"], text: "You are my sun, my moon, and all my stars.", author: "E.E. Cummings" },
  { id: 19, category: "Romantic", smiley: "💕", tags: ["love", "romantic", "heart", "world"], text: "In all the world, there is no heart for me like yours.", author: "Maya Angelou" },
  { id: 20, category: "Romantic", smiley: "✨", tags: ["love", "romantic", "miss", "close", "distance"], text: "Distance means so little when someone means so much.", author: "Tom McNeal" },
  { id: 21, category: "Romantic", smiley: "😊", tags: ["love", "romantic", "little", "things", "smile"], text: "It's the little everyday moments with you that stay forever.", author: "Orbit" },
  { id: 22, category: "Romantic", smiley: "🏡", tags: ["love", "romantic", "home", "peace", "feel"], text: "You aren't just my favorite person; you feel like home.", author: "Orbit" },
  { id: 23, category: "Romantic", smiley: "🌹", tags: ["love", "romantic", "dream", "awake"], text: "If I had a flower for every time I thought of you, I could walk through my garden forever.", author: "Alfred Tennyson" },
  { id: 24, category: "Romantic", smiley: "🌌", tags: ["love", "romantic", "galaxy", "moon", "forever"], text: "I love you to the moon and back, across every galaxy.", author: "Anonymous" },
  { id: 73, category: "Romantic", smiley: "🫶", tags: ["love", "safe", "soft", "understood", "warm"], text: "Real affection is when you don't have to perform to be wanted.", author: "Orbit" },
  { id: 74, category: "Romantic", smiley: "🌙", tags: ["miss", "love", "thinking of you", "longing", "night"], text: "Missing someone is just proof of how much space they carved into your ordinary days.", author: "Orbit" },
  { id: 75, category: "Romantic", smiley: "☕", tags: ["love", "quiet", "together", "calm", "everyday"], text: "Sometimes closeness isn't grand speeches—it's sitting in silence without needing to fill it.", author: "Orbit" },
  { id: 76, category: "Romantic", smiley: "💞", tags: ["crush", "nervous", "love", "butterflies", "soft"], text: "Having feelings that make your chest race a little is part of being alive.", author: "Orbit" },
  { id: 103, category: "Romantic", smiley: "🌷", tags: ["unrequited", "one sided", "love", "care", "soft"], text: "Caring deeply for someone—even quietly from afar—shows how much warmth you carry.", author: "Orbit" },
  { id: 104, category: "Romantic", smiley: "🕊️", tags: ["forgiveness", "fight", "argument", "love", "understand"], text: "Loving someone human means learning how to listen past the anger to the hurt underneath.", author: "Orbit" },
  { id: 105, category: "Romantic", smiley: "✨", tags: ["grateful", "thankful", "blessed", "love", "happy"], text: "When someone makes your day feel lighter just by existing, hold onto that gratitude.", author: "Orbit" },

  // 4. Study & Focus
  { id: 25, category: "Study & Focus", smiley: "🎯", tags: ["study", "exam", "focus", "distracted", "concentrate"], text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { id: 26, category: "Study & Focus", smiley: "📚", tags: ["study", "exam", "learn", "knowledge", "read"], text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
  { id: 27, category: "Study & Focus", smiley: "⚡", tags: ["study", "exam", "focus", "attention", "one"], text: "Where focus goes, energy flows. Pick one task right now.", author: "Tony Robbins" },
  { id: 28, category: "Study & Focus", smiley: "💡", tags: ["study", "exam", "mistake", "learn", "grow"], text: "Mistakes are proof that you are trying and learning.", author: "Jennifer Lim" },
  { id: 29, category: "Study & Focus", smiley: "📖", tags: ["study", "exam", "page", "chapter", "slow"], text: "Just one topic at a time. Steady steps win exams.", author: "Orbit" },
  { id: 30, category: "Study & Focus", smiley: "🧠", tags: ["study", "exam", "curious", "question", "mind"], text: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" },
  { id: 31, category: "Study & Focus", smiley: "🏆", tags: ["study", "exam", "practice", "skill"], text: "We are what we repeatedly do. Excellence is a habit.", author: "Will Durant" },
  { id: 32, category: "Study & Focus", smiley: "🔭", tags: ["study", "exam", "focus", "laser", "goal"], text: "Starve your distractions, feed your focus.", author: "Anonymous" },
  { id: 77, category: "Study & Focus", smiley: "📝", tags: ["study", "exam", "overwhelmed", "syllabus", "behind"], text: "Staring at ten chapters at once freezes the brain; pick one small page and start there.", author: "Orbit" },
  { id: 78, category: "Study & Focus", smiley: "🎧", tags: ["study", "distracted", "phone", "focus", "mind"], text: "Your mind isn't broken when it wanders—it's just looking for relief from pressure.", author: "Orbit" },
  { id: 79, category: "Study & Focus", smiley: "⏳",
