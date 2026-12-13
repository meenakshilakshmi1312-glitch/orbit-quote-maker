// Twinkling stars
const starsEl = document.getElementById("stars");
if (starsEl) {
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
}

// 132 Quotes across 9 categories (including Happiness & Joy, Sad & Healing, Angry & Frustrated, etc.)
const quotesBank = [
  // 0. Happiness & Joy
  { id: 121, category: "Happiness & Joy", smiley: "😄", tags: ["happy", "happiness", "joy", "smile", "cheerful", "excited", "good mood", "yay", "bliss"], text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { id: 122, category: "Happiness & Joy", smiley: "🌞", tags: ["happy", "happiness", "joy", "bright", "sunny", "good mood", "positive"], text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
  { id: 123, category: "Happiness & Joy", smiley: "🎉", tags: ["happy", "happiness", "joy", "laugh", "smile", "fun"], text: "Sometimes your joy is the source of your smile, but sometimes your smile can be the source of your joy.", author: "Thich Nhat Hanh" },
  { id: 124, category: "Happiness & Joy", smiley: "✨", tags: ["happy", "happiness", "joy", "grateful", "light", "good mood"], text: "Joy is the simplest form of gratitude.", author: "Karl Barth" },
  { id: 125, category: "Happiness & Joy", smiley: "🌈", tags: ["happy", "happiness", "joy", "good day", "excited", "alive"], text: "Enjoy the little things, for one day you may look back and realize they were the big things.", author: "Robert Brault" },
  { id: 126, category: "Happiness & Joy", smiley: "🥳", tags: ["happy", "happiness", "joy", "celebrate", "smile", "cheerful"], text: "The most wasted of all days is one without laughter.", author: "E.E. Cummings" },
  { id: 127, category: "Happiness & Joy", smiley: "🌻", tags: ["happy", "happiness", "joy", "warm", "bright", "positive"], text: "Happiness blooms from within when you let yourself enjoy the present moment.", author: "Orbit" },
  { id: 128, category: "Happiness & Joy", smiley: "💫", tags: ["happy", "happiness", "joy", "good mood", "lighthearted", "smile"], text: "Let today feel light—your good mood is a gift worth holding onto.", author: "Orbit" },
  { id: 129, category: "Happiness & Joy", smiley: "🎈", tags: ["happy", "happiness", "joy", "excited", "fun", "cheerful"], text: "Good energy is contagious—shine bright and pass a little warmth around.", author: "Orbit" },
  { id: 130, category: "Happiness & Joy", smiley: "🌸", tags: ["happy", "happiness", "joy", "content", "sweet", "peaceful"], text: "Simple moments of real happiness are the sweetest chapters of life.", author: "Orbit" },
  { id: 131, category: "Happiness & Joy", smiley: "☀️", tags: ["happy", "happiness", "joy", "bright", "smile", "good day"], text: "A genuine smile changes the whole room—keep yours glowing today.", author: "Orbit" },
  { id: 132, category: "Happiness & Joy", smiley: "🦋", tags: ["happy", "happiness", "joy", "free", "light", "good mood"], text: "When your heart feels light and happy, savor every single beat of it.", author: "Orbit" },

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
  { id: 12, category: "Sad & Healing", smiley: "💙", tags: ["sad", "temporary",
