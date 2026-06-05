// ==========================================================================
// PA DMV Practice Test - Application State & Logic (Vanilla JS)
// ==========================================================================

// Global Application State
let state = {
  currentView: 'dashboard', // dashboard, quiz, results, study
  activeQuizMode: null,      // signs, laws, exam
  quizQuestions: [],         // Active question set
  currentQuestionIndex: 0,   // Current question pointer
  selectedAnswers: [],       // Array storing user selections [index, index, ...]
  flaggedQuestions: new Set(), // Set of flagged question indices
  examTimeRemaining: 0,      // Seconds left for mock exam
  timerInterval: null,       // Interval reference for exam countdown
  currentLanguage: 'en',     // en, hi, gu
  translationCache: { hi: {}, gu: {} }, // Cache of translated questions
  stats: {
    testsTaken: 0,
    passedCount: 0,
    failedCount: 0,
    highScores: {
      signs: 0,
      laws: 0,
      exam: 0
    },
    history: [] // Array of { mode, score, total, passed, date }
  }
};

// ==========================================================================
// DOM Elements
// ==========================================================================
const views = {
  dashboard: document.getElementById('view-dashboard'),
  quiz: document.getElementById('view-quiz'),
  results: document.getElementById('view-results'),
  study: document.getElementById('view-study')
};

const navLinks = document.querySelectorAll('.nav-link');
const modalOverlay = document.getElementById('modal-stats-overlay');

// ==========================================================================
// App Initialization
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initLocalStorage();
  setupEventListeners();
  initTTS();
  showView('dashboard');
});

// Sync and Load Stats from LocalStorage
function initLocalStorage() {
  const savedStats = localStorage.getItem('pa_dmv_practice_stats');
  if (savedStats) {
    try {
      state.stats = JSON.parse(savedStats);
      // Ensure basic structure exists
      if (!state.stats.history) state.stats.history = [];
      if (!state.stats.highScores) {
        state.stats.highScores = { signs: 0, laws: 0, exam: 0 };
      }
    } catch (e) {
      console.error("Failed to parse local stats, resetting.", e);
      saveStats();
    }
  } else {
    saveStats();
  }
  
  // Clear old cache once to resolve any bad translations cached previously
  if (!localStorage.getItem('pa_dmv_cache_cleared_v3')) {
    localStorage.removeItem('pa_dmv_translation_cache');
    state.translationCache = { hi: {}, gu: {} };
    localStorage.setItem('pa_dmv_cache_cleared_v3', 'true');
  } else {
    // Load saved translation cache
    const savedCache = localStorage.getItem('pa_dmv_translation_cache');
    if (savedCache) {
      try {
        state.translationCache = JSON.parse(savedCache);
        if (!state.translationCache.hi) state.translationCache.hi = {};
        if (!state.translationCache.gu) state.translationCache.gu = {};
      } catch (e) {
        console.error("Failed to parse translation cache.", e);
      }
    }
  }

  // Load saved language
  const savedLang = localStorage.getItem('pa_dmv_current_language');
  if (savedLang) {
    state.currentLanguage = savedLang;
  }
  
  updateDashboardStatsUI();
}

function saveStats() {
  localStorage.setItem('pa_dmv_practice_stats', JSON.stringify(state.stats));
}

function saveTranslationCache() {
  localStorage.setItem('pa_dmv_translation_cache', JSON.stringify(state.translationCache));
}

// ==========================================================================
// Navigation & View Switching
// ==========================================================================
function showView(viewName) {
  stopSpeech();
  state.currentView = viewName;
  
  // Toggle active class on sections
  Object.keys(views).forEach(key => {
    if (key === viewName) {
      views[key].style.display = 'block';
      // Trigger reflow for transition
      views[key].offsetHeight;
      views[key].classList.add('active');
    } else {
      views[key].classList.remove('active');
      views[key].style.display = 'none';
    }
  });

  // Toggle active navigation link
  navLinks.forEach(link => {
    if (link.getAttribute('data-view') === viewName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Specific view entry hooks
  if (viewName === 'dashboard') {
    cleanupTimer();
    updateDashboardStatsUI();
  } else if (viewName === 'study') {
    cleanupTimer();
    renderStudyGuide();
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setupEventListeners() {
  // Navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = link.getAttribute('data-view');
      showView(targetView);
    });
  });

  // Stats Modal
  document.getElementById('btn-stats-toggle').addEventListener('click', openStatsModal);
  document.getElementById('btn-close-modal').addEventListener('click', closeStatsModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeStatsModal();
  });

  // Reset Stats
  document.getElementById('btn-reset-stats').addEventListener('click', () => {
    if (confirm("Are you sure you want to reset all your practice history and statistics? This cannot be undone.")) {
      resetStats();
    }
  });

  // Study Tab Switching
  const studyTabs = document.querySelectorAll('.study-tab-btn');
  studyTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      studyTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const targetContent = tab.getAttribute('data-tab');
      document.querySelectorAll('.study-tab-content').forEach(content => {
        if (content.id === `study-tab-${targetContent}`) {
          content.classList.add('active');
        } else {
          content.classList.remove('active');
        }
      });
    });
  });
}

// ==========================================================================
// Dashboard Stats UI Handler
// ==========================================================================
function updateDashboardStatsUI() {
  const { testsTaken, passedCount, history } = state.stats;
  
  // Calculate Pass Rate
  const passRate = testsTaken > 0 ? Math.round((passedCount / testsTaken) * 100) : 0;
  
  // Update dashboard counters
  document.getElementById('stat-total-tests').innerText = testsTaken;
  document.getElementById('stat-pass-rate').innerText = `${passRate}%`;
  document.getElementById('stat-passed-exams').innerText = passedCount;
  
  // Find highest score in mock exam
  const examHigh = state.stats.highScores.exam || 0;
  document.getElementById('stat-high-score').innerText = `${examHigh}/18`;
}

// ==========================================================================
// Quiz initialization & setup
// ==========================================================================

