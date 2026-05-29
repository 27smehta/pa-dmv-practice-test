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
  currentLanguage: 'en',     // en, hi
  translationCache: { hi: {} }, // Cache of translated questions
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