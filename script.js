const ideas = [
  "Pick one meaningful task and work on it for only 8 minutes.",
  "Write a rough first draft instead of waiting for the perfect version.",
  "Make a tiny checklist: start, continue, finish.",
  "Do the hardest 5% first to break the fear loop.",
  "Put your phone in another room until your timer ends.",
  "Tell yourself: just open the file and write one sentence.",
  "Rename your task from 'big project' to one concrete action.",
  "Choose progress over polish for the next 20 minutes."
];

const quotes = [
  '"Discipline is choosing what you want most over what you want now."',
  '"You do not rise to goals. You fall to systems."',
  '"Momentum starts with one honest minute of work."',
  '"Small focus blocks beat rare motivation spikes."'
];

const resets = [
  "Inhale 4 seconds, hold 4, exhale 6. Repeat five times.",
  "Stand up, stretch your shoulders and neck for one minute.",
  "Drink a full glass of water, then restart your task.",
  "Write one worry on paper and set it aside for later.",
  "Close your eyes for 30 seconds and relax your jaw."
];

const womenInspiration = [
  {
    quote: '"Success is only meaningful and enjoyable if it feels like your own."',
    name: "Michelle Obama",
    blurb:
      "Former First Lady, bestselling author, and attorney who built a career around leadership, public service, and advocacy."
  },
  {
    quote: '"Do not bring people in your life who weigh you down."',
    name: "Oprah Winfrey",
    blurb:
      "Media executive and philanthropist who transformed personal setbacks into one of the most influential brands in media."
  },
  {
    quote: '"If they do not give you a seat at the table, bring a folding chair."',
    name: "Shirley Chisholm",
    blurb:
      "First Black woman elected to the U.S. Congress, known for fearless leadership and breaking political barriers."
  },
  {
    quote: '"The most difficult thing is the decision to act, the rest is merely tenacity."',
    name: "Amelia Earhart",
    blurb:
      "Aviation pioneer who pushed through limits in a male-dominated field and redefined what bold action looks like."
  },
  {
    quote: '"Done is better than perfect."',
    name: "Sheryl Sandberg",
    blurb:
      "Technology leader and author focused on execution, resilience, and building systems that create sustained progress."
  },
  {
    quote: '"You can waste your lives drawing lines. Or you can live your life crossing them."',
    name: "Shonda Rhimes",
    blurb:
      "Award-winning creator and producer whose discipline and output changed the landscape of modern television storytelling."
  }
];

const ideaText = document.getElementById("ideaText");
const quoteText = document.getElementById("quoteText");
const timerDisplay = document.getElementById("timerDisplay");
const animalImage = document.getElementById("animalImage");
const animalStatus = document.getElementById("animalStatus");
const womenQuote = document.getElementById("womenQuote");
const womenBlurb = document.getElementById("womenBlurb");
const completedStatus = document.getElementById("completedStatus");
const streakPill = document.getElementById("streakPill");
const celebrationLayer = document.getElementById("celebrationLayer");

const ideaBtn = document.getElementById("ideaBtn");
const resetBtn = document.getElementById("resetBtn");
const startTimer = document.getElementById("startTimer");
const pauseTimer = document.getElementById("pauseTimer");
const resetTimer = document.getElementById("resetTimer");
const animalRandomBtn = document.getElementById("animalRandomBtn");
const animalDogBtn = document.getElementById("animalDogBtn");
const animalCatBtn = document.getElementById("animalCatBtn");
const animalFoxBtn = document.getElementById("animalFoxBtn");
const womenNextBtn = document.getElementById("womenNextBtn");
const completedTaskBtn = document.getElementById("completedTaskBtn");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

ideaBtn.addEventListener("click", () => {
  ideaText.textContent = pickRandom(ideas);
  quoteText.textContent = pickRandom(quotes);
});

resetBtn.addEventListener("click", () => {
  ideaText.textContent = pickRandom(resets);
});