// Fisher-Yates Shuffle algorithm
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function startPractice(mode) {
  cleanupTimer();
  state.activeQuizMode = mode;
  state.currentQuestionIndex = 0;
  state.flaggedQuestions.clear();
  
  // Filter questions based on mode
  let filtered = questions.filter(q => q.category === mode);
  // Shuffle and select exactly 15 random questions
  let shuffled = shuffleArray(filtered);
  state.quizQuestions = shuffled.slice(0, Math.min(15, shuffled.length));
  
  // Reset user answers
  state.selectedAnswers = new Array(state.quizQuestions.length).fill(null);
  
  // Configure UI for Practice Mode (Hide timer, grid sidebar)
  document.getElementById('quiz-timer-container').style.display = 'none';
  document.getElementById('quiz-grid-layout').classList.remove('exam-mode');
  document.getElementById('exam-sidebar').style.display = 'none';
  
  // Set badges
  const badge = document.getElementById('quiz-mode-badge');
  badge.className = `quiz-badge ${mode}`;
  badge.innerText = mode === 'signs' ? 'Road Signs Practice' : 'Traffic Laws Practice';
  
  showView('quiz');
  renderQuestion();
}

function startMockExam() {
  cleanupTimer();
  state.activeQuizMode = 'exam';
  state.currentQuestionIndex = 0;
  state.flaggedQuestions.clear();
  
  // In PA DMV, Mock exam is 18 questions: 9 signs and 9 laws
  const signsPool = questions.filter(q => q.category === 'signs');
  const lawsPool = questions.filter(q => q.category === 'laws');
  
  const selectedSigns = shuffleArray(signsPool).slice(0, 9);
  const selectedLaws = shuffleArray(lawsPool).slice(0, 9);
  
  // Merge and shuffle together
  state.quizQuestions = shuffleArray([...selectedSigns, ...selectedLaws]);
  
  // Reset answers
  state.selectedAnswers = new Array(state.quizQuestions.length).fill(null);
  
  // Configure UI for Exam Mode (Show timer, grid sidebar)
  document.getElementById('quiz-timer-container').style.display = 'flex';
  document.getElementById('quiz-grid-layout').classList.add('exam-mode');
  document.getElementById('exam-sidebar').style.display = 'flex';
  
  const badge = document.getElementById('quiz-mode-badge');
  badge.className = 'quiz-badge exam';
  badge.innerText = 'PA DMV Mock Exam';
  
  // Set up timer (20 minutes = 1200 seconds)
  state.examTimeRemaining = 20 * 60;
  updateTimerUI();
  state.timerInterval = setInterval(countdownTimer, 1000);
  
  // Render sidebar question dot matrix
  renderExamSidebarGrid();
  
  showView('quiz');
  renderQuestion();
}

// ==========================================================================
// Quiz Gameplay & Rendering
// ==========================================================================
function renderQuestion() {
  stopSpeech();
  
  const currentQuestion = state.quizQuestions[state.currentQuestionIndex];
  if (!currentQuestion) return;
  
  const isPractice = state.activeQuizMode !== 'exam';
  
  // Ensure the language select reflects the current language
  const langSelect = document.getElementById('quiz-language-select');
  if (langSelect && langSelect.value !== state.currentLanguage) {
    langSelect.value = state.currentLanguage;
  }
  
  // Hide loader and show content at start
  const loader = document.getElementById('quiz-translation-loader');
  const wrapper = document.getElementById('quiz-question-content-wrapper');
  if (loader && wrapper) {
    loader.classList.remove('active');
    wrapper.style.display = 'block';
  }
  
  ensureTranslation(currentQuestion, state.currentLanguage, (renderedQuestion) => {
    // Update progress bar
    const total = state.quizQuestions.length;
    const progressPercent = Math.round(((state.currentQuestionIndex) / total) * 100);
    document.getElementById('quiz-progress-bar').style.width = `${progressPercent}%`;
    document.getElementById('quiz-progress-info').innerText = `Question ${state.currentQuestionIndex + 1} of ${total}`;
    
    // Set question text
    const questionTextEl = document.getElementById('quiz-question-text');
    questionTextEl.innerText = renderedQuestion.question;
    
    // Handle media/image display
    const mediaContainer = document.getElementById('quiz-media-container');
    if (renderedQuestion.image) {
      mediaContainer.style.display = 'flex';
      mediaContainer.innerHTML = `<img src="${renderedQuestion.image}" class="sign-img" alt="PA Traffic Sign">`;
    } else if (renderedQuestion.svg) {
      mediaContainer.style.display = 'flex';
      mediaContainer.innerHTML = renderedQuestion.svg;
    } else {
      mediaContainer.style.display = 'none';
      mediaContainer.innerHTML = '';
    }
    
    // Render options list
    const optionsList = document.getElementById('quiz-options-list');
    optionsList.innerHTML = '';
    
    const savedAnswer = state.selectedAnswers[state.currentQuestionIndex];
    const hasAnswered = savedAnswer !== null;
    
    renderedQuestion.options.forEach((optionText, index) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.setAttribute('aria-label', `Option ${String.fromCharCode(65 + index)}: ${optionText}`);
      
      // Set status classes if answered in practice mode
      if (hasAnswered) {
        btn.classList.add('disabled');
        btn.disabled = true;
        
        if (isPractice) {
          if (index === renderedQuestion.correctAnswer) {
            btn.classList.add('correct');
          } else if (index === savedAnswer) {
            btn.classList.add('incorrect');
          }
        } else {
          // In Exam Mode, just show selected state
          if (index === savedAnswer) {
            btn.classList.add('selected');
          }
        }
      }
      
      const badge = document.createElement('div');
      badge.className = 'option-badge';
      badge.innerText = String.fromCharCode(65 + index); // A, B, C, D
      
      const textSpan = document.createElement('span');
      textSpan.className = 'option-text';
      textSpan.innerText = optionText;
      
      btn.appendChild(badge);
      btn.appendChild(textSpan);
      
      // Add Click listener
      btn.addEventListener('click', () => {
        if (state.selectedAnswers[state.currentQuestionIndex] === null) {
          selectOption(index);
        }
      });
      
      optionsList.appendChild(btn);
    });
    
    // Practice feedback drawer handling
    const feedbackDrawer = document.getElementById('quiz-feedback-drawer');
    if (isPractice && hasAnswered) {
      const isCorrect = savedAnswer === renderedQuestion.correctAnswer;
      const statusHeader = document.getElementById('feedback-status-header');
      
      if (isCorrect) {
        statusHeader.className = 'feedback-status correct';
        statusHeader.innerHTML = '<i class="fas fa-check-circle"></i> Correct!';
      } else {
        statusHeader.className = 'feedback-status incorrect';
        statusHeader.innerHTML = '<i class="fas fa-times-circle"></i> Incorrect';
      }
      
      document.getElementById('feedback-explanation-text').innerText = renderedQuestion.explanation;
      feedbackDrawer.classList.add('active');
    } else {
      feedbackDrawer.classList.remove('active');
    }
    
    // Render bottom actions (Prev, Flag, Next/Submit buttons)
    renderActionControls();
    
    // In exam mode, update current dot highlight
    if (!isPractice) {
      updateExamSidebarGridHighlight();
    }
  });
}

