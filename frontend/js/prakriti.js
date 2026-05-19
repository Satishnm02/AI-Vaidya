/* ═══════════════════════════════════════════
   js/prakriti.js
   Prakriti (Dosha) Analyzer — Full Feature
   - 15-question quiz
   - Vata/Pitta/Kapha scoring
   - Personalized results
   - Dinacharya Generator
   - Recipe Recommendations
   - PDF Report download
═══════════════════════════════════════════ */

/* ── Quiz Questions ─────────────────────── */
const QUIZ_QUESTIONS = [
  {
    id: 1,
    category: "Body Frame",
    question: "How would you describe your body frame?",
    icon: "🧍",
    options: [
      { text: "Thin, lean, difficult to gain weight", v: 3, p: 0, k: 0 },
      { text: "Medium, muscular, moderate weight", v: 0, p: 3, k: 0 },
      { text: "Large, heavy, easy to gain weight", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 2,
    category: "Skin",
    question: "What best describes your skin?",
    icon: "✋",
    options: [
      { text: "Dry, rough, or cracked", v: 3, p: 0, k: 0 },
      { text: "Oily, warm, prone to rashes or acne", v: 0, p: 3, k: 0 },
      { text: "Thick, smooth, moist, and soft", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 3,
    category: "Hair",
    question: "How is your hair naturally?",
    icon: "💇",
    options: [
      { text: "Dry, thin, frizzy, or brittle", v: 3, p: 0, k: 0 },
      { text: "Fine, oily, prone to early graying", v: 0, p: 3, k: 0 },
      { text: "Thick, wavy, lustrous, and oily", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 4,
    category: "Digestion",
    question: "How is your digestion?",
    icon: "🫃",
    options: [
      { text: "Irregular, prone to bloating and gas", v: 3, p: 0, k: 0 },
      { text: "Strong, sharp, gets hungry often", v: 0, p: 3, k: 0 },
      { text: "Slow but steady, rarely hungry", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 5,
    category: "Sleep",
    question: "How do you typically sleep?",
    icon: "😴",
    options: [
      { text: "Light sleep, often interrupted or restless", v: 3, p: 0, k: 0 },
      { text: "Moderate, can fall asleep easily but wake for things", v: 0, p: 3, k: 0 },
      { text: "Deep, heavy, love sleeping long hours", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 6,
    category: "Energy",
    question: "How is your energy level through the day?",
    icon: "⚡",
    options: [
      { text: "Bursts of energy, then sudden fatigue", v: 3, p: 0, k: 0 },
      { text: "High and driven, can overdo it", v: 0, p: 3, k: 0 },
      { text: "Steady and sustained, slow to start", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 7,
    category: "Mind",
    question: "How would you describe your mind?",
    icon: "🧠",
    options: [
      { text: "Quick, creative, tends to overthink", v: 3, p: 0, k: 0 },
      { text: "Sharp, focused, decisive, analytical", v: 0, p: 3, k: 0 },
      { text: "Calm, steady, slow to learn but retains well", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 8,
    category: "Emotions",
    question: "Under stress, you tend to feel:",
    icon: "💭",
    options: [
      { text: "Anxious, worried, fearful", v: 3, p: 0, k: 0 },
      { text: "Angry, irritable, or judgmental", v: 0, p: 3, k: 0 },
      { text: "Withdrawn, stubborn, or depressed", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 9,
    category: "Temperature",
    question: "How do you feel about temperature?",
    icon: "🌡",
    options: [
      { text: "I prefer warmth, dislike cold and wind", v: 3, p: 0, k: 0 },
      { text: "I prefer cool, dislike heat and sun", v: 0, p: 3, k: 0 },
      { text: "I am comfortable in most temperatures", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 10,
    category: "Speech",
    question: "How do you speak?",
    icon: "🗣",
    options: [
      { text: "Fast, talkative, change topics quickly", v: 3, p: 0, k: 0 },
      { text: "Sharp, precise, direct, and convincing", v: 0, p: 3, k: 0 },
      { text: "Slow, soft, deliberate, and thoughtful", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 11,
    category: "Appetite",
    question: "Your appetite is best described as:",
    icon: "🍽",
    options: [
      { text: "Variable, sometimes hungry sometimes not", v: 3, p: 0, k: 0 },
      { text: "Strong, get irritable if meals are missed", v: 0, p: 3, k: 0 },
      { text: "Consistent, can skip meals easily", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 12,
    category: "Memory",
    question: "How is your memory?",
    icon: "📚",
    options: [
      { text: "Quick to learn, quick to forget", v: 3, p: 0, k: 0 },
      { text: "Sharp and focused on details", v: 0, p: 3, k: 0 },
      { text: "Slow to learn but never forgets", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 13,
    category: "Exercise",
    question: "Your exercise preference:",
    icon: "🏃",
    options: [
      { text: "Light, enjoy yoga, walking, dancing", v: 3, p: 0, k: 0 },
      { text: "Moderate to intense, competitive sports", v: 0, p: 3, k: 0 },
      { text: "Low intensity, need motivation to start", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 14,
    category: "Joints",
    question: "How are your joints?",
    icon: "🦴",
    options: [
      { text: "Cracking, dry, mobile, and flexible", v: 3, p: 0, k: 0 },
      { text: "Loose, prone to inflammation", v: 0, p: 3, k: 0 },
      { text: "Large, well-lubricated, stable", v: 0, p: 0, k: 3 },
    ],
  },
  {
    id: 15,
    category: "Decision Making",
    question: "How do you make decisions?",
    icon: "🎯",
    options: [
      { text: "Quickly but often change my mind", v: 3, p: 0, k: 0 },
      { text: "Decisively and confidently", v: 0, p: 3, k: 0 },
      { text: "Slowly but stick to my decision", v: 0, p: 0, k: 3 },
    ],
  },
];

/* ── Dosha Data ──────────────────────────── */
const DOSHA_DATA = {
  vata: {
    name: "Vata",
    emoji: "🌬",
    color: "#7eb8d4",
    colorDark: "#4a8aaa",
    element: "Space + Air",
    qualities: "Dry, Light, Cold, Mobile, Subtle",
    description: "You are creative, energetic, and quick-thinking. Vata types are enthusiastic, imaginative, and adaptable — but can be prone to anxiety and irregularity.",
    diet: {
      favor: ["Warm, cooked foods", "Sweet fruits (bananas, mangoes)", "Root vegetables", "Whole grains (rice, wheat)", "Warm milk with spices", "Sesame oil", "Ghee", "Nuts and seeds"],
      avoid: ["Raw, cold foods", "Dry or light foods", "Carbonated drinks", "Beans and lentils (in excess)", "Caffeine", "Cold dairy"],
    },
    herbs: ["Ashwagandha", "Shatavari", "Triphala", "Ginger", "Cardamom", "Cinnamon", "Licorice root"],
    exercise: ["Yoga (gentle)", "Walking", "Swimming", "Dancing", "Tai Chi"],
    lifestyle: ["Maintain a regular daily routine", "Go to bed before 10 PM", "Warm oil massage (Abhyanga) daily", "Avoid excessive travel", "Stay warm and hydrated", "Practice meditation for anxiety"],
  },
  pitta: {
    name: "Pitta",
    emoji: "🔥",
    color: "#eda06a",
    colorDark: "#c87040",
    element: "Fire + Water",
    qualities: "Hot, Sharp, Light, Oily, Liquid",
    description: "You are intelligent, focused, and driven. Pitta types are natural leaders with strong digestion and sharp minds — but can be prone to anger and inflammation.",
    diet: {
      favor: ["Cool, refreshing foods", "Sweet fruits (melons, grapes)", "Leafy greens", "Coconut water", "Dairy (milk, ghee, butter)", "Sweet and bitter tastes", "Cucumber, zucchini", "Coriander, mint"],
      avoid: ["Spicy and fried foods", "Alcohol and caffeine", "Red meat", "Sour foods (vinegar, citrus)", "Fermented foods", "Tomatoes and onions"],
    },
    herbs: ["Brahmi", "Shatavari", "Amalaki", "Neem", "Coriander", "Fennel", "Rose"],
    exercise: ["Swimming", "Cycling", "Hiking (in cool weather)", "Yoga (cooling)", "Moderate cardio"],
    lifestyle: ["Avoid overworking and overheating", "Take breaks during the day", "Moon walks in evening", "Practice forgiveness and patience", "Cold water splashes on face", "Avoid spicy foods at dinner"],
  },
  kapha: {
    name: "Kapha",
    emoji: "🌿",
    color: "#80b84e",
    colorDark: "#558030",
    element: "Earth + Water",
    qualities: "Heavy, Slow, Cold, Oily, Smooth",
    description: "You are calm, compassionate, and loyal. Kapha types are steady, nurturing, and strong — but can be prone to lethargy and attachment.",
    diet: {
      favor: ["Light, dry, warm foods", "Bitter vegetables (kale, broccoli)", "Spicy foods (ginger, pepper)", "Legumes and lentils", "Honey (raw)", "Barley and millet", "Most fruits (except heavy ones)", "Herbal teas"],
      avoid: ["Heavy, oily, and fried foods", "Cold and iced drinks", "Dairy (in excess)", "Sweets and sugars", "Red meat", "Wheat and white rice", "Avocado"],
    },
    herbs: ["Trikatu", "Guggulu", "Punarnava", "Tulsi", "Ginger", "Black pepper", "Turmeric"],
    exercise: ["Running", "Vigorous yoga", "Cycling", "Team sports", "Dancing", "Weight training"],
    lifestyle: ["Wake up before 6 AM", "Exercise vigorously every day", "Vary your routine", "Dry brushing before bath", "Avoid daytime sleeping", "Seek new experiences and stimulation"],
  },
};

/* ── Dinacharya Data ────────────────────── */
const DINACHARYA = {
  vata: [
    { time: "6:00 AM", activity: "Wake up", detail: "Wake gently, avoid alarm shocks. Take a moment to breathe before rising." },
    { time: "6:15 AM", activity: "Warm water", detail: "Drink a glass of warm water with a slice of ginger to stimulate digestion." },
    { time: "6:30 AM", activity: "Abhyanga", detail: "Warm sesame oil self-massage for 10-15 minutes. Focus on joints." },
    { time: "7:00 AM", activity: "Yoga & Meditation", detail: "Gentle yoga (Surya Namaskar x 5) followed by 10 minutes of meditation." },
    { time: "8:00 AM", activity: "Breakfast", detail: "Warm, nourishing breakfast — oatmeal with ghee, nuts, and warm milk." },
    { time: "12:30 PM", activity: "Lunch", detail: "Largest meal of the day. Warm cooked foods with digestive spices." },
    { time: "3:00 PM", activity: "Light snack", detail: "Handful of soaked almonds or warm herbal tea with ashwagandha." },
    { time: "6:30 PM", activity: "Evening walk", detail: "Slow 20-minute walk in warm weather. Avoid cold and wind." },
    { time: "7:30 PM", activity: "Dinner", detail: "Light, warm dinner — khichdi or soup. Eat 3 hours before bed." },
    { time: "9:30 PM", activity: "Wind down", detail: "Warm milk with nutmeg and cardamom. Gentle stretching." },
    { time: "10:00 PM", activity: "Sleep", detail: "Sleep before 10 PM for deep rest. Keep room warm and quiet." },
  ],
  pitta: [
    { time: "6:00 AM", activity: "Wake up", detail: "Rise before 6 AM to catch the cool morning hours." },
    { time: "6:10 AM", activity: "Cool water", detail: "Drink a glass of room temperature water with mint or coriander." },
    { time: "6:30 AM", activity: "Coconut oil massage", detail: "Cooling coconut oil massage for 10 minutes. Focus on the head." },
    { time: "7:00 AM", activity: "Yoga & Pranayama", detail: "Sheetali pranayama (cooling breath) + moderate yoga flow." },
    { time: "8:00 AM", activity: "Breakfast", detail: "Sweet, cooling breakfast — fresh fruit, coconut yogurt, or oats." },
    { time: "12:00 PM", activity: "Lunch", detail: "Largest meal at noon (Pitta peaks). Cool, balanced foods." },
    { time: "3:00 PM", activity: "Rest", detail: "Brief rest or cooling herbal tea (rose, fennel, or mint)." },
    { time: "6:00 PM", activity: "Evening activity", detail: "Swimming or cooling walk. Avoid intense exercise in heat." },
    { time: "7:30 PM", activity: "Dinner", detail: "Light dinner — salad, steamed vegetables, or dal. Avoid spices." },
    { time: "9:30 PM", activity: "Cool down", detail: "Cool milk with rose water. Moonlight walk if possible." },
    { time: "10:30 PM", activity: "Sleep", detail: "Sleep by 10:30 PM. Keep room cool and well-ventilated." },
  ],
  kapha: [
    { time: "5:30 AM", activity: "Early rise", detail: "Wake before 6 AM — critical for Kapha to avoid sluggishness." },
    { time: "5:45 AM", activity: "Hot water", detail: "Hot water with lemon, ginger, and honey to stimulate metabolism." },
    { time: "6:00 AM", activity: "Dry brushing", detail: "Garshana (dry brushing with silk gloves) for 10 minutes to stimulate lymph." },
    { time: "6:30 AM", activity: "Vigorous exercise", detail: "Run, cycle, or do vigorous yoga for 30-45 minutes. Push yourself!" },
    { time: "7:30 AM", activity: "Breakfast", detail: "Light breakfast only if hungry — spiced herbal tea or light porridge." },
    { time: "12:00 PM", activity: "Lunch", detail: "Main meal — light, spicy, dry foods. Avoid heavy or oily foods." },
    { time: "3:00 PM", activity: "Active break", detail: "Short walk. Avoid sitting for long periods. Stimulating spiced tea." },
    { time: "5:30 PM", activity: "Second exercise", detail: "Second activity session — team sport, dance, or brisk walk." },
    { time: "7:00 PM", activity: "Dinner", detail: "Very light dinner — soup or steamed vegetables with spices." },
    { time: "9:00 PM", activity: "Wind down", detail: "Reading or social activity. Avoid TV or screens." },
    { time: "10:00 PM", activity: "Sleep", detail: "Sleep by 10 PM. Avoid daytime naps at all costs." },
  ],
};

/* ── Recipe Data ────────────────────────── */
const RECIPES = {
  vata: [
    {
      name: "Golden Milk (Haldi Doodh)",
      time: "10 min",
      benefit: "Calms nervous system, promotes deep sleep",
      ingredients: ["1 cup warm whole milk", "1 tsp turmeric", "½ tsp ashwagandha powder", "¼ tsp cardamom", "Pinch of black pepper", "1 tsp ghee", "Honey to taste"],
      steps: ["Warm milk on low heat", "Add turmeric, ashwagandha, cardamom, pepper", "Simmer 5 minutes stirring continuously", "Remove from heat, add ghee and honey", "Drink warm before bed"],
    },
    {
      name: "Vata-Balancing Khichdi",
      time: "30 min",
      benefit: "Easy to digest, grounding, nourishing",
      ingredients: ["½ cup basmati rice", "¼ cup mung dal (yellow)", "1 tbsp ghee", "1 tsp cumin seeds", "½ tsp turmeric", "½ tsp ginger (fresh)", "Salt to taste", "3 cups water"],
      steps: ["Wash rice and dal", "Heat ghee, add cumin seeds till they pop", "Add ginger, turmeric, rice and dal", "Add water and salt, bring to boil", "Simmer covered 20 mins till soft and porridge-like"],
    },
    {
      name: "Ashwagandha Energy Balls",
      time: "15 min",
      benefit: "Sustained energy, reduces anxiety and fatigue",
      ingredients: ["1 cup dates (pitted)", "½ cup almonds", "2 tbsp ashwagandha powder", "1 tbsp sesame seeds", "1 tsp cardamom", "Pinch of salt"],
      steps: ["Blend almonds to coarse powder", "Blend dates into paste", "Mix all ingredients together", "Roll into small balls", "Refrigerate 30 min and enjoy"],
    },
  ],
  pitta: [
    {
      name: "Cooling Coriander Lassi",
      time: "5 min",
      benefit: "Cools Pitta heat, aids digestion, refreshes",
      ingredients: ["1 cup plain yogurt", "½ cup water", "2 tbsp fresh coriander", "½ tsp cumin (roasted)", "Pinch of salt", "Few mint leaves", "Ice optional"],
      steps: ["Blend yogurt and water", "Add coriander, cumin, mint, salt", "Blend until smooth", "Strain if desired", "Serve cool (not ice cold)"],
    },
    {
      name: "Brahmi-Rose Tea",
      time: "10 min",
      benefit: "Calms mind, reduces inflammation, sharpens focus",
      ingredients: ["1 tsp brahmi powder", "1 tsp dried rose petals", "½ tsp fennel seeds", "1 tsp raw honey", "2 cups hot water"],
      steps: ["Bring water to near boil (not full boil)", "Add brahmi, rose petals, fennel", "Steep covered for 8 minutes", "Strain into cup", "Add honey when slightly cooled"],
    },
    {
      name: "Coconut-Mint Quinoa Bowl",
      time: "25 min",
      benefit: "Light, cooling, satisfying — perfect Pitta lunch",
      ingredients: ["1 cup quinoa", "½ cup coconut milk", "Cucumber (diced)", "Fresh mint", "Lime juice", "Coriander leaves", "Salt and pepper"],
      steps: ["Cook quinoa in coconut milk + water", "Let cool to room temperature", "Add cucumber, mint, coriander", "Dress with lime juice and salt", "Serve at room temperature"],
    },
  ],
  kapha: [
    {
      name: "Trikatu Ginger Tea",
      time: "10 min",
      benefit: "Boosts metabolism, clears congestion, stimulates digestion",
      ingredients: ["1 inch fresh ginger root", "¼ tsp black pepper", "¼ tsp long pepper (pippali)", "1 tsp honey", "2 cups water", "Lemon wedge"],
      steps: ["Slice ginger and bring to boil with water", "Add black pepper and pippali", "Simmer 8 minutes", "Strain and add lemon", "Add honey when cooled slightly"],
    },
    {
      name: "Spiced Lentil Soup",
      time: "35 min",
      benefit: "Light, warming, high protein — perfect for Kapha",
      ingredients: ["1 cup red lentils", "1 tbsp coconut oil", "1 tsp mustard seeds", "1 tsp turmeric", "1 tsp cumin", "1 tsp black pepper", "Fresh ginger (1 inch)", "Spinach (handful)", "4 cups water"],
      steps: ["Heat oil, add mustard seeds till they pop", "Add ginger, cumin, turmeric, pepper", "Add lentils and water", "Boil then simmer 25 minutes", "Add spinach in last 2 minutes, season and serve"],
    },
    {
      name: "Honey-Ginger Detox Drink",
      time: "5 min",
      benefit: "Morning detox, clears Ama (toxins), energizes",
      ingredients: ["1 tbsp raw honey", "Juice of ½ lemon", "½ tsp fresh ginger juice", "Pinch of cinnamon", "1 cup warm water"],
      steps: ["Warm water (not boiling)", "Squeeze lemon juice", "Add ginger juice and cinnamon", "Stir in honey last (not in hot water)", "Drink on empty stomach every morning"],
    },
  ],
};

/* ── State ──────────────────────────────── */
let quizAnswers    = {};
let quizResults    = null;
let currentQuestion = 0;

/* ══════════════════════════════════════════
   MAIN RENDER: PRAKRITI PAGE
══════════════════════════════════════════ */
function renderPrakritiPage() {
  const page = document.getElementById('page-prakriti');
  if (!page) return;

  page.innerHTML = `
    <div class="prakriti-wrap">
      <!-- Header -->
      <div class="prakriti-header">
        <button class="btn-back-prakriti" onclick="showPage('page-workspace')">← Back to Workspace</button>
        <div class="prakriti-header-title">🌿 Prakriti Analyzer</div>
        <div class="prakriti-header-sub">Discover Your Ayurvedic Body Constitution</div>
      </div>

      <!-- Content area -->
      <div class="prakriti-content" id="prakritiContent">
        ${renderQuizIntro()}
      </div>
    </div>
  `;
}

/* ── Quiz Intro ─────────────────────────── */
function renderQuizIntro() {
  return `
    <div class="quiz-intro">
      <div class="quiz-intro-icon">🪷</div>
      <h2 class="quiz-intro-title">What is Your Prakriti?</h2>
      <p class="quiz-intro-desc">
        Prakriti is your unique mind-body constitution — determined at birth by the balance of the three doshas:
        <strong>Vata</strong> (Space + Air), <strong>Pitta</strong> (Fire + Water), and <strong>Kapha</strong> (Earth + Water).
        Answer 15 simple questions to discover your dosha balance and receive personalized Ayurvedic guidance.
      </p>
      <div class="quiz-dosha-preview">
        <div class="qdp-card" style="border-color:#7eb8d444">
          <div class="qdp-icon">🌬</div>
          <div class="qdp-name" style="color:#7eb8d4">VATA</div>
          <div class="qdp-desc">Space + Air<br>Creative, Quick, Mobile</div>
        </div>
        <div class="qdp-card" style="border-color:#eda06a44">
          <div class="qdp-icon">🔥</div>
          <div class="qdp-name" style="color:#eda06a">PITTA</div>
          <div class="qdp-desc">Fire + Water<br>Sharp, Focused, Driven</div>
        </div>
        <div class="qdp-card" style="border-color:#80b84e44">
          <div class="qdp-icon">🌿</div>
          <div class="qdp-name" style="color:#80b84e">KAPHA</div>
          <div class="qdp-desc">Earth + Water<br>Calm, Steady, Nurturing</div>
        </div>
      </div>
      <button class="btn-start-quiz" onclick="startQuiz()">Begin Prakriti Analysis →</button>
    </div>
  `;
}

/* ── Start Quiz ─────────────────────────── */
function startQuiz() {
  quizAnswers     = {};
  currentQuestion = 0;
  renderQuestion(0);
}

/* ── Render Question ────────────────────── */
function renderQuestion(idx) {
  const q       = QUIZ_QUESTIONS[idx];
  const total   = QUIZ_QUESTIONS.length;
  const pct     = Math.round((idx / total) * 100);
  const content = document.getElementById('prakritiContent');

  content.innerHTML = `
    <div class="quiz-question-wrap">
      <!-- Progress -->
      <div class="quiz-progress-row">
        <span class="quiz-progress-label">Question ${idx + 1} of ${total}</span>
        <span class="quiz-progress-cat">${q.category}</span>
      </div>
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width:${pct}%"></div>
      </div>

      <!-- Question -->
      <div class="quiz-q-card">
        <div class="quiz-q-icon">${q.icon}</div>
        <div class="quiz-q-text">${q.question}</div>
      </div>

      <!-- Options -->
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option ${quizAnswers[idx] === i ? 'selected' : ''}"
            onclick="selectAnswer(${idx}, ${i}, ${opt.v}, ${opt.p}, ${opt.k})">
            <span class="quiz-option-letter">${String.fromCharCode(65+i)}</span>
            <span class="quiz-option-text">${opt.text}</span>
          </button>
        `).join('')}
      </div>

      <!-- Navigation -->
      <div class="quiz-nav">
        <button class="btn-quiz-nav" onclick="prevQuestion()" ${idx === 0 ? 'disabled' : ''}>← Previous</button>
        <button class="btn-quiz-nav btn-quiz-next" id="btnNext"
          onclick="nextQuestion()" ${quizAnswers[idx] === undefined ? 'disabled' : ''}>
          ${idx === total - 1 ? 'See My Results →' : 'Next →'}
        </button>
      </div>
    </div>
  `;
}

/* ── Answer selection ───────────────────── */
function selectAnswer(qIdx, optIdx, v, p, k) {
  quizAnswers[qIdx] = { optIdx, v, p, k };
  currentQuestion   = qIdx;

  // Update selected option visually
  document.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.classList.toggle('selected', i === optIdx);
  });

  // Enable next button
  const btnNext = document.getElementById('btnNext');
  if (btnNext) btnNext.disabled = false;
}

function nextQuestion() {
  if (quizAnswers[currentQuestion] === undefined) return;
  if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
    currentQuestion++;
    renderQuestion(currentQuestion);
  } else {
    calculateResults();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion(currentQuestion);
  }
}

/* ── Calculate Results ──────────────────── */
function calculateResults() {
  let v = 0, p = 0, k = 0;
  Object.values(quizAnswers).forEach(a => {
    v += a.v; p += a.p; k += a.k;
  });
  const total = v + p + k;
  const vPct  = Math.round((v / total) * 100);
  const pPct  = Math.round((p / total) * 100);
  const kPct  = Math.round((k / total) * 100);

  // Determine dominant dosha(s)
  const sorted = [
    { name: 'vata',  pct: vPct  },
    { name: 'pitta', pct: pPct  },
    { name: 'kapha', pct: kPct  },
  ].sort((a,b) => b.pct - a.pct);

  const primary   = sorted[0];
  const secondary = sorted[1];
  const isDual    = secondary.pct >= 25;

  quizResults = { v, p, k, vPct, pPct, kPct, primary, secondary, isDual, sorted };
  renderResults();
}

/* ── Render Results ─────────────────────── */
function renderResults() {
  const { vPct, pPct, kPct, primary, secondary, isDual } = quizResults;
  const pd = DOSHA_DATA[primary.name];
  const sd = DOSHA_DATA[secondary.name];
  const content = document.getElementById('prakritiContent');

  const constitutionName = isDual
    ? `${pd.name}-${sd.name} Type`
    : `${pd.name} Dominant`;

  content.innerHTML = `
    <div class="results-wrap">

      <!-- Hero result -->
      <div class="result-hero">
        <div class="result-hero-icon">${pd.emoji}${isDual ? sd.emoji : ''}</div>
        <div class="result-constitution">${constitutionName}</div>
        <div class="result-elements">${pd.element}${isDual ? ' + ' + sd.element : ''}</div>
      </div>

      <!-- Dosha bars -->
      <div class="result-bars">
        <div class="result-bar-row">
          <span class="result-bar-label" style="color:#7eb8d4">🌬 Vata</span>
          <div class="result-bar-track">
            <div class="result-bar-fill" style="width:${vPct}%;background:#7eb8d4" data-pct="${vPct}"></div>
          </div>
          <span class="result-bar-pct">${vPct}%</span>
        </div>
        <div class="result-bar-row">
          <span class="result-bar-label" style="color:#eda06a">🔥 Pitta</span>
          <div class="result-bar-track">
            <div class="result-bar-fill" style="width:${pPct}%;background:#eda06a" data-pct="${pPct}"></div>
          </div>
          <span class="result-bar-pct">${pPct}%</span>
        </div>
        <div class="result-bar-row">
          <span class="result-bar-label" style="color:#80b84e">🌿 Kapha</span>
          <div class="result-bar-track">
            <div class="result-bar-fill" style="width:${kPct}%;background:#80b84e" data-pct="${kPct}"></div>
          </div>
          <span class="result-bar-pct">${kPct}%</span>
        </div>
      </div>

      <!-- Description -->
      <div class="result-desc-card">
        <p>${pd.description}</p>
        ${isDual ? `<p style="margin-top:10px;opacity:.8">${sd.description}</p>` : ''}
      </div>

      <!-- Tab navigation -->
      <div class="result-tabs">
        <button class="result-tab active" onclick="switchTab('diet', this)">🍽 Diet</button>
        <button class="result-tab" onclick="switchTab('herbs', this)">🌿 Herbs</button>
        <button class="result-tab" onclick="switchTab('exercise', this)">🏃 Exercise</button>
        <button class="result-tab" onclick="switchTab('lifestyle', this)">☀ Lifestyle</button>
        <button class="result-tab" onclick="switchTab('dinacharya', this)">🕐 Dinacharya</button>
        <button class="result-tab" onclick="switchTab('recipes', this)">🍲 Recipes</button>
      </div>

      <div class="result-tab-content" id="tabContent">
        ${renderDietTab()}
      </div>

      <!-- Action buttons -->
      <div class="result-actions">
        <button class="btn-retake" onclick="startQuiz()">🔄 Retake Quiz</button>
        <button class="btn-download-pdf" onclick="downloadPDF()">⬇ Download My Report (PDF)</button>
      </div>

    </div>
  `;

  // Animate bars
  setTimeout(() => {
    document.querySelectorAll('.result-bar-fill').forEach(bar => {
      bar.style.transition = 'width 1.2s cubic-bezier(.4,0,.2,1)';
    });
  }, 100);
}

/* ── Tab switching ──────────────────────── */
function switchTab(tab, el) {
  document.querySelectorAll('.result-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  const content = document.getElementById('tabContent');
  const renders = { diet: renderDietTab, herbs: renderHerbsTab, exercise: renderExerciseTab, lifestyle: renderLifestyleTab, dinacharya: renderDinacharyaTab, recipes: renderRecipesTab };
  content.innerHTML = (renders[tab] || renderDietTab)();
}

function renderDietTab() {
  const pd = DOSHA_DATA[quizResults.primary.name];
  return `
    <div class="tab-section">
      <div class="tab-subsection">
        <div class="tab-sub-title" style="color:var(--green)">✅ Foods to Favor</div>
        <div class="tag-cloud">
          ${pd.diet.favor.map(f => `<span class="food-tag favor">${f}</span>`).join('')}
        </div>
      </div>
      <div class="tab-subsection">
        <div class="tab-sub-title" style="color:#e88080">❌ Foods to Avoid</div>
        <div class="tag-cloud">
          ${pd.diet.avoid.map(f => `<span class="food-tag avoid">${f}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderHerbsTab() {
  const pd = DOSHA_DATA[quizResults.primary.name];
  return `
    <div class="tab-section">
      <div class="herbs-grid">
        ${pd.herbs.map(h => `
          <div class="herb-card">
            <div class="herb-icon">🌿</div>
            <div class="herb-name">${h}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderExerciseTab() {
  const pd = DOSHA_DATA[quizResults.primary.name];
  return `
    <div class="tab-section">
      <div class="exercise-list">
        ${pd.exercise.map(e => `
          <div class="exercise-item">
            <span class="exercise-dot" style="background:${pd.color}"></span>
            <span>${e}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderLifestyleTab() {
  const pd = DOSHA_DATA[quizResults.primary.name];
  return `
    <div class="tab-section">
      <div class="lifestyle-list">
        ${pd.lifestyle.map((l, i) => `
          <div class="lifestyle-item">
            <span class="lifestyle-num" style="background:${pd.color}22;color:${pd.color}">${i+1}</span>
            <span>${l}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderDinacharyaTab() {
  const key   = quizResults.primary.name;
  const daily = DINACHARYA[key];
  return `
    <div class="tab-section">
      <div class="dinacharya-timeline">
        ${daily.map((item, i) => `
          <div class="dina-item">
            <div class="dina-time">${item.time}</div>
            <div class="dina-connector">
              <div class="dina-dot"></div>
              ${i < daily.length - 1 ? '<div class="dina-line"></div>' : ''}
            </div>
            <div class="dina-content">
              <div class="dina-activity">${item.activity}</div>
              <div class="dina-detail">${item.detail}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderRecipesTab() {
  const key     = quizResults.primary.name;
  const recipes = RECIPES[key];
  return `
    <div class="tab-section">
      ${recipes.map(r => `
        <div class="recipe-card">
          <div class="recipe-header">
            <div>
              <div class="recipe-name">🍲 ${r.name}</div>
              <div class="recipe-meta">⏱ ${r.time} &nbsp;·&nbsp; ${r.benefit}</div>
            </div>
          </div>
          <div class="recipe-body">
            <div class="recipe-col">
              <div class="recipe-col-title">Ingredients</div>
              <ul class="recipe-list">
                ${r.ingredients.map(i => `<li>${i}</li>`).join('')}
              </ul>
            </div>
            <div class="recipe-col">
              <div class="recipe-col-title">Method</div>
              <ol class="recipe-list">
                ${r.steps.map(s => `<li>${s}</li>`).join('')}
              </ol>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/* ═══════════════════════════════════════════
   PDF REPORT GENERATOR
═══════════════════════════════════════════ */
function downloadPDF() {
  if (!quizResults) return;
  const { vPct, pPct, kPct, primary, secondary, isDual } = quizResults;
  const pd    = DOSHA_DATA[primary.name];
  const daily = DINACHARYA[primary.name];
  const recs  = RECIPES[primary.name];

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<title>AI Vaidya — My Prakriti Report</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Lora',serif;background:#fff;color:#2d1a08;padding:40px;max-width:800px;margin:0 auto}
  h1{font-family:'Cinzel',serif;font-size:28px;color:#c8862a;text-align:center;letter-spacing:3px;margin-bottom:4px}
  h2{font-family:'Cinzel',serif;font-size:16px;color:#8b5e1a;letter-spacing:2px;margin:24px 0 10px;border-bottom:1px solid #e8c87a;padding-bottom:6px}
  h3{font-family:'Cinzel',serif;font-size:13px;color:#c8862a;margin:14px 0 6px}
  .subtitle{text-align:center;color:#7a5830;font-style:italic;font-size:13px;margin-bottom:30px}
  .constitution{text-align:center;font-family:'Cinzel',serif;font-size:22px;color:#2d1a08;margin:16px 0 6px;font-weight:700}
  .elements{text-align:center;color:#7a5830;font-size:13px;margin-bottom:20px}
  .bar-row{display:flex;align-items:center;gap:12px;margin-bottom:8px}
  .bar-label{width:90px;font-size:12px;font-family:'Cinzel',serif}
  .bar-track{flex:1;height:12px;background:#f5e8c8;border-radius:6px;overflow:hidden}
  .bar-fill{height:100%;border-radius:6px}
  .bar-pct{width:36px;font-size:12px;font-weight:600;text-align:right}
  .desc{background:#fdf6e8;border-left:3px solid #c8862a;padding:14px 18px;border-radius:4px;font-size:13.5px;line-height:1.8;margin:12px 0}
  .tag{display:inline-block;padding:3px 10px;border-radius:12px;font-size:11.5px;margin:3px}
  .tag-green{background:#e8f5e0;color:#558030;border:1px solid #a8d080}
  .tag-red{background:#fde8e8;color:#a03030;border:1px solid #f0a0a0}
  .dina-row{display:flex;gap:12px;margin-bottom:10px;align-items:flex-start}
  .dina-time{width:70px;font-size:11px;color:#8b5e1a;font-family:'Cinzel',serif;padding-top:1px;flex-shrink:0}
  .dina-act{font-weight:600;font-size:13px;color:#2d1a08}
  .dina-det{font-size:12px;color:#7a5830}
  .recipe-block{background:#fdf6e8;border:1px solid #e8c87a;border-radius:8px;padding:16px;margin-bottom:16px}
  .recipe-name{font-family:'Cinzel',serif;font-size:14px;color:#8b5e1a;margin-bottom:4px}
  .recipe-meta{font-size:11px;color:#a07848;font-style:italic;margin-bottom:10px}
  ul,ol{padding-left:18px}
  li{font-size:12.5px;margin-bottom:3px}
  .footer{text-align:center;margin-top:40px;padding-top:16px;border-top:1px solid #e8c87a;font-size:11px;color:#a07848;font-style:italic}
  .page-break{page-break-before:always}
</style>
</head>
<body>
<h1>🪷 AI VAIDYA</h1>
<div class="subtitle">Your Personalized Ayurvedic Prakriti Report</div>

<h2>Your Prakriti Constitution</h2>
<div class="constitution">${isDual ? `${pd.name}-${DOSHA_DATA[secondary.name].name} Type` : `${pd.name} Dominant`}</div>
<div class="elements">${pd.element}${isDual ? ' + ' + DOSHA_DATA[secondary.name].element : ''}</div>

<div class="bar-row"><div class="bar-label">🌬 Vata</div><div class="bar-track"><div class="bar-fill" style="width:${vPct}%;background:#7eb8d4"></div></div><div class="bar-pct">${vPct}%</div></div>
<div class="bar-row"><div class="bar-label">🔥 Pitta</div><div class="bar-track"><div class="bar-fill" style="width:${pPct}%;background:#eda06a"></div></div><div class="bar-pct">${pPct}%</div></div>
<div class="bar-row"><div class="bar-label">🌿 Kapha</div><div class="bar-track"><div class="bar-fill" style="width:${kPct}%;background:#80b84e"></div></div><div class="bar-pct">${kPct}%</div></div>

<div class="desc">${pd.description}</div>

<h2>Diet Recommendations</h2>
<h3>✅ Foods to Favor</h3>
<div>${pd.diet.favor.map(f=>`<span class="tag tag-green">${f}</span>`).join('')}</div>
<h3>❌ Foods to Avoid</h3>
<div>${pd.diet.avoid.map(f=>`<span class="tag tag-red">${f}</span>`).join('')}</div>

<h2>Beneficial Herbs</h2>
<div>${pd.herbs.map(h=>`<span class="tag tag-green">${h}</span>`).join('')}</div>

<h2>Exercise & Lifestyle</h2>
<h3>Recommended Exercise</h3>
<ul>${pd.exercise.map(e=>`<li>${e}</li>`).join('')}</ul>
<h3>Lifestyle Guidelines</h3>
<ul>${pd.lifestyle.map(l=>`<li>${l}</li>`).join('')}</ul>

<div class="page-break"></div>

<h2>Your Daily Routine (Dinacharya)</h2>
${daily.map(d=>`
<div class="dina-row">
  <div class="dina-time">${d.time}</div>
  <div><div class="dina-act">${d.activity}</div><div class="dina-det">${d.detail}</div></div>
</div>`).join('')}

<div class="page-break"></div>

<h2>Recommended Recipes</h2>
${recs.map(r=>`
<div class="recipe-block">
  <div class="recipe-name">🍲 ${r.name}</div>
  <div class="recipe-meta">⏱ ${r.time} · ${r.benefit}</div>
  <div style="display:flex;gap:20px;flex-wrap:wrap">
    <div style="flex:1;min-width:180px">
      <strong style="font-size:12px;font-family:'Cinzel',serif">Ingredients</strong>
      <ul style="margin-top:6px">${r.ingredients.map(i=>`<li>${i}</li>`).join('')}</ul>
    </div>
    <div style="flex:1;min-width:180px">
      <strong style="font-size:12px;font-family:'Cinzel',serif">Method</strong>
      <ol style="margin-top:6px">${r.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
    </div>
  </div>
</div>`).join('')}

<div class="footer">
  Generated by AI Vaidya · Not medical advice · Consult a qualified Ayurvedic practitioner for personalized treatment<br>
  BMS Institute of Technology & Management — AI Fusion Hackathon 2025
</div>
</body></html>`;

  const blob = new Blob([html], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'AI-Vaidya-Prakriti-Report.html';
  a.click();
  URL.revokeObjectURL(url);
  showToast('📄 Report downloaded! Open in browser and print as PDF.', 'success');
}