function renderWomanInspiration() {
  const entry = pickRandom(womenInspiration);
  womenQuote.textContent = entry.quote;
  womenBlurb.textContent = `${entry.name}: ${entry.blurb}`;
}

async function loadAnimal(kind) {
  const source = kind === "random" ? pickRandom(["dog", "cat", "fox"]) : kind;
  animalStatus.textContent = `Loading a ${source} photo...`;

  try {
    let url = "";

    if (source === "dog") {
      const response = await fetch("https://dog.ceo/api/breeds/image/random");
      const data = await response.json();
      url = data.message;
    }

    if (source === "cat") {
      const response = await fetch("https://api.thecatapi.com/v1/images/search");
      const data = await response.json();
      url = data[0]?.url;
    }

    if (source === "fox") {
      const response = await fetch("https://randomfox.ca/floof/");
      const data = await response.json();
      url = data.image;
    }

    if (!url) {
      throw new Error("No image URL returned.");
    }

    animalImage.src = url;
    animalImage.style.display = "block";
    animalStatus.textContent = `Here is your ${source} break. Enjoy, then refocus.`;
  } catch (error) {
    animalStatus.textContent = "Could not load an image right now. Try again in a second.";
  }
}

animalRandomBtn.addEventListener("click", () => loadAnimal("random"));
animalDogBtn.addEventListener("click", () => loadAnimal("dog"));
animalCatBtn.addEventListener("click", () => loadAnimal("cat"));
animalFoxBtn.addEventListener("click", () => loadAnimal("fox"));
womenNextBtn.addEventListener("click", renderWomanInspiration);

const confettiColors = ["#a78bfa", "#4f46e5", "#2563eb", "#14b8a6", "#c4b5fd", "#67e8f9"];
const celebrationAnimals = ["🐶", "🐱", "🐰", "🦊", "🐼", "🐨", "🐹", "🐥"];
const celebrationSparkles = ["✨", "💫", "🌟", "🎉"];
let completedTasks = 0;
let celebrationTimers = [];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function makeConfettiBurst(confettiCount, originX, originY) {
  for (let i = 0; i < confettiCount; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    const angle = randomBetween(0, Math.PI * 2);
    const distance = randomBetween(220, 940);
    const dx = `${Math.cos(angle) * distance}px`;
    const dy = `${Math.sin(angle) * distance}px`;
    const rot = `${randomBetween(150, 820)}deg`;
    const duration = `${randomBetween(1100, 2100)}ms`;
    const width = `${randomBetween(7, 13)}px`;
    const height = `${randomBetween(10, 20)}px`;

    piece.style.setProperty("--dx", dx);
    piece.style.setProperty("--dy", dy);
    piece.style.setProperty("--rot", rot);
    piece.style.setProperty("--dur", duration);
    piece.style.setProperty("--c", pickRandom(confettiColors));
    piece.style.setProperty("--ox", `${originX}%`);
    piece.style.setProperty("--oy", `${originY}%`);
    piece.style.width = width;
    piece.style.height = height;
    piece.style.borderRadius = `${randomBetween(1, 8)}px`;
    celebrationLayer.appendChild(piece);
  }
}

function makeAnimalBurst(animalCount, originX, originY) {
  for (let i = 0; i < animalCount; i += 1) {
    const animal = document.createElement("span");
    animal.className = "animal-burst";
    animal.textContent = pickRandom(celebrationAnimals);
    const angle = randomBetween(0, Math.PI * 2);
    const distance = randomBetween(280, 980);
    const dx = `${Math.cos(angle) * distance}px`;
    const dy = `${Math.sin(angle) * distance}px`;
    const rot = `${randomBetween(-360, 360)}deg`;
    const duration = `${randomBetween(1300, 2200)}ms`;

    animal.style.setProperty("--dx", dx);
    animal.style.setProperty("--dy", dy);
    animal.style.setProperty("--rot", rot);
    animal.style.setProperty("--dur", duration);
    animal.style.setProperty("--ox", `${originX}%`);
    animal.style.setProperty("--oy", `${originY}%`);
    celebrationLayer.appendChild(animal);
  }
}