function selectOption(selectedIndex) {
  const isPractice = state.activeQuizMode !== 'exam';
  state.selectedAnswers[state.currentQuestionIndex] = selectedIndex;
  
  // Redraw the question to show feedback states immediately
  renderQuestion();
  
  // In exam mode, update the sidebar dot
  if (!isPractice) {
    renderExamSidebarGrid();
  }
}

function renderActionControls() {
  const actionsContainer = document.getElementById('quiz-actions-container');
  actionsContainer.innerHTML = '';
  
  const isPractice = state.activeQuizMode !== 'exam';
  const total = state.quizQuestions.length;
  const isLastQuestion = state.currentQuestionIndex === total - 1;
  const hasAnswered = state.selectedAnswers[state.currentQuestionIndex] !== null;
  
  // 1. Previous Button
  const btnPrev = document.createElement('button');
  btnPrev.className = 'btn-secondary';
  btnPrev.innerHTML = '<i class="fas fa-chevron-left"></i> Previous';
  btnPrev.disabled = state.currentQuestionIndex === 0;
  btnPrev.addEventListener('click', prevQuestion);
  actionsContainer.appendChild(btnPrev);
  
  // 2. Flag Question Button (Only in Mock Exam Mode)
  if (!isPractice) {
    const btnFlag = document.createElement('button');
    const isFlagged = state.flaggedQuestions.has(state.currentQuestionIndex);
    btnFlag.className = `btn-flag-toggle ${isFlagged ? 'flagged' : ''}`;
    btnFlag.innerHTML = isFlagged 
      ? '<i class="fas fa-flag"></i> Flagged' 
      : '<i class="far fa-flag"></i> Flag Question';
    
    btnFlag.addEventListener('click', toggleFlagQuestion);
    actionsContainer.appendChild(btnFlag);
  }
  
  // 3. Next or Submit Button
  if (isPractice) {
    // In practice, show "Next" only after answering
    if (hasAnswered) {
      const btnNext = document.createElement('button');
      btnNext.className = 'btn-primary';
      if (isLastQuestion) {
        btnNext.innerHTML = 'Finish Practice <i class="fas fa-flag-checkered"></i>';
        btnNext.addEventListener('click', submitPracticeResult);
      } else {
        btnNext.innerHTML = 'Next Question <i class="fas fa-chevron-right"></i>';
        btnNext.addEventListener('click', nextQuestion);
      }
      actionsContainer.appendChild(btnNext);
    }
  } else {
    // In Exam, always show button
    const btnNext = document.createElement('button');
    btnNext.className = 'btn-primary';
    if (isLastQuestion) {
      btnNext.innerHTML = 'Review & Submit <i class="fas fa-flag-checkered"></i>';
      btnNext.addEventListener('click', () => {
        // Scroll user to sidebar submit or trigger confirmation
        if (confirm("You have reached the end of the exam. Would you like to submit your answers now?")) {
          submitExam();
        }
      });
    } else {
      btnNext.innerHTML = 'Next <i class="fas fa-chevron-right"></i>';
      btnNext.addEventListener('click', nextQuestion);
    }
    actionsContainer.appendChild(btnNext);
  }
}

// ==========================================================================
// Quiz navigation commands
// ==========================================================================
function prevQuestion() {
  if (state.currentQuestionIndex > 0) {
    state.currentQuestionIndex--;
    renderQuestion();
  }
}

function nextQuestion() {
  if (state.currentQuestionIndex < state.quizQuestions.length - 1) {
    state.currentQuestionIndex++;
    renderQuestion();
  }
}

function toggleFlagQuestion() {
  const idx = state.currentQuestionIndex;
  if (state.flaggedQuestions.has(idx)) {
    state.flaggedQuestions.delete(idx);
  } else {
    state.flaggedQuestions.add(idx);
  }
  renderQuestion();
  renderExamSidebarGrid();
}

function jumpToQuestion(idx) {
  state.currentQuestionIndex = idx;
  renderQuestion();
}

// ==========================================================================
// Exam Sidebar Grid dot-matrix
// ==========================================================================
function renderExamSidebarGrid() {
  const grid = document.getElementById('exam-grid');
  grid.innerHTML = '';
  
  state.quizQuestions.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = 'exam-nav-dot';
    dot.innerText = index + 1;
    
    // Determine status styling
    const isCurrent = index === state.currentQuestionIndex;
    const isAnswered = state.selectedAnswers[index] !== null;
    const isFlagged = state.flaggedQuestions.has(index);
    
    if (isCurrent) dot.classList.add('current');
    if (isAnswered) dot.classList.add('answered');
    if (isFlagged) dot.classList.add('flagged');
    
    dot.addEventListener('click', () => jumpToQuestion(index));
    grid.appendChild(dot);
  });
}

function updateExamSidebarGridHighlight() {
  const dots = document.querySelectorAll('.exam-nav-dot');
  dots.forEach((dot, index) => {
    if (index === state.currentQuestionIndex) {
      dot.classList.add('current');
    } else {
      dot.classList.remove('current');
    }
  });
}

// ==========================================================================
// Countdown Timer logic
// ==========================================================================
function countdownTimer() {
  if (state.examTimeRemaining > 0) {
    state.examTimeRemaining--;
    updateTimerUI();
  } else {
    timeUp();
  }
}

