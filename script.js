const questions = [
  {
    text: "In Korean business settings, the most respectful greeting for a first meeting is:",
    options: ["Handshake", "Bow", "Hug", "Wave"],
    answer: "B",
  },
  {
    text: "When giving a business card to a Korean partner, you should use:",
    options: ["One hand", "Both hands", "Left hand only", "Either hand"],
    answer: "B",
  },
  {
    text: "Korean business communication prefers to be:",
    options: ["Direct and frank", "Indirect and polite", "Casual and humorous", "Aggressive"],
    answer: "B",
  },
  {
    text: "South Korea scores high on Hofstede's dimension of:",
    options: ["Individualism", "Collectivism", "Low power distance", "Short-term orientation"],
    answer: "B",
  },
  {
    text: "In Korean business culture, you must address superiors and clients with:",
    options: ["Informal language", "Formal honorific language", "Nicknames", "First name only"],
    answer: "B",
  },
  {
    text: "In Korean meetings, you should sit:",
    options: ["Relaxed and leaning back", "Upright and formal", "Cross-legged", "With your feet on the table"],
    answer: "B",
  },
  {
    text: "Calling a Korean business partner by their first name without a title is considered:",
    options: ["Friendly", "Rude", "Professional", "Acceptable"],
    answer: "B",
  },
  {
    text: "Korean business culture highly values:",
    options: ["Individual creativity", "Hierarchy and etiquette", "Fast speed only", "Informality"],
    answer: "B",
  },
  {
    text: "The most iconic traditional food of South Korea is:",
    options: ["Sushi", "Kimchi", "Ramen", "Pho"],
    answer: "B",
  },
  {
    text: "Which of these is a common traditional Korean garment worn for formal events?",
    options: ["Kimono", "Hanbok", "Ao Dai", "Cheongsam"],
    answer: "B",
  },
  {
    text: "When exchanging gifts in Korean business, you should avoid:",
    options: ["Wrapping gifts in red or yellow", "Using white or black wrapping paper", "Giving practical items", "Offering the gift with both hands"],
    answer: "B",
  },
  {
    text: "In South Korea, the Lunar New Year is known as:",
    options: ["Chuseok", "Seollal", "Daeboreum", "Buddha's Birthday"],
    answer: "B",
  },
  {
    text: "Which multinational company is known for adapting its menu to include kimchi-flavored products in Korea?",
    options: ["Starbucks", "McDonald's", "Nike", "Apple"],
    answer: "B",
  },
  {
    text: 'The Korean concept of "jeong" refers to:',
    options: ["Strict rules", "Deep emotional bond and loyalty", "Fast-paced work culture", "Avoiding eye contact"],
    answer: "B",
  },
  {
    text: "When negotiating with Korean partners, it is important to:",
    options: ["Rush to close the deal quickly", "Build personal trust and relationships first", "Argue aggressively to win", "Ignore seniority"],
    answer: "B",
  },
  {
    text: "Which of these is a traditional Korean wedding robe worn by the bride?",
    options: ["Qipao", "Hwarot", "Sari", "Yukata"],
    answer: "B",
  },
  {
    text: "In Korean workplaces, the seniority system is based mainly on:",
    options: ["Merit only", "Age and position", "Creativity", "Casual friendships"],
    answer: "B",
  },
  {
    text: "Xiaomi's localization strategy in South Korea includes:",
    options: ["Ignoring local language needs", "Adding Korean language support and local features", "Selling only high-priced products", "Avoiding partnerships with local celebrities"],
    answer: "B",
  },
  {
    text: "The most important Korean harvest festival is:",
    options: ["Seollal", "Chuseok", "Christmas", "Children's Day"],
    answer: "B",
  },
  {
    text: "In Korean business meetings, silence is often seen as:",
    options: ["Awkward and negative", "A sign of thoughtfulness and respect", "Rude", "A sign of disagreement"],
    answer: "B",
  },
];

const letters = ["A", "B", "C", "D"];
const state = {
  answered: new Map(),
};

const quizList = document.querySelector("#quizList");
const totalCount = document.querySelector("#totalCount");
const answeredCount = document.querySelector("#answeredCount");
const accuracy = document.querySelector("#accuracy");
const progressText = document.querySelector("#progressText");
const scoreText = document.querySelector("#scoreText");
const progressFill = document.querySelector("#progressFill");
const backTop = document.querySelector("#backTop");

function createQuestionCard(question, index) {
  const card = document.createElement("article");
  card.className = "question-card";
  card.dataset.index = index;

  const optionButtons = question.options
    .map((option, optionIndex) => {
      const letter = letters[optionIndex];
      return `
        <button class="option" type="button" data-letter="${letter}" aria-label="${letter}. ${option}">
          <span class="option-letter">${letter}</span>
          <span>${option}</span>
        </button>
      `;
    })
    .join("");

  card.innerHTML = `
    <div class="question-meta">
      <span class="number-badge">${index + 1}</span>
      <span class="status-pill">Not Answered</span>
    </div>
    <h2 class="question-title">${question.text}</h2>
    <div class="options">${optionButtons}</div>
    <div class="answer-note">Correct answer: ${question.answer}. ${question.options[letters.indexOf(question.answer)]}</div>
  `;

  card.querySelectorAll(".option").forEach((button) => {
    button.addEventListener("click", () => selectAnswer(index, button.dataset.letter));
  });

  return card;
}

function selectAnswer(index, selectedLetter) {
  if (state.answered.has(index)) return;

  const question = questions[index];
  const card = quizList.querySelector(`[data-index="${index}"]`);
  const isCorrect = selectedLetter === question.answer;

  state.answered.set(index, isCorrect);
  card.classList.add("answered");
  card.querySelector(".status-pill").textContent = isCorrect ? "Correct" : "Reviewed";

  card.querySelectorAll(".option").forEach((button) => {
    const letter = button.dataset.letter;
    button.disabled = true;
    if (letter === question.answer) button.classList.add("correct");
    if (letter === selectedLetter && !isCorrect) button.classList.add("wrong");
  });

  updateStats();
}

function updateStats() {
  const completed = state.answered.size;
  const correct = Array.from(state.answered.values()).filter(Boolean).length;
  const percent = completed ? Math.round((correct / completed) * 100) : 0;
  const progress = Math.round((completed / questions.length) * 100);

  answeredCount.textContent = completed;
  accuracy.textContent = `${percent}%`;
  progressText.textContent = `Completed ${completed} / ${questions.length}`;
  scoreText.textContent = `Correct ${correct}`;
  progressFill.style.width = `${progress}%`;
}

function resetQuiz() {
  state.answered.clear();
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuiz() {
  totalCount.textContent = questions.length;
  quizList.innerHTML = "";
  questions.forEach((question, index) => {
    quizList.append(createQuestionCard(question, index));
  });
  updateStats();
}

document.querySelector("#startReview").addEventListener("click", () => {
  quizList.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#resetQuiz").addEventListener("click", resetQuiz);

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 420);
});

renderQuiz();