function makeSparkleBurst(count, originX, originY) {
  for (let i = 0; i < count; i += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle-burst";
    sparkle.textContent = pickRandom(celebrationSparkles);
    const angle = randomBetween(0, Math.PI * 2);
    const distance = randomBetween(130, 620);
    const dx = `${Math.cos(angle) * distance}px`;
    const dy = `${Math.sin(angle) * distance}px`;
    sparkle.style.setProperty("--dx", dx);
    sparkle.style.setProperty("--dy", dy);
    sparkle.style.setProperty("--dur", `${randomBetween(850, 1550)}ms`);
    sparkle.style.setProperty("--ox", `${originX}%`);
    sparkle.style.setProperty("--oy", `${originY}%`);
    celebrationLayer.appendChild(sparkle);
  }
}

function triggerFlashAndBanner() {
  const flash = document.createElement("div");
  flash.className = "flash-sheet";

  const banner = document.createElement("div");
  banner.className = "celebration-banner";
  banner.textContent = pickRandom(["TASK CRUSHED", "WIN STREAK", "MOMENTUM MODE"]);

  celebrationLayer.appendChild(flash);
  celebrationLayer.appendChild(banner);
}

function launchCelebration() {
  celebrationTimers.forEach((timer) => clearTimeout(timer));
  celebrationTimers = [];
  celebrationLayer.textContent = "";
  triggerFlashAndBanner();

  const burstWaves = [
    { delay: 0, confetti: 220, animals: 42, sparkles: 26 },
    { delay: 260, confetti: 180, animals: 36, sparkles: 20 },
    { delay: 560, confetti: 170, animals: 30, sparkles: 18 }
  ];

  burstWaves.forEach((wave) => {
    const timer = setTimeout(() => {
      const originX = randomBetween(12, 88);
      const originY = randomBetween(16, 84);
      makeConfettiBurst(wave.confetti, originX, originY);
      makeAnimalBurst(wave.animals, originX, originY);
      makeSparkleBurst(wave.sparkles, originX, originY);
    }, wave.delay);
    celebrationTimers.push(timer);
  });

  const cleanupTimer = setTimeout(() => {
    celebrationLayer.textContent = "";
  }, 3000);
  celebrationTimers.push(cleanupTimer);
}

completedTaskBtn.addEventListener("click", () => {
  completedTasks += 1;
  launchCelebration();
  streakPill.textContent = `Streak: ${completedTasks} ${completedTasks === 1 ? "win" : "wins"}`;
  completedStatus.textContent =
    completedTasks === 1
      ? "1 task completed today. Keep the momentum."
      : `${completedTasks} tasks completed today. Keep the momentum.`;
  quoteText.textContent = '"Nice work. Tiny wins stack into big outcomes."';
});

clearCompletedBtn.addEventListener("click", () => {
  completedTasks = 0;
  streakPill.textContent = "Streak: 0 wins";
  completedStatus.textContent = "No completed tasks logged yet.";
});

let duration = 25 * 60;
let remaining = duration;
let timerId;

function renderTime(seconds) {
  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  timerDisplay.textContent = `${min}:${sec}`;
}

function start() {
  if (timerId) return;
  timerId = setInterval(() => {
    remaining -= 1;
    renderTime(remaining);
    if (remaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      ideaText.textContent = "Sprint complete. Take a short break, then start another one.";
    }
  }, 1000);
}

function pause() {
  if (!timerId) return;
  clearInterval(timerId);
  timerId = null;
}

function reset() {
  pause();
  remaining = duration;
  renderTime(remaining);
}

startTimer.addEventListener("click", start);
pauseTimer.addEventListener("click", pause);
resetTimer.addEventListener("click", reset);

renderTime(remaining);
renderWomanInspiration();