function updateTimerUI() {
  const timerBox = document.getElementById('quiz-timer');
  const minutes = Math.floor(state.examTimeRemaining / 60);
  const seconds = state.examTimeRemaining % 60;
  
  const formattedSec = seconds < 10 ? `0${seconds}` : seconds;
  timerBox.innerHTML = `<i class="far fa-clock"></i> ${minutes}:${formattedSec}`;
  
  // Style shifts
  timerBox.classList.remove('warning', 'danger');
  if (state.examTimeRemaining <= 3 * 60) {
    timerBox.classList.add('danger'); // Under 3 mins
  } else if (state.examTimeRemaining <= 7 * 60) {
    timerBox.classList.add('warning'); // Under 7 mins
  }
}

function timeUp() {
  cleanupTimer();
  alert("Time is up! Your mock exam will be submitted automatically.");
  submitExam();
}

function cleanupTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

// Quit Test Confirmations
document.getElementById('btn-quit-quiz').addEventListener('click', () => {
  const confirmMsg = state.activeQuizMode === 'exam' 
    ? "Are you sure you want to quit the mock exam? Your progress will be lost." 
    : "Exit this practice session? Your progress will not be saved.";
  
  if (confirm(confirmMsg)) {
    cleanupTimer();
    showView('dashboard');
  }
});

// ==========================================================================
// Submitting & Grading
// ==========================================================================
function submitPracticeResult() {
  // Practice results are just reviewed directly or saved
  // Let's grade the practice results and show results screen
  showResultsView();
}

function submitExam() {
  cleanupTimer();
  
  // Check if there are unanswered questions
  const unansweredCount = state.selectedAnswers.filter(ans => ans === null).length;
  if (unansweredCount > 0) {
    const confirmSubmit = confirm(`You have ${unansweredCount} unanswered questions left. Are you sure you want to submit?`);
    if (!confirmSubmit) {
      // Re-trigger timer
      state.timerInterval = setInterval(countdownTimer, 1000);
      return;
    }
  }
  
  showResultsView();
}

function calculateScore() {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  
  let breakdown = {
    signs: { correct: 0, total: 0 },
    laws: { correct: 0, total: 0 }
  };
  
  state.quizQuestions.forEach((question, index) => {
    const selected = state.selectedAnswers[index];
    const cat = question.category; // signs, laws
    
    breakdown[cat].total++;
    
    if (selected === null) {
      unansweredCount++;
    } else if (selected === question.correctAnswer) {
      correctCount++;
      breakdown[cat].correct++;
    } else {
      incorrectCount++;
    }
  });
  
  return {
    correct: correctCount,
    incorrect: incorrectCount,
    unanswered: unansweredCount,
    total: state.quizQuestions.length,
    breakdown
  };
}

function showResultsView() {
  const results = calculateScore();
  const percentage = Math.round((results.correct / results.total) * 100);
  
  // Determine Pass/Fail (In PA, 15/18 is the standard = 83.33%)
  let passed = false;
  if (state.activeQuizMode === 'exam') {
    passed = results.correct >= 15;
  } else {
    // For practice, let's use 80% passing standard
    passed = percentage >= 80;
  }
  
  // Record result in stats
  recordResult(state.activeQuizMode, results.correct, results.total, passed);
  
  // Update gauge circle
  const fill = document.getElementById('results-gauge-fill');
  fill.classList.remove('passed', 'failed');
  fill.classList.add(passed ? 'passed' : 'failed');
  
  // Set stroke dash offset based on score (radius=70, circumference=440)
  const offset = 440 - (440 * percentage) / 100;
  fill.style.strokeDashoffset = offset;
  
  // Set text
  document.getElementById('results-percentage').innerText = `${percentage}%`;
  document.getElementById('results-ratio').innerText = `${results.correct} of ${results.total} Correct`;
  
  // Status Badge
  const badge = document.getElementById('results-status');
  badge.className = `results-status-badge ${passed ? 'passed' : 'failed'}`;
  badge.innerText = passed ? 'Passed' : 'Failed';
  
  // Comment
  const comment = document.getElementById('results-comment-text');
  if (state.activeQuizMode === 'exam') {
    if (passed) {
      comment.innerText = "Congratulations! You passed the PA DMV Mock Exam. You are well prepared for the real learner's permit test!";
      createConfetti();
    } else {
      comment.innerText = "You did not achieve the required 15 correct answers to pass. Study the weak areas below and try again!";
    }
  } else {
    if (passed) {
      comment.innerText = "Great job! You passed this practice session. Keep exercising to maintain your score.";
      createConfetti();
    } else {
      comment.innerText = "Keep practicing! Review your incorrect answers below to master the material.";
    }
  }
  
  // Category Progress rows
  renderCategoryProgressRow('signs', results.breakdown.signs);
  renderCategoryProgressRow('laws', results.breakdown.laws);
  
  // Review answers list
  renderDetailedReviewList();
  
  showView('results');
}

function renderCategoryProgressRow(category, catData) {
  const row = document.getElementById(`results-breakdown-${category}`);
  if (catData.total > 0) {
    row.style.display = 'block';
    const percent = Math.round((catData.correct / catData.total) * 100);
    document.getElementById(`results-breakdown-val-${category}`).innerText = `${percent}% (${catData.correct}/${catData.total})`;
    document.getElementById(`results-breakdown-bar-${category}`).style.width = `${percent}%`;
  } else {
    row.style.display = 'none';
  }
}

// Detailed Review List at the end of the quiz
function renderDetailedReviewList() {
  const list = document.getElementById('results-review-list');
  list.innerHTML = '';
  
  state.quizQuestions.forEach((question, index) => {
    const selected = state.selectedAnswers[index];
    const isCorrect = selected === question.correctAnswer;
    
    let renderedQuestion = question;
    const lang = state.currentLanguage || 'en';
    if (lang !== 'en' && state.translationCache[lang] && state.translationCache[lang][question.id]) {
      renderedQuestion = state.translationCache[lang][question.id];
    }
    
    let qLabel = `Question ${index + 1}`;
    let yourAnsLabel = "Your Answer:";
    let correctAnsLabel = "Correct Answer:";
    let refLabel = "Reference / Explanation:";
    let tagText = question.category === 'signs' ? 'Road Sign' : 'Traffic Law';
    let skippedText = "Skipped / Unanswered";
    
    if (lang === 'hi') {
      qLabel = `प्रश्न ${index + 1}`;
      yourAnsLabel = "आपका उत्तर:";
      correctAnsLabel = "सही उत्तर:";
      refLabel = "संदर्भ / स्पष्टीकरण:";
      tagText = question.category === 'signs' ? 'सड़क संकेत' : 'यातायात नियम';
      skippedText = "छोड़ा गया / अनुत्तरित";
    } else if (lang === 'gu') {
      qLabel = `પ્રશ્ન ${index + 1}`;
      yourAnsLabel = "તમારો જવાબ:";
      correctAnsLabel = "સાચો જવાબ:";
      refLabel = "સંદર્ભ / સ્પષ્ટીકરણ:";
      tagText = question.category === 'signs' ? 'રોડ સાઇન' : 'ટ્રાફિક કાયદો';
      skippedText = "છોડી દીધેલું / અનુત્તરિત";
    }
    
    const card = document.createElement('div');
    card.className = `review-item-card ${isCorrect ? 'correct' : 'incorrect'}`;
    
    // Header
    const header = document.createElement('div');
    header.className = 'review-header';
    
    const qNum = document.createElement('div');
    qNum.className = `review-question-num ${isCorrect ? 'correct' : 'incorrect'}`;
    qNum.innerHTML = isCorrect 
      ? `<i class="fas fa-check-circle"></i> ${qLabel}` 
      : `<i class="fas fa-times-circle"></i> ${qLabel}`;
    
    const tag = document.createElement('span');
    tag.className = 'review-tag';
    tag.innerText = tagText;
    
    header.appendChild(qNum);
    header.appendChild(tag);
    card.appendChild(header);
    
    // Body
    const body = document.createElement('div');
    body.className = 'review-body';
    
    if (question.image) {
      const media = document.createElement('div');
      media.className = 'review-media';
      media.innerHTML = `<img src="${question.image}" class="sign-img-thumb" alt="PA Traffic Sign">`;
      body.appendChild(media);
    } else if (question.svg) {
      const media = document.createElement('div');
      media.className = 'review-media';
      media.innerHTML = question.svg;
      body.appendChild(media);
    }
    
    const info = document.createElement('div');
    info.className = 'review-info';
    
    const qText = document.createElement('div');
    qText.className = 'review-question-text';
    qText.innerText = renderedQuestion.question;
    info.appendChild(qText);
    
    // Answers comparison
    const userAnsLine = document.createElement('div');
    userAnsLine.className = `review-answer-line user-answer ${isCorrect ? 'correct' : 'incorrect'}`;
    const userSelectedText = selected !== null ? renderedQuestion.options[selected] : skippedText;
    userAnsLine.innerHTML = `<strong>${yourAnsLabel}</strong> ${userSelectedText}`;
    info.appendChild(userAnsLine);
    
    if (!isCorrect) {
      const correctAnsLine = document.createElement('div');
      correctAnsLine.className = 'review-answer-line correct-answer';
      correctAnsLine.innerHTML = `<strong>${correctAnsLabel}</strong> ${renderedQuestion.options[question.correctAnswer]}`;
      info.appendChild(correctAnsLine);
    }
    
    // Explanation
    const expl = document.createElement('div');
    expl.className = 'review-explanation';
    expl.innerHTML = `<strong>${refLabel}</strong> ${renderedQuestion.explanation}`;
    info.appendChild(expl);
    
    body.appendChild(info);
    card.appendChild(body);
    
    list.appendChild(card);
  });
}

// Result Recording & History Tracking
function recordResult(mode, score, total, passed) {
  // Update stats summary count
  state.stats.testsTaken++;
  if (passed) {
    state.stats.passedCount++;
  } else {
    state.stats.failedCount++;
  }
  
  // High scores tracking
  if (score > (state.stats.highScores[mode] || 0)) {
    state.stats.highScores[mode] = score;
  }
  
  // Push history item
  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  
  state.stats.history.unshift({
    mode,
    score,
    total,
    passed,
    date: dateStr
  });
  
  // Keep history limited to last 15 attempts
  if (state.stats.history.length > 15) {
    state.stats.history.pop();
  }
  
  saveStats();
}

// Confetti Effect
function createConfetti() {
  const colors = ['#06b6d4', '#3b82f6', '#10b981', '#f59e0b', '#f43f5e'];
  const particleCount = 70;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti-particle';
    
    // Randomize specs
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.width = `${Math.random() * 8 + 6}px`;
    particle.style.height = particle.style.width;
    
    // Speed & delay
    const duration = Math.random() * 3 + 2; // 2s - 5s
    const delay = Math.random() * 0.5;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;
    
    // Opacity
    particle.style.opacity = Math.random() * 0.7 + 0.3;
    
    document.body.appendChild(particle);
    
    // Cleanup particle
    setTimeout(() => {
      particle.remove();
    }, (duration + delay) * 1000);
  }
}

// ==========================================================================
// Stats Modal handlers
// ==========================================================================
function openStatsModal() {
  const modalHistory = document.getElementById('modal-history-list');
  modalHistory.innerHTML = '';
  
  // Render stats counters in modal
  document.getElementById('modal-stat-tests').innerText = state.stats.testsTaken;
  document.getElementById('modal-stat-passed').innerText = state.stats.passedCount;
  document.getElementById('modal-stat-failed').innerText = state.stats.failedCount;
  
  const passRate = state.stats.testsTaken > 0 ? Math.round((state.stats.passedCount / state.stats.testsTaken) * 100) : 0;
  document.getElementById('modal-stat-rate').innerText = `${passRate}%`;
  
  // Render history rows
  if (state.stats.history.length === 0) {
    modalHistory.innerHTML = '<div class="no-history-text">No test history recorded yet. Complete a quiz to see your progress!</div>';
  } else {
    state.stats.history.forEach(item => {
      const row = document.createElement('div');
      row.className = `history-item ${item.passed ? 'passed' : 'failed'}`;
      
      const labelDiv = document.createElement('div');
      labelDiv.className = 'history-mode';
      let modeName = item.mode === 'signs' ? 'Signs Practice' : item.mode === 'laws' ? 'Laws Practice' : 'Mock Exam';
      
      const icon = item.passed 
        ? '<i class="fas fa-check-circle" style="color: var(--accent-emerald)"></i>' 
        : '<i class="fas fa-times-circle" style="color: var(--accent-rose)"></i>';
      
      labelDiv.innerHTML = `${icon} ${modeName}`;
      
      const scoreDiv = document.createElement('div');
      scoreDiv.className = `history-score ${item.passed ? 'passed' : 'failed'}`;
      scoreDiv.innerText = `${item.score}/${item.total}`;
      
      const dateDiv = document.createElement('div');
      dateDiv.className = 'history-date';
      dateDiv.innerText = item.date;
      
      row.appendChild(labelDiv);
      row.appendChild(scoreDiv);
      row.appendChild(dateDiv);
      
      modalHistory.appendChild(row);
    });
  }
  
  modalOverlay.classList.add('active');
}

function closeStatsModal() {
  modalOverlay.classList.remove('active');
}

function resetStats() {
  state.stats = {
    testsTaken: 0,
    passedCount: 0,
    failedCount: 0,
    highScores: { signs: 0, laws: 0, exam: 0 },
    history: []
  };
  saveStats();
  updateDashboardStatsUI();
  closeStatsModal();
  alert("Statistics have been successfully reset.");
}

// ==========================================================================
// Study Center Reference Guide rendering
// ==========================================================================
function renderStudyGuide() {
  // 1. Render Road Signs Grid
  const signsGrid = document.getElementById('study-signs-grid');
  signsGrid.innerHTML = '';
  
  // Load all 107 signs from studySignsData
  studySignsData.forEach(sign => {
    const card = document.createElement('div');
    card.className = 'sign-ref-card';
    
    const media = document.createElement('div');
    media.className = 'sign-ref-media';
    media.innerHTML = `<img src="${sign.image}" class="sign-img-study" alt="${sign.name}">`;
    
    const title = document.createElement('h3');
    title.className = 'sign-ref-title';
    title.innerText = sign.name;
    
    const desc = document.createElement('p');
    desc.className = 'sign-ref-desc';
    desc.innerText = sign.description;
    
    card.appendChild(media);
    card.appendChild(title);
    card.appendChild(desc);
    
    signsGrid.appendChild(card);
  });

  // 2. Render Key Laws
  const lawsGrid = document.getElementById('study-laws-grid');
  lawsGrid.innerHTML = '';
  
  const lawsPool = questions.filter(q => q.category === 'laws');
  
  lawsPool.forEach(question => {
    const card = document.createElement('div');
    card.className = 'law-ref-card';
    
    const icon = document.createElement('div');
    icon.className = 'law-ref-icon';
    icon.innerHTML = '<i class="fas fa-balance-scale"></i>';
    
    const title = document.createElement('h3');
    title.className = 'law-ref-title';
    title.innerText = getSummaryLawTitle(question.question);
    
    const desc = document.createElement('p');
    desc.className = 'law-ref-desc';
    
    // Construct description containing explanation + correct answer
    const answerText = question.options[question.correctAnswer];
    desc.innerHTML = `<strong>Rule:</strong> ${answerText}<br><br>${question.explanation}`;
    
    card.appendChild(icon);
    card.appendChild(title);
    card.appendChild(desc);
    
    lawsGrid.appendChild(card);
  });
}

// Helper to extract a short sign name from full sentence option
function getTruncatedSignName(optionText) {
  if (optionText.toLowerCase().includes("stop")) return "Stop Sign";
  if (optionText.toLowerCase().includes("yield")) return "Yield Sign";
  if (optionText.toLowerCase().includes("speed limit")) return "Speed Limit Regulatory";
  if (optionText.toLowerCase().includes("left turns are prohibited")) return "No Left Turn";
  if (optionText.toLowerCase().includes("slippery when wet")) return "Slippery When Wet";
  if (optionText.toLowerCase().includes("divided highway begins")) return "Divided Highway Begins";
  if (optionText.toLowerCase().includes("merging traffic")) return "Merging Traffic";
  if (optionText.toLowerCase().includes("school zone")) return "School Zone / Crossing";
  if (optionText.toLowerCase().includes("keep right")) return "Keep Right";
  if (optionText.toLowerCase().includes("do not enter")) return "Do Not Enter";
  if (optionText.toLowerCase().includes("u-turn")) return "No U-Turn";
  if (optionText.toLowerCase().includes("railroad crossing")) return "Railroad Crossing Warning";
  if (optionText.toLowerCase().includes("slow-moving vehicle")) return "Slow-Moving Vehicle Emblem";
  if (optionText.toLowerCase().includes("warning sign")) return "Warning Sign Shape";
  return "Traffic Control Sign";
}

// Helper to extract a short law title from the long question
function getSummaryLawTitle(questionText) {
  if (questionText.toLowerCase().includes("bac")) {
    if (questionText.toLowerCase().includes("under 21")) return "Under 21 DUI limit";
    return "Adult BAC Limit";
  }
  if (questionText.toLowerCase().includes("junior")) {
    if (questionText.toLowerCase().includes("hours")) return "Junior License Curfew";
    return "Junior License Passenger Limits";
  }
  if (questionText.toLowerCase().includes("school bus")) return "Stopped School Bus Law";
  if (questionText.toLowerCase().includes("signal")) return "Turn Signaling Rules";
  if (questionText.toLowerCase().includes("headlights")) return "Windshield Wipers & Headlights";
  if (questionText.toLowerCase().includes("right turn on red") || questionText.toLowerCase().includes("right on red")) return "Right Turn on Red";
  if (questionText.toLowerCase().includes("four-way")) return "Four-Way Stop Right of Way";
  if (questionText.toLowerCase().includes("emergency vehicle")) return "Yielding to Emergency Vehicles";
  if (questionText.toLowerCase().includes("hand placement") || questionText.toLowerCase().includes("steering")) return "Steering Wheel Hand Placement";
  if (questionText.toLowerCase().includes("following distance")) return "Recommended Following Distance";
  if (questionText.toLowerCase().includes("hydroplane")) return "Handling Hydroplaning";
  if (questionText.toLowerCase().includes("work zone")) return "Speeding in Active Work Zones";
  if (questionText.toLowerCase().includes("seat belt") || questionText.toLowerCase().includes("seatbelt")) return "PA Seat Belt Regulations";
  return "Pennsylvania Driving Laws";
}

// Export functions for dashboard buttons or handlers
window.startPractice = startPractice;
window.startMockExam = startMockExam;
window.showView = showView;
window.toggleSpeech = toggleSpeech;

// ==========================================================================
// Translation Engine (Google Translate client API & cache logic)
// ==========================================================================
async function ensureTranslation(questionObj, lang, callback) {
  if (lang === 'en') {
    callback(questionObj);
    return;
  }
  
  if (state.translationCache[lang] && state.translationCache[lang][questionObj.id]) {
    callback(state.translationCache[lang][questionObj.id]);
    return;
  }
  
  // Show loader overlay
  const loader = document.getElementById('quiz-translation-loader');
  const wrapper = document.getElementById('quiz-question-content-wrapper');
  const loaderText = document.getElementById('translation-loader-text');
  
  if (loader && wrapper) {
    loader.classList.add('active');
    wrapper.style.display = 'none';
    if (loaderText) {
      loaderText.innerText = lang === 'hi' 
        ? "अनुवाद किया जा रहा है..." 
        : "અનુવાદ થઈ રહ્યો છે...";
    }
  }
  
  try {
    const translated = await translateQuestionOnline(questionObj, lang);
    // Only cache if the translation actually succeeded and is in the target language (different from original)
    if (translated && translated.question !== questionObj.question) {
      state.translationCache[lang][questionObj.id] = translated;
      saveTranslationCache();
    }
    
    if (loader && wrapper) {
      loader.classList.remove('active');
      wrapper.style.display = 'block';
    }
    
    callback(translated || questionObj);
  } catch (error) {
    console.error("Translation failed:", error);
    if (loader && wrapper) {
      loader.classList.remove('active');
      wrapper.style.display = 'block';
    }
    callback(questionObj);
  }
}

async function translateQuestionOnline(questionObj, lang) {
  const delimiter = " ||| ";
  const partsToTranslate = [
    questionObj.question,
    ...questionObj.options,
    questionObj.explanation || ""
  ];
  
  const joinedText = partsToTranslate.join(delimiter);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${lang}&dt=t&q=${encodeURIComponent(joinedText)}`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Google Translate HTTP error: ${response.status}`);
  }
  const data = await response.json();
  
  let translatedText = "";
  if (data && data[0]) {
    data[0].forEach(chunk => {
      if (chunk[0]) {
        translatedText += chunk[0];
      }
    });
  }
  
  if (!translatedText) return null;
  
  const splitParts = translatedText.split(/\s*\|\|\|\s*/);
  const expectedLength = partsToTranslate.length;
  
  let translatedQuestionText = questionObj.question;
  let translatedOptions = [...questionObj.options];
  let translatedExplanation = questionObj.explanation;
  
  if (splitParts.length >= expectedLength) {
    translatedQuestionText = splitParts[0].trim();
    translatedOptions = [];
    for (let i = 1; i <= questionObj.options.length; i++) {
      translatedOptions.push(splitParts[i].trim());
    }
    translatedExplanation = splitParts[questionObj.options.length + 1].trim();
  } else {
    console.warn("Delimited translation split mismatch. Length got:", splitParts.length, "expected:", expectedLength);
    if (splitParts.length > 0) {
      translatedQuestionText = splitParts[0].trim();
    }
    if (splitParts.length > 1) {
      translatedOptions = splitParts.slice(1, 1 + questionObj.options.length).map(o => o.trim());
      while (translatedOptions.length < questionObj.options.length) {
        translatedOptions.push(questionObj.options[translatedOptions.length]);
      }
    }
    if (splitParts.length > questionObj.options.length + 1) {
      translatedExplanation = splitParts[questionObj.options.length + 1].trim();
    }
  }
  
  return {
    id: questionObj.id,
    category: questionObj.category,
    question: translatedQuestionText,
    image: questionObj.image || null,
    svg: questionObj.svg || null,
    options: translatedOptions,
    correctAnswer: questionObj.correctAnswer,
    explanation: translatedExplanation
  };

// ==========================================================================

}

// Text-To-Speech (TTS) Engine & Voice Synthesizer
// ==========================================================================
let ttsVoiceEn = null;
let ttsVoiceHi = null;
let ttsVoiceGu = null;
let ttsRate = 1.0;
const synth = window.speechSynthesis;

function initTTS() {
  if (!synth) {
    console.warn("Speech Synthesis is not supported in this browser.");
    const ttsSettings = document.getElementById('quiz-tts-settings');
    if (ttsSettings) ttsSettings.style.display = 'none';
    const speakBtn = document.getElementById('btn-speak-question');
    if (speakBtn) speakBtn.style.display = 'none';
    return;
  }
  
  if (synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = loadVoices;
  }
  loadVoices();
  setupTTSListeners();
}

function loadVoices() {
  if (!synth) return;
  const voices = synth.getVoices();
  if (voices.length === 0) return;

  // 1. Find English Voice (prefer en-IN)
  let indianEnglish = voices.filter(v => v.lang.toLowerCase().replace('_', '-') === 'en-in');
  if (indianEnglish.length === 0) {
    indianEnglish = voices.filter(v => {
      const name = v.name.toLowerCase();
      const lang = v.lang.toLowerCase();
      return name.includes('india') || lang.includes('en-in') || name.includes('ravi') || name.includes('heera') || name.includes('neerja');
    });
  }
  if (indianEnglish.length > 0) {
    const preferred = indianEnglish.find(v => v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('online') || v.name.toLowerCase().includes('google'));
    ttsVoiceEn = preferred || indianEnglish[0];
  } else {
    let english = voices.filter(v => v.lang.toLowerCase().startsWith('en-') || v.lang.toLowerCase().startsWith('en_'));
    if (english.length > 0) {
      const usOrGb = english.find(v => v.lang.toLowerCase().includes('us') || v.lang.toLowerCase().includes('gb') || v.lang.toLowerCase().includes('uk'));
      ttsVoiceEn = usOrGb || english[0];
    } else {
      ttsVoiceEn = voices.find(v => v.default) || voices[0];
    }
  }

  // 2. Find Hindi Voice
  let hindiVoices = voices.filter(v => v.lang.toLowerCase().replace('_', '-') === 'hi-in');
  if (hindiVoices.length === 0) {
    hindiVoices = voices.filter(v => v.lang.toLowerCase().startsWith('hi') || v.name.toLowerCase().includes('hindi'));
  }
  if (hindiVoices.length > 0) {
    const preferred = hindiVoices.find(v => v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('online') || v.name.toLowerCase().includes('google') || v.name.toLowerCase().includes('kalpana') || v.name.toLowerCase().includes('hemant'));
    ttsVoiceHi = preferred || hindiVoices[0];
  }

  // 3. Find Gujarati Voice
  let gujaratiVoices = voices.filter(v => v.lang.toLowerCase().replace('_', '-') === 'gu-in');
  if (gujaratiVoices.length === 0) {
    gujaratiVoices = voices.filter(v => v.lang.toLowerCase().startsWith('gu') || v.name.toLowerCase().includes('gujarati'));
  }
  if (gujaratiVoices.length > 0) {
    const preferred = gujaratiVoices.find(v => v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('online') || v.name.toLowerCase().includes('google') || v.name.toLowerCase().includes('dhvani') || v.name.toLowerCase().includes('niranjan'));
    ttsVoiceGu = preferred || gujaratiVoices[0];
  }

  console.log("TTS Voices loaded: EN =", ttsVoiceEn?.name, "| HI =", ttsVoiceHi?.name, "| GU =", ttsVoiceGu?.name);
}

function setupTTSListeners() {
  const slider = document.getElementById('speech-rate-slider');
  const valDisplay = document.getElementById('speech-rate-val');
  if (slider && valDisplay) {
    slider.addEventListener('input', (e) => {
      ttsRate = parseFloat(e.target.value);
      valDisplay.innerText = `${ttsRate.toFixed(1)}x`;
      
      if (synth && synth.speaking) {
        speakCurrentQuestion();
      }
    });
  }
  
  const langSelect = document.getElementById('quiz-language-select');
  if (langSelect) {
    langSelect.value = state.currentLanguage;
    langSelect.addEventListener('change', (e) => {
      state.currentLanguage = e.target.value;
      localStorage.setItem('pa_dmv_current_language', state.currentLanguage);
      stopSpeech();
      renderQuestion();
    });
  }
}

function compileSpeechText(questionObj, speakLang) {
  let qText = questionObj.question;
  let oTexts = questionObj.options;
  
  const lang = speakLang || 'en';
  if (lang !== 'en' && state.translationCache[lang] && state.translationCache[lang][questionObj.id]) {
    const cached = state.translationCache[lang][questionObj.id];
    qText = cached.question;
    oTexts = cached.options;
  }
  
  let prefix = "Question. ";
  let optPrefix = "Option ";
  if (lang === 'hi') {
    prefix = "प्रश्न. ";
    optPrefix = "विकल्प ";
  } else if (lang === 'gu') {
    prefix = "પ્રશ્ન. ";
    optPrefix = "વિકલ્પ ";
  }
  
  let text = `${prefix}${qText}. `;
  oTexts.forEach((opt, idx) => {
    const letter = String.fromCharCode(65 + idx);
    text += `${optPrefix}${letter}. ${opt}. `;
  });
  
  return text;
}

function toggleSpeech() {
  if (!synth) return;
  if (synth.speaking) {
    stopSpeech();
  } else {
    speakCurrentQuestion();
  }
}

function speakCurrentQuestion() {
  if (!synth) return;
  
  synth.cancel();
  
  const currentQuestion = state.quizQuestions[state.currentQuestionIndex];
  if (!currentQuestion) return;
  
  const lang = state.currentLanguage || 'en';
  let voiceToUse = ttsVoiceEn;
  let speakLang = 'en-IN';
  
  if (lang === 'hi') {
    voiceToUse = ttsVoiceHi || ttsVoiceEn;
    speakLang = ttsVoiceHi ? 'hi-IN' : 'en-IN';
  } else if (lang === 'gu') {
    voiceToUse = ttsVoiceGu || ttsVoiceEn;
    speakLang = ttsVoiceGu ? 'gu-IN' : 'en-IN';
  }
  
  // If the voice selected is English, we must read the English text.
  // Otherwise, the English voice will skip Hindi/Gujarati characters and speak only "A B C D".
  const useEnglishText = voiceToUse && voiceToUse.lang.toLowerCase().startsWith('en');
  const speakText = compileSpeechText(currentQuestion, useEnglishText ? 'en' : lang);
  
  const utterance = new SpeechSynthesisUtterance(speakText);
  utterance.lang = speakLang;
  
  if (voiceToUse) {
    utterance.voice = voiceToUse;
  }
  utterance.rate = ttsRate;
  
  const btn = document.getElementById('btn-speak-question');
  if (btn) {
    btn.classList.add('speaking');
    btn.innerHTML = '<i class="fas fa-stop"></i>';
    btn.title = "Stop Reading";
    btn.setAttribute('aria-label', "Stop Reading");
  }
  
  utterance.onend = () => {
    resetSpeakButtonState();
  };
  
  utterance.onerror = (e) => {
    resetSpeakButtonState();
  };
  
  synth.speak(utterance);
}

function stopSpeech() {
  if (synth) {
    synth.cancel();
  }
  resetSpeakButtonState();
}

function resetSpeakButtonState() {
  const btn = document.getElementById('btn-speak-question');
  if (btn) {
    btn.classList.remove('speaking');
    btn.innerHTML = '<i class="fas fa-volume-up"></i>';
    btn.title = "Read Question Aloud";
    btn.setAttribute('aria-label', "Read Question Aloud");
  }
}