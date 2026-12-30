/* ============================================
   HỌC VỚI MINT — App Logic v2
   9 screens, multiple courses, adaptive difficulty, progress tracking
   ============================================ */

// ========== STATE ==========
const state = {
  screen: "home",
  profile: { ...APP_DATA.profile },
  // Quiz state
  quizMode: null, // "topic" | "exam" | "random"
  studyTopicId: null, // topic open on the study screen
  hideMeanings: false, // vocabulary self-test on the study screen
  quizTopicId: null,
  quizExamId: null,
  quizQuestions: [],
  quizIndex: 0,
  quizAnswers: [],
  quizChecked: false,
  activeSlot: null, // blank the child picked to fill next (match and fill questions)
  quizStartTime: null,
  quizTimerInterval: null,
  quizElapsed: 0,
  // Adaptive difficulty
  consecutiveCorrect: 0,
  consecutiveWrong: 0,
  currentDifficulty: "easy",
  // Progress tracking (persisted in localStorage)
  progress: {},  // { lessonId: { started: bool, completed: bool, correct: n, total: n } }
  topicProgress: {}, // { topicId: { correct: n, total: n } }
  // Result
  lastResult: null,
  // UI
  theme: "light",
  nicknameModalOpen: false
};

// ========== HELPERS ==========
function ls(key, val) {
  try {
    if (val === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, val);
    return true;
  } catch(e) { return null; }
}

function lsObject(key) {
  try {
    const data = JSON.parse(ls(key));
    return data && typeof data === "object" ? data : null;
  } catch(e) { return null; }
}

// Escape text that comes from users or imported files before putting it in HTML
function esc(text) {
  return String(text).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function getToday() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function getProfile() {
  const saved = lsObject("mint-profile");
  if (saved) {
    Object.assign(state.profile, saved);
    // Older profiles never reset the today* counters, so they hold lifetime totals
    if (saved.todayDate === undefined) {
      state.profile.totalCorrect = saved.todayCorrect || 0;
      state.profile.totalAnswered = saved.todayTotal || 0;
    }
  }
  resetTodayIfNewDay();
}

function resetTodayIfNewDay() {
  const today = getToday();
  if (state.profile.todayDate === today) return;
  state.profile.todayDate = today;
  state.profile.todayCompleted = 0;
  state.profile.todayCorrect = 0;
  state.profile.todayTotal = 0;
  saveProfile();
}

function saveProfile() {
  ls("mint-profile", JSON.stringify(state.profile));
}

function loadProgress() {
  const saved = lsObject("mint-progress");
  if (!saved) return;
  state.progress = saved.progress || {};
  state.topicProgress = saved.topicProgress || {};
}

function saveProgress() {
  ls("mint-progress", JSON.stringify({ progress: state.progress, topicProgress: state.topicProgress }));
}

function getNickname() {
  return state.profile.nickname || "Học sinh chăm chỉ";
}

function getCourse() {
  return APP_DATA.courses.find(c => c.id === state.profile.courseId) || APP_DATA.courses[0];
}

function getTopic(topicId) {
  return APP_DATA.topics.find(t => t.id === topicId);
}

function getCourseTopics() {
  return APP_DATA.topics.filter(t => t.courseId === getCourse().id);
}

function getCourseExams() {
  return APP_DATA.exams.filter(e => e.courseId === getCourse().id);
}

function isInCourse(item) {
  return getTopic(item.topicId).courseId === getCourse().id;
}

function getCourseLessons() {
  return APP_DATA.lessons.filter(isInCourse);
}

function getCourseQuestions() {
  return APP_DATA.questions.filter(isInCourse);
}

function courseHasNotes() {
  return getCourseTopics().some(t => t.notes);
}

function getTopicQuestions(topicId) {
  return APP_DATA.questions.filter(q => q.topicId === topicId);
}

function countCourseLessons(status) {
  return getCourseLessons().filter(l => state.progress[l.id] && state.progress[l.id][status]).length;
}

function getJourneyPercent() {
  const total = getCourseLessons().length;
  return total > 0 ? Math.round(countCourseLessons("completed") / total * 100) : 0;
}

function getTopicProgress(topicId) {
  const tp = state.topicProgress[topicId];
  if (!tp || tp.total === 0) return 0;
  return Math.round(tp.correct / tp.total * 100);
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ========== THEME ==========
function initTheme() {
  const saved = ls("mint-theme");
  if (saved) state.theme = saved;
  applyTheme();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("btn-theme");
  if (btn) {
    btn.innerHTML = state.theme === "dark"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
}

function toggleTheme() {
  state.theme = state.theme === "light" ? "dark" : "light";
  applyTheme();
  ls("mint-theme", state.theme);
}

// ========== NAVIGATION ==========
// "Quay lại" always goes to the parent screen, never into a quiz that was left
const PARENT_SCREEN = { mode: "home", topics: "mode", study: "topics", exams: "mode" };

function go(screen) {
  stopSpeech();
  state.activeSlot = null;
  if (screen !== "quiz") clearInterval(state.quizTimerInterval);
  state.screen = screen;
  render();
  window.scrollTo(0, 0);
}

function goBack() {
  go(PARENT_SCREEN[state.screen] || "home");
}

// ========== ICONS ==========
const IC = {
  monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 0 20a15.3 15.3 0 0 1 0-20z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  shapes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 20 2 20"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="10" rx="2"/><line x1="6" y1="7" x2="6" y2="12"/><line x1="10" y1="7" x2="10" y2="12"/><line x1="14" y1="7" x2="14" y2="12"/><line x1="18" y1="7" x2="18" y2="12"/></svg>',
  "plus-minus": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="11"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="16" x2="15" y2="16"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  sprout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 20h10"/><path d="M12 20v-8"/><path d="M12 12c-3-3-7-2-7 1s4 4 7 1"/><path d="M12 12c3-3 7-2 7 1s-4 4-7 1"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.2" y1="4.2" x2="5.6" y2="5.6"/><line x1="18.4" y1="18.4" x2="19.8" y2="19.8"/><line x1="4.2" y1="19.8" x2="5.6" y2="18.4"/><line x1="18.4" y1="5.6" x2="19.8" y2="4.2"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>'
};

function ic(name) { return '<span class="ic">' + (IC[name] || '') + '</span>'; }

// ========== RENDER ENGINE ==========
function render() {
  resetTodayIfNewDay();
  const app = document.getElementById("app");
  const renderers = {
    home: renderHome,
    mode: renderMode,
    topics: renderTopics,
    study: renderStudy,
    exams: renderExams,
    quiz: renderQuiz,
    result: renderResult,
    progress: renderProgress,
    profile: renderProfile
  };
  const fn = renderers[state.screen];
  if (fn) {
    app.innerHTML = '<div class="screen active">' + fn() + '</div>';
    bindEvents();
    updateNav();
  }
}

function bindEvents() {
  document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", () => go(el.dataset.go));
  });
  document.querySelectorAll("[data-action]").forEach(el => {
    el.addEventListener("click", () => handleAction(el));
  });
  // File upload binding
  const fileInput = document.getElementById("file-input");
  if (fileInput) {
    fileInput.addEventListener("change", function() {
      if (this.files && this.files[0]) {
        handleFileUpload(this.files[0]);
      }
    });
  }
  // Drag and drop
  const uploadArea = document.getElementById("upload-area");
  if (uploadArea) {
    uploadArea.addEventListener("dragover", function(e) {
      e.preventDefault();
      this.classList.add("drag-over");
    });
    uploadArea.addEventListener("dragleave", function() {
      this.classList.remove("drag-over");
    });
    uploadArea.addEventListener("drop", function(e) {
      e.preventDefault();
      this.classList.remove("drag-over");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileUpload(e.dataTransfer.files[0]);
      }
    });
  }
}

function updateNav() {
  document.querySelectorAll(".bnav-item").forEach(el => {
    el.classList.toggle("active", el.dataset.nav === state.screen ||
      (el.dataset.nav === "learn" && ["mode","topics","study","exams"].includes(state.screen)));
  });
}

function handleAction(el) {
  const a = el.dataset.action;
  const v = el.dataset.value;
  switch(a) {
    case "set-nickname": openNicknameModal(); break;
    case "save-nickname": saveNickname(); break;
    case "close-modal": closeModal(); break;
    case "select-course": selectCourse(v); break;
    case "open-topic": openTopic(v); break;
    case "start-topic": startTopicQuiz(v); break;
    case "start-exam": startExamQuiz(v); break;
    case "start-random": startRandomQuiz(); break;
    case "select-choice": selectChoice(parseInt(v)); break;
    case "toggle-word": toggleOrderWord(parseInt(v)); break;
    case "toggle-option": toggleOption(parseInt(v)); break;
    case "pick-slot": pickSlot(parseInt(v)); break;
    case "fill-slot": fillSlot(parseInt(v)); break;
    case "set-true-false": setTrueFalse(...v.split("-").map(Number)); break;
    case "speak": speak(v); break;
    case "toggle-meanings": state.hideMeanings = !state.hideMeanings; render(); break;
    case "show-meaning": el.textContent = v; break;
    case "check-answer": checkAnswer(); break;
    case "next-question": nextQuestion(); break;
    case "quit-quiz": quitQuiz(); break;
    case "retry": retryQuiz(); break;
    case "review-wrong": reviewWrong(); break;
    case "go-home": go("home"); break;
    case "go-back": goBack(); break;
    case "clear-imported": clearImportedQuestions(); break;
  }
}

// ========== ENGLISH SPEECH ==========
function speak(text) {
  const synth = window.speechSynthesis;
  const showHelp = () => {
    const help = document.getElementById("speech-help");
    if (help) help.hidden = false;
  };
  // Voices load late in some browsers: an empty list does not mean there is no English voice
  const voices = synth ? synth.getVoices() : [];
  const voice = voices.find(v => /^en[-_]GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
  if (!synth || (voices.length && !voice)) return showHelp();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  if (voice) u.voice = voice;
  u.lang = voice ? voice.lang.replace("_", "-") : "en-GB";
  u.rate = 0.85;
  // Some browsers list a voice but stay silent: they end at once without ever starting
  const calledAt = Date.now();
  let started = false;
  u.onstart = () => { started = true; };
  u.onend = () => { if (!started && Date.now() - calledAt < 300) showHelp(); };
  u.onerror = e => { if (e.error !== "canceled" && e.error !== "interrupted") showHelp(); };
  synth.speak(u);
}

function stopSpeech() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function renderSpeakButton(text) {
  return '<button class="btn-speak" type="button" data-action="speak" data-value="' + esc(text) + '" aria-label="Nghe: ' + esc(text) + '">' + ic("volume") + '</button>';
}

function renderSpeechHelp() {
  return '<p class="speech-help" id="speech-help" role="status" hidden>Máy này chưa đọc được tiếng Anh. Bố mẹ đọc giúp con nhé.</p>';
}

// ========== NICKNAME MODAL ==========
function openNicknameModal() {
  state.nicknameModalOpen = true;
  render();
  const input = document.getElementById("nickname-input");
  if (input) input.focus();
}

function closeModal() {
  state.nicknameModalOpen = false;
  render();
}

function saveNickname() {
  const input = document.getElementById("nickname-input");
  if (input && input.value.trim()) {
    state.profile.nickname = input.value.trim().substring(0, 20);
    saveProfile();
  }
  closeModal();
}

function renderModal() {
  if (!state.nicknameModalOpen) return '';
  return '<div class="modal-overlay" data-action="close-modal">' +
    '<div class="modal-box" onclick="event.stopPropagation()">' +
    '<h3>Đặt biệt danh cho bé</h3>' +
    '<input id="nickname-input" type="text" class="modal-input" placeholder="Nhập biệt danh..." value="' + esc(state.profile.nickname || '') + '" maxlength="20">' +
    '<div class="modal-actions">' +
    '<button class="btn btn-outline btn-sm" data-action="close-modal">Hủy</button>' +
    '<button class="btn btn-primary btn-sm" data-action="save-nickname">Lưu</button>' +
    '</div></div></div>';
}

// ========== COURSES ==========
function selectCourse(courseId) {
  state.profile.courseId = courseId;
  state.currentDifficulty = "easy";
  state.consecutiveCorrect = 0;
  state.consecutiveWrong = 0;
  saveProfile();
  render();
}

function renderCoursePicker() {
  const current = getCourse().id;
  let h = '<div class="course-row" role="group" aria-label="Chọn môn học">';
  APP_DATA.courses.forEach(c => {
    const active = c.id === current;
    h += '<button class="course-chip' + (active ? ' active' : '') + '" type="button" aria-pressed="' + active + '" data-action="select-course" data-value="' + c.id + '">' + c.name + '</button>';
  });
  return h + '</div>';
}

// Topics that come from an outline are studied first, others go straight to practice
function openTopic(topicId) {
  if (!getTopic(topicId).notes) return startTopicQuiz(topicId);
  state.studyTopicId = topicId;
  go("study");
}

// ========== SCREEN: HOME ==========
function renderHome() {
  const nick = getNickname();
  const journey = getJourneyPercent();
  const completed = countCourseLessons("completed");
  const started = countCourseLessons("started");
  let h = '';

  // Greeting
  h += '<div class="home-greeting">';
  h += '<div class="greeting-row">';
  h += '<div><p class="greeting-hi">Chào bé ' + ic("sprout") + '</p>';
  h += '<h2 class="greeting-name">' + esc(nick) + '</h2>';
  h += '<p class="greeting-sub">Hôm nay mình học môn nào?</p></div>';
  h += '<button class="avatar-circle" style="background:' + state.profile.avatarColor + '" data-action="set-nickname" aria-label="Đổi biệt danh">';
  h += esc(nick.charAt(0).toUpperCase());
  h += '</button></div></div>';

  h += renderCoursePicker();

  // Journey card
  h += '<div class="journey-card">';
  h += '<div class="journey-header">' + ic("target") + ' <span>Hành trình môn ' + getCourse().name + '</span></div>';
  h += '<div class="progress-bar-lg"><div class="progress-fill-lg" style="width:' + journey + '%"></div></div>';
  h += '<div class="journey-stats">';
  h += '<span>' + journey + '% hoàn thành</span>';
  h += '<span>' + started + ' bắt đầu · ' + completed + ' xong</span>';
  h += '</div></div>';

  // CTA buttons
  h += '<div class="home-cta">';
  h += '<button class="btn btn-primary btn-lg" data-go="mode">' + ic("play") + ' Luyện ngay</button>';
  h += '<button class="btn btn-outline" data-action="start-random">' + ic("shuffle") + ' Luyện ngẫu nhiên</button>';
  h += '</div>';

  // Recent achievement
  h += '<div class="home-section">';
  h += '<h3 class="section-title">' + ic("award") + ' Thành tích hôm nay</h3>';
  h += '<div class="stats-row">';
  h += '<div class="stat-chip"><span class="stat-num">' + state.profile.todayCompleted + '</span><span class="stat-lbl">Bài xong</span></div>';
  h += '<div class="stat-chip"><span class="stat-num">' + state.profile.todayCorrect + '</span><span class="stat-lbl">Câu đúng</span></div>';
  h += '<div class="stat-chip"><span class="stat-num">' + state.profile.todayTotal + '</span><span class="stat-lbl">Tổng câu</span></div>';
  h += '</div></div>';

  // Suggestion
  const suggestion = getNextSuggestion();
  if (suggestion) {
    h += '<div class="home-section">';
    h += '<h3 class="section-title">' + ic("sprout") + ' Bài nên học tiếp</h3>';
    h += '<div class="suggestion-card card-click" data-action="open-topic" data-value="' + suggestion.topicId + '">';
    const topic = getTopic(suggestion.topicId);
    h += '<div class="sug-icon" style="background:' + (topic ? topic.color : '#3B82F6') + '">' + ic(topic ? topic.icon : 'book') + '</div>';
    h += '<div class="sug-info"><div class="sug-title">' + suggestion.title + '</div>';
    h += '<div class="sug-sub">' + (topic ? topic.name : '') + '</div></div>';
    h += '</div></div>';
  }

  h += renderModal();
  return h;
}

function getNextSuggestion() {
  const lessons = getCourseLessons();
  for (const lesson of lessons) {
    const p = state.progress[lesson.id];
    if (!p || !p.completed) return lesson;
  }
  return lessons[0];
}

// ========== SCREEN: MODE SELECT ==========
function renderMode() {
  let h = '<button class="btn-back" data-action="go-back">' + ic("back") + ' Quay lại</button>';
  h += '<h2 class="screen-title">Chọn cách học</h2>';
  h += '<div class="mode-cards">';

  h += '<div class="mode-card recommended card-click" data-go="topics">';
  h += '<div class="mode-icon" style="background:#3B82F6">' + ic("book") + '</div>';
  h += courseHasNotes()
    ? '<h3>Học theo đề cương</h3><p>Ôn câu hỏi đề cương, rồi luyện từng bài</p>'
    : '<h3>Học theo chủ đề</h3><p>Chọn chủ đề và luyện từng bài</p>';
  h += '<span class="badge badge-rec">Đề xuất</span>';
  h += '</div>';

  h += '<div class="mode-card card-click" data-go="exams">';
  h += '<div class="mode-icon" style="background:#10B981">' + ic("target") + '</div>';
  h += '<h3>Ôn thi học kỳ</h3>';
  h += '<p>Làm đề ôn ngắn, có tính giờ</p>';
  h += '</div>';

  h += '<div class="mode-card card-click" data-action="start-random">';
  h += '<div class="mode-icon" style="background:#F59E0B">' + ic("shuffle") + '</div>';
  h += '<h3>Luyện ngẫu nhiên</h3>';
  h += '<p>Bài tập ngẫu nhiên, tự điều chỉnh độ khó</p>';
  h += '</div>';

  h += '</div>';
  return h;
}

// ========== SCREEN: TOPICS ==========
function renderTopics() {
  let h = '<button class="btn-back" data-action="go-back">' + ic("back") + ' Quay lại</button>';
  h += '<h2 class="screen-title">' + (courseHasNotes() ? 'Đề cương ' : 'Chủ đề ') + getCourse().name + '</h2>';
  h += '<div class="topic-list">';
  getCourseTopics().forEach(t => {
    const qs = getTopicQuestions(t.id);
    const prog = getTopicProgress(t.id);
    h += '<div class="topic-card card-click" data-action="open-topic" data-value="' + t.id + '">';
    h += '<div class="topic-icon" style="background:' + t.color + '">' + ic(t.icon) + '</div>';
    h += '<div class="topic-body">';
    h += '<h3>' + t.name + '</h3>';
    h += '<p class="topic-desc">' + t.desc + '</p>';
    h += '<div class="topic-meta">';
    h += '<span>' + qs.length + ' câu</span>';
    h += '<div class="mini-bar"><div class="mini-fill" style="width:' + prog + '%;background:' + t.color + '"></div></div>';
    h += '<span>' + prog + '%</span>';
    h += '</div></div></div>';
  });
  h += '</div>';
  return h;
}

// ========== SCREEN: STUDY (outline questions and answers) ==========
function renderStudy() {
  const t = getTopic(state.studyTopicId);
  let h = '<button class="btn-back" data-action="go-back">' + ic("back") + ' Quay lại</button>';
  h += '<h2 class="screen-title">' + t.name + '</h2>';
  if (t.vocab) h += renderVocab(t.vocab);
  h += '<p class="study-sub">Con tự trả lời trước, rồi chạm vào câu hỏi để xem đáp án.' + (t.vocab ? ' Nghe mẫu rồi nói to theo để luyện nói nhé.' : '') + '</p>';
  t.notes.forEach(n => {
    h += '<details class="card note-card"><summary>' + n.question + '</summary>';
    h += '<ul class="note-answer">' + n.answer.map(line => Array.isArray(line)
      ? '<li class="say-line">' + renderSpeakButton(line[0]) + '<span><strong lang="en">' + esc(line[0]) + '</strong><br>' + line[1] + '</span></li>'
      : '<li>' + line + '</li>').join('') + '</ul>';
    if (n.extra) h += '<p class="note-extra">Đề cương không ghi đáp án câu này. Đây là phần gợi ý thêm, con hỏi lại thầy cô nhé.</p>';
    h += '</details>';
  });
  h += '<button class="btn btn-primary btn-lg" data-action="start-topic" data-value="' + t.id + '">' + ic("play") + ' Luyện câu hỏi</button>';
  return h;
}

function renderVocab(vocab) {
  const hide = state.hideMeanings;
  let h = renderSpeechHelp();
  h += '<h3 class="section-title">' + ic("book") + ' Từ vựng (' + vocab.length + ' từ)</h3>';
  h += '<p class="study-sub study-sub-tight">Chạm vào loa để nghe, rồi đọc to theo.</p>';
  h += '<button class="btn btn-outline btn-sm" data-action="toggle-meanings" aria-pressed="' + hide + '">' + (hide ? 'Hiện nghĩa' : 'Che nghĩa để tự kiểm tra') + '</button>';
  h += '<ul class="card word-list">';
  vocab.forEach(([en, vi]) => {
    h += '<li class="word-row">' + renderSpeakButton(en) + '<span class="word-en" lang="en">' + esc(en) + '</span>';
    h += hide
      ? '<button class="word-vi word-hidden" type="button" data-action="show-meaning" data-value="' + esc(vi) + '">Xem nghĩa</button>'
      : '<span class="word-vi">' + vi + '</span>';
    h += '</li>';
  });
  h += '</ul>';
  h += '<h3 class="section-title">' + ic("edit") + ' Mẫu câu</h3>';
  return h;
}

// ========== SCREEN: EXAMS ==========
function renderExams() {
  let h = '<button class="btn-back" data-action="go-back">' + ic("back") + ' Quay lại</button>';
  h += '<h2 class="screen-title">Đề ôn thi ' + getCourse().name + '</h2>';
  const guide = getCourse().examGuide;
  if (guide) {
    h += '<details class="card note-card"><summary>Bài thi gồm những gì?</summary>';
    h += '<ul class="note-answer">' + guide.map(line => '<li>' + line + '</li>').join('') + '</ul></details>';
  }

  [1, 2].forEach(sem => {
    const exams = getCourseExams().filter(e => e.semester === sem);
    if (!exams.length) return;
    h += '<h3 class="section-title">' + ic("star") + ' Học kỳ ' + sem + '</h3>';
    h += '<div class="exam-list">';
    exams.forEach(ex => {
      h += '<div class="exam-card card">';
      h += '<div class="exam-info"><h4>' + ex.title + '</h4>';
      h += '<div class="exam-meta">' + APP_DATA.examQuestions[ex.id].length + ' câu · ' + ic("clock") + ' ' + ex.duration + ' phút</div></div>';
      h += '<button class="btn btn-cta btn-sm" data-action="start-exam" data-value="' + ex.id + '">' + ic("play") + ' Làm</button>';
      h += '</div>';
    });
    h += '</div>';
  });
  return h;
}

// ========== QUIZ ENGINE ==========
function startTopicQuiz(topicId) {
  const qs = getTopicQuestions(topicId);
  if (!qs.length) return;
  state.quizMode = "topic";
  state.quizTopicId = topicId;
  state.quizExamId = null;
  state.quizQuestions = selectAdaptiveQuestions(qs, 8);
  state.quizIndex = 0;
  state.quizAnswers = new Array(state.quizQuestions.length).fill(null);
  state.quizChecked = false;
  state.quizStartTime = null;
  state.quizElapsed = 0;
  clearInterval(state.quizTimerInterval);
  state.quizTimerInterval = null;
  // Mark started
  const lessons = APP_DATA.lessons.filter(l => l.topicId === topicId);
  lessons.forEach(l => {
    if (!state.progress[l.id]) state.progress[l.id] = { started: false, completed: false, correct: 0, total: 0 };
    state.progress[l.id].started = true;
  });
  saveProgress();
  go("quiz");
}

function startExamQuiz(examId) {
  const exam = APP_DATA.exams.find(e => e.id === examId);
  if (!exam) return;
  const qIds = APP_DATA.examQuestions[examId] || [];
  const qs = qIds.map(id => APP_DATA.questions.find(q => q.id === id)).filter(Boolean);
  if (!qs.length) return;
  state.quizMode = "exam";
  state.quizExamId = examId;
  state.quizTopicId = null;
  state.quizQuestions = qs;
  state.quizIndex = 0;
  state.quizAnswers = new Array(qs.length).fill(null);
  state.quizChecked = false;
  state.quizStartTime = Date.now();
  state.quizElapsed = 0;
  clearInterval(state.quizTimerInterval);
  state.quizTimerInterval = setInterval(() => {
    state.quizElapsed = Math.floor((Date.now() - state.quizStartTime) / 1000);
    const timerEl = document.getElementById("quiz-timer");
    if (timerEl) timerEl.textContent = formatTime(state.quizElapsed);
  }, 1000);
  go("quiz");
}

function startRandomQuiz() {
  const all = getCourseQuestions();
  state.quizMode = "random";
  state.quizTopicId = null;
  state.quizExamId = null;
  state.consecutiveCorrect = 0;
  state.consecutiveWrong = 0;
  state.currentDifficulty = "easy";
  state.quizQuestions = selectAdaptiveQuestions(all, 10);
  state.quizIndex = 0;
  state.quizAnswers = new Array(state.quizQuestions.length).fill(null);
  state.quizChecked = false;
  state.quizStartTime = null;
  state.quizElapsed = 0;
  clearInterval(state.quizTimerInterval);
  state.quizTimerInterval = null;
  go("quiz");
}

const DIFFICULTIES = ["easy", "medium", "hard"];

// Shuffled questions, closest to the current difficulty first
function selectAdaptiveQuestions(pool, count) {
  const level = DIFFICULTIES.indexOf(state.currentDifficulty);
  const distance = q => Math.abs(DIFFICULTIES.indexOf(q.difficulty) - level);
  return shuffleArray(pool).sort((a, b) => distance(a) - distance(b)).slice(0, count);
}

// Re-pick the questions not yet shown so they follow the current difficulty
function adaptRemainingQuestions() {
  const seen = state.quizQuestions.slice(0, state.quizIndex + 1);
  const unseen = getCourseQuestions().filter(q => !seen.includes(q));
  const remaining = state.quizQuestions.length - seen.length;
  state.quizQuestions = [...seen, ...selectAdaptiveQuestions(unseen, remaining)];
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
}

// ========== SCREEN: QUIZ ==========
function renderQuiz() {
  const qs = state.quizQuestions;
  if (!qs.length) return '<p>Không có câu hỏi.</p>';
  const idx = state.quizIndex;
  const q = qs[idx];
  const total = qs.length;
  const pct = ((idx + (state.quizChecked ? 1 : 0)) / total * 100).toFixed(0);

  let label = "";
  if (state.quizMode === "topic") {
    const t = getTopic(state.quizTopicId);
    label = t ? t.name : "Luyện tập";
  } else if (state.quizMode === "exam") {
    const ex = APP_DATA.exams.find(e => e.id === state.quizExamId);
    label = ex ? ex.title : "Đề ôn thi";
  } else if (state.quizMode === "review") {
    label = "Ôn phần sai";
  } else {
    label = "Luyện ngẫu nhiên";
  }

  let h = '';
  // Header
  h += '<div class="quiz-top">';
  h += '<button class="btn-icon" data-action="quit-quiz" aria-label="Thoát">' + ic("x") + '</button>';
  h += '<div class="quiz-info"><span class="quiz-label">' + label + '</span>';
  if (state.quizMode === "exam") {
    h += '<span class="quiz-timer" id="quiz-timer">' + formatTime(state.quizElapsed) + '</span>';
  }
  h += '</div>';
  h += '<span class="quiz-count">Câu ' + (idx + 1) + '/' + total + '</span>';
  h += '</div>';

  // Progress
  h += '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>';

  // Question
  h += '<div class="card q-card">';
  h += '<div class="q-number">' + (idx + 1) + '</div>';
  if (q.skill) h += '<span class="q-skill">' + esc(q.skill) + '</span>';
  h += '<div class="q-text">' + esc(q.question) + '</div>';
  if (q.speak) {
    h += '<button class="btn btn-outline btn-listen" type="button" data-action="speak" data-value="' + esc(q.speak) + '">' + ic("volume") + ' Nghe</button>';
    h += renderSpeechHelp();
    h += '<details class="listen-text"><summary>Lời bài nghe (dành cho bố mẹ đọc)</summary><p lang="en">' + esc(q.speak) + '</p></details>';
  }
  if (q.picture) h += '<div class="q-picture" role="img" aria-label="Tranh minh họa">' + esc(q.picture) + '</div>';
  if (q.passage && q.type !== "fill") h += '<p class="q-passage" lang="en">' + esc(q.passage) + '</p>';

  if (q.type === "multiple-choice") {
    h += '<div class="choices">';
    q.options.forEach((opt, i) => {
      let cls = "choice-btn";
      if (state.quizChecked) {
        cls += " disabled";
        if (opt === q.correctAnswer) cls += " correct";
        else if (state.quizAnswers[idx] === i && q.options[i] !== q.correctAnswer) cls += " wrong";
      } else if (state.quizAnswers[idx] === i) {
        cls += " selected";
      }
      h += '<button class="' + cls + '" data-action="select-choice" data-value="' + i + '">';
      h += '<span class="choice-lbl">' + String.fromCharCode(65 + i) + '</span><span>' + esc(opt) + '</span></button>';
    });
    h += '</div>';
  } else if (q.type === "order") {
    h += renderOrderWords(q, state.quizAnswers[idx] || []);
  } else if (q.type === "multi") {
    h += renderMulti(q, state.quizAnswers[idx] || []);
  } else if (q.type === "true-false") {
    h += renderTrueFalse(q, state.quizAnswers[idx] || []);
  } else if (q.type === "match") {
    h += renderMatch(q, state.quizAnswers[idx] || []);
  } else if (q.type === "fill") {
    h += renderFill(q, state.quizAnswers[idx] || []);
  } else {
    let cls = "input-answer";
    if (state.quizChecked) {
      cls += isAnswerCorrect(q, state.quizAnswers[idx]) ? " correct" : " wrong";
    }
    const dis = state.quizChecked ? ' disabled' : '';
    const val = state.quizAnswers[idx] !== null ? state.quizAnswers[idx] : '';
    h += q.type === "text"
      ? '<input type="text" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" class="' + cls + ' input-text" id="input-answer" aria-label="Câu trả lời" placeholder="Viết tiếng Anh..." value="' + esc(val) + '"' + dis + '>'
      : '<input type="number" inputmode="numeric" class="' + cls + '" id="input-answer" placeholder="Nhập đáp án..." value="' + val + '"' + dis + '>';
  }

  // Feedback
  h += '<div id="feedback" class="feedback"></div>';
  h += '</div>';

  // Actions
  h += '<div class="quiz-actions">';
  if (!state.quizChecked) {
    h += '<button class="btn btn-primary" data-action="check-answer">Kiểm tra</button>';
  } else {
    h += (idx < total - 1)
      ? '<button class="btn btn-primary" data-action="next-question">Câu tiếp theo</button>'
      : '<button class="btn btn-cta" data-action="next-question">Xem kết quả</button>';
  }
  h += '</div>';

  return h;
}

// answer holds the positions in q.words, in the order the child tapped them
function renderOrderWords(q, answer) {
  const word = i => '<button class="order-word" type="button" lang="en" data-action="toggle-word" data-value="' + i + '"' + (state.quizChecked ? ' disabled' : '') + '>' + esc(q.words[i]) + '</button>';
  const cls = state.quizChecked ? (isAnswerCorrect(q, answer) ? ' correct' : ' wrong') : '';
  let h = '<div class="order-line' + cls + '" aria-label="Câu của con">';
  h += answer.length
    ? answer.map(word).join('') + '<span class="order-end">' + esc(q.correctAnswer.slice(-1)) + '</span>'
    : '<span class="order-empty">Chạm vào từng từ để xếp câu</span>';
  h += '</div><div class="order-bank" aria-label="Các từ còn lại">';
  h += q.words.map((w, i) => answer.includes(i) ? '' : word(i)).join('');
  return h + '</div>';
}

function toggleOrderWord(i) {
  if (state.quizChecked) return;
  const picked = state.quizAnswers[state.quizIndex] || [];
  const next = picked.includes(i) ? picked.filter(p => p !== i) : [...picked, i];
  state.quizAnswers[state.quizIndex] = next.length ? next : null;
  render();
}

// ========== QUESTIONS WITH SEVERAL ANSWERS ==========
// multi: answer holds the chosen positions in q.options.
// true-false, match, fill: answer[i] is the position in getChoices(q) chosen for slot i, null when empty.
const TRUE_FALSE = ["Đúng", "Sai"];
const SLOT_TYPES = ["true-false", "match", "fill"];

function getChoices(q) {
  return q.type === "true-false" ? TRUE_FALSE : q.choices;
}

function hasSeveralAnswers(q) {
  return q.type === "multi" || SLOT_TYPES.includes(q.type);
}

function isSlotCorrect(q, answer, slot) {
  return getChoices(q)[answer[slot]] === q.correctAnswer[slot];
}

function renderMulti(q, answer) {
  let h = '<p class="q-guide">Chọn tất cả các ý đúng.</p><div class="choices">';
  q.options.forEach((opt, i) => {
    const picked = answer.includes(i);
    const right = q.correctAnswer.includes(opt);
    let cls = "choice-btn", note = "";
    if (state.quizChecked) {
      cls += " disabled" + (right ? " correct" : picked ? " wrong" : "");
      if (right && !picked) note = '<span class="choice-note">Con chưa chọn</span>';
    } else if (picked) {
      cls += " selected";
    }
    h += '<button class="' + cls + '" type="button" role="checkbox" aria-checked="' + picked + '" data-action="toggle-option" data-value="' + i + '">';
    h += '<span class="choice-lbl choice-box">' + (picked ? ic("check") : '') + '</span><span>' + esc(opt) + note + '</span></button>';
  });
  return h + '</div>';
}

function renderTrueFalse(q, answer) {
  let h = '<ol class="slot-list">';
  q.rows.forEach((row, r) => {
    h += '<li class="slot-row"><p>' + (r + 1) + '. ' + esc(row) + '</p><div class="tf-group" role="group" aria-label="Ý ' + (r + 1) + '">';
    TRUE_FALSE.forEach((label, c) => {
      const picked = answer[r] === c;
      let cls = "tf-btn";
      if (state.quizChecked) cls += label === q.correctAnswer[r] ? " correct" : picked ? " wrong" : "";
      else if (picked) cls += " selected";
      h += '<button class="' + cls + '" type="button" aria-pressed="' + picked + '" data-action="set-true-false" data-value="' + r + '-' + c + '"' + (state.quizChecked ? ' disabled' : '') + '>' + label + '</button>';
    });
    h += '</div></li>';
  });
  return h + '</ol>';
}

function getActiveSlot(q, answer) {
  const isEmpty = i => answer[i] === undefined || answer[i] === null;
  if (state.activeSlot !== null && isEmpty(state.activeSlot)) return state.activeSlot;
  return q.correctAnswer.findIndex((_, i) => isEmpty(i));
}

function renderSlot(q, answer, slot, emptyText) {
  const choice = getChoices(q)[answer[slot]];
  let cls = "slot";
  if (state.quizChecked) cls += isSlotCorrect(q, answer, slot) ? " correct" : " wrong";
  else if (choice) cls += " filled";
  else if (slot === getActiveSlot(q, answer)) cls += " active";
  return '<button class="' + cls + '" type="button" aria-label="Ô ' + (slot + 1) + ': ' + (choice ? esc(choice) : 'còn trống') + '" data-action="pick-slot" data-value="' + slot + '"' + (state.quizChecked ? ' disabled' : '') + '>' + (choice ? esc(choice) : emptyText) + '</button>';
}

function renderBank(q, answer) {
  if (state.quizChecked) return '';
  const left = q.choices.map((text, i) => answer.includes(i) ? '' : '<button class="order-word bank-word" type="button" data-action="fill-slot" data-value="' + i + '">' + esc(text) + '</button>').join('');
  return left ? '<div class="order-bank slot-bank" aria-label="Các ý còn lại">' + left + '</div>' : '';
}

// The remaining choices open right under the slot being filled, so they stay in view on a phone
function renderMatch(q, answer) {
  const active = getActiveSlot(q, answer);
  let h = '<p class="q-guide">Chọn ý phù hợp cho từng câu. Muốn đổi thì chạm lại vào ô đó.</p><ol class="slot-list">';
  q.rows.forEach((row, i) => {
    h += '<li class="slot-row"><p>' + (i + 1) + '. ' + esc(row) + '</p>' + renderSlot(q, answer, i, i === active ? 'Chọn một ý dưới đây' : 'Chưa chọn');
    if (i === active) h += renderBank(q, answer);
    if (state.quizChecked && !isSlotCorrect(q, answer, i)) h += '<p class="slot-right">Đúng là: ' + esc(q.correctAnswer[i]) + '</p>';
    h += '</li>';
  });
  return h + '</ol>';
}

// Blanks are written (1), (2)... in q.passage
function renderFill(q, answer) {
  const text = esc(q.passage).replace(/\((\d)\)/g, (_, n) => {
    const slot = n - 1;
    const right = state.quizChecked && !isSlotCorrect(q, answer, slot) ? ' <strong class="slot-right">' + esc(q.correctAnswer[slot]) + '</strong>' : '';
    return renderSlot(q, answer, slot, '(' + n + ')') + right;
  });
  return '<p class="q-guide">Chạm vào một từ để điền vào ô đang sáng. Muốn đổi thì chạm lại vào ô đó.</p>' + renderBank(q, answer) + '<p class="q-passage fill-passage">' + text + '</p>';
}

function toggleOption(i) {
  if (state.quizChecked) return;
  const picked = state.quizAnswers[state.quizIndex] || [];
  const next = picked.includes(i) ? picked.filter(p => p !== i) : [...picked, i].sort((a, b) => a - b);
  state.quizAnswers[state.quizIndex] = next.length ? next : null;
  render();
}

function setSlot(slot, choice) {
  const q = state.quizQuestions[state.quizIndex];
  const next = q.correctAnswer.map((_, i) => (state.quizAnswers[state.quizIndex] || [])[i] ?? null);
  next[slot] = choice;
  state.quizAnswers[state.quizIndex] = next.some(c => c !== null) ? next : null;
  render();
}

function setTrueFalse(row, choice) {
  if (!state.quizChecked) setSlot(row, choice);
}

// Tapping a slot empties it and makes it the next one to fill
function pickSlot(slot) {
  if (state.quizChecked) return;
  state.activeSlot = slot;
  setSlot(slot, null);
}

function fillSlot(choice) {
  if (state.quizChecked) return;
  const slot = getActiveSlot(state.quizQuestions[state.quizIndex], state.quizAnswers[state.quizIndex] || []);
  if (slot < 0) return;
  state.activeSlot = null;
  setSlot(slot, choice);
}

// For the list of wrong questions: only the slots the child got wrong, one per line
function describeWrongSlots(q, answer, texts) {
  return texts.map((text, i) => isSlotCorrect(q, answer, i) ? "" : "\n" + (q.rows ? q.rows[i] : "Ô (" + (i + 1) + ")") + " → " + text).join("");
}

function getCorrectText(q, answer) {
  if (q.type === "multi") return q.correctAnswer.join("; ");
  if (SLOT_TYPES.includes(q.type)) return describeWrongSlots(q, answer || [], q.correctAnswer);
  return q.correctAnswer;
}

// Capital letters, punctuation and curly apostrophes do not count as mistakes
function normalizeText(text) {
  return String(text).toLowerCase().replace(/[\u2018\u2019`]/g, "'").replace(/[.,?!]/g, "").replace(/\s+/g, " ").trim();
}

function getAnswerText(q, answer) {
  if (answer === null) return q.type === "multiple-choice" || hasSeveralAnswers(q) ? "(chưa chọn)" : "(chưa nhập)";
  if (q.type === "multiple-choice") return q.options[answer];
  if (q.type === "order") return answer.map(i => q.words[i]).join(" ");
  if (q.type === "multi") return answer.map(i => q.options[i]).join("; ");
  if (SLOT_TYPES.includes(q.type)) return describeWrongSlots(q, answer, answer.map(i => getChoices(q)[i]));
  return answer;
}

function isAnswerCorrect(q, answer) {
  if (answer === null) return false;
  if (q.type === "multiple-choice") return q.options[answer] === q.correctAnswer;
  if (q.type === "multi") return answer.length === q.correctAnswer.length && answer.every(i => q.correctAnswer.includes(q.options[i]));
  if (SLOT_TYPES.includes(q.type)) return q.correctAnswer.every((_, i) => isSlotCorrect(q, answer, i));
  if (q.type === "text" || q.type === "order") {
    const given = normalizeText(getAnswerText(q, answer));
    return [q.correctAnswer, ...(q.accept || [])].some(a => normalizeText(a) === given);
  }
  return Number(answer) === Number(q.correctAnswer);
}

function selectChoice(i) {
  if (state.quizChecked) return;
  state.quizAnswers[state.quizIndex] = i;
  render();
}

function checkAnswer() {
  const idx = state.quizIndex;
  const q = state.quizQuestions[idx];

  if (q.type === "input" || q.type === "text") {
    const input = document.getElementById("input-answer");
    if (input) {
      const v = input.value.trim();
      if (!v) return;
      state.quizAnswers[idx] = v;
    }
  }
  if (q.type === "multiple-choice" && state.quizAnswers[idx] === null) return;
  if (q.type === "order" && (state.quizAnswers[idx] || []).length < q.words.length) return;

  if (hasSeveralAnswers(q)) {
    const answer = state.quizAnswers[idx];
    if (!answer || answer.includes(null)) return showFeedbackNote(q.type === "multi" ? "Con chọn ít nhất một ý nhé." : "Con làm hết các ô rồi mới kiểm tra nhé.");
  }

  state.quizChecked = true;

  // Check correctness
  const correct = isAnswerCorrect(q, state.quizAnswers[idx]);

  // Adaptive difficulty
  if (correct) {
    state.consecutiveCorrect++;
    state.consecutiveWrong = 0;
    if (state.consecutiveCorrect >= 3) state.currentDifficulty = "hard";
    else if (state.consecutiveCorrect >= 2) state.currentDifficulty = "medium";
  } else {
    state.consecutiveWrong++;
    state.consecutiveCorrect = 0;
    if (state.consecutiveWrong >= 2) state.currentDifficulty = "easy";
    else if (state.currentDifficulty === "hard") state.currentDifficulty = "medium";
  }

  render();

  // Show feedback
  const fb = document.getElementById("feedback");
  if (fb) {
    const msgs = correct
      ? ["Chính xác rồi!", "Giỏi quá!", "Đúng rồi nè!"]
      : ["Chưa đúng rồi, xem lại nhé!", "Sai rồi, không sao!"];
    const msg = msgs[Math.floor(Math.random() * msgs.length)];
    fb.className = "feedback show " + (correct ? "correct" : "wrong");
    let fbHtml = '<div class="fb-header">' + ic(correct ? "check" : "x") + ' ' + msg + '</div>';
    if (q.speak) fbHtml += '<div class="fb-explain">Bài nghe: ' + esc(q.speak) + '</div>';
    if (!correct && (q.type === "text" || q.type === "order")) fbHtml += '<div class="fb-explain">Đáp án: ' + esc(q.correctAnswer) + '</div>';
    fbHtml += '<div class="fb-explain">' + esc(q.explanation) + '</div>';
    if (!correct && q.hint) {
      fbHtml += '<div class="fb-hint">' + ic("sprout") + ' Gợi ý: ' + esc(q.hint) + '</div>';
    }
    fb.innerHTML = fbHtml;
  }
}

function showFeedbackNote(text) {
  const fb = document.getElementById("feedback");
  if (!fb) return;
  fb.className = "feedback show note";
  fb.textContent = text;
}

function nextQuestion() {
  stopSpeech();
  if (state.quizIndex < state.quizQuestions.length - 1) {
    if (state.quizMode === "random") adaptRemainingQuestions();
    state.quizIndex++;
    state.quizChecked = false;
    state.activeSlot = null;
    render();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  clearInterval(state.quizTimerInterval);
  const qs = state.quizQuestions;
  let correct = 0;
  const wrongList = [];
  const topicStats = {};
  const lessonStats = {};

  qs.forEach((q, i) => {
    const isCorrect = isAnswerCorrect(q, state.quizAnswers[i]);
    if (isCorrect) correct++;
    else wrongList.push({ question: q, userAnswer: state.quizAnswers[i], index: i });

    // Track topic progress
    if (!topicStats[q.topicId]) topicStats[q.topicId] = { correct: 0, total: 0 };
    topicStats[q.topicId].total++;
    if (isCorrect) topicStats[q.topicId].correct++;

    if (!lessonStats[q.lessonId]) lessonStats[q.lessonId] = { correct: 0, total: 0 };
    lessonStats[q.lessonId].total++;
    if (isCorrect) lessonStats[q.lessonId].correct++;
  });

  // Update progress
  Object.entries(topicStats).forEach(([tid, s]) => {
    if (!state.topicProgress[tid]) state.topicProgress[tid] = { correct: 0, total: 0 };
    state.topicProgress[tid].correct += s.correct;
    state.topicProgress[tid].total += s.total;
  });

  // Update profile
  state.profile.todayCompleted++;
  state.profile.todayCorrect += correct;
  state.profile.todayTotal += qs.length;
  state.profile.totalCompleted++;
  state.profile.totalCorrect += correct;
  state.profile.totalAnswered += qs.length;
  saveProfile();

  // A lesson is completed when at least half of its questions in this quiz are correct
  if (state.quizMode === "topic" && state.quizTopicId) {
    const lessons = APP_DATA.lessons.filter(l => l.topicId === state.quizTopicId);
    lessons.forEach(l => {
      const s = lessonStats[l.id];
      if (!s) return;
      const p = state.progress[l.id];
      p.correct += s.correct;
      p.total += s.total;
      if (s.correct / s.total >= 0.5) p.completed = true;
    });
  }
  saveProgress();

  state.lastResult = {
    correct, total: qs.length,
    percent: Math.round(correct / qs.length * 100),
    wrongList, topicStats,
    elapsed: state.quizElapsed,
    isExam: state.quizMode === "exam"
  };

  state.reviewQuestions = wrongList.map(w => w.question);
  go("result");
}

function quitQuiz() {
  clearInterval(state.quizTimerInterval);
  go(state.quizMode === "exam" ? "exams" : state.quizMode === "topic" ? "topics" : "home");
}

function retryQuiz() {
  if (state.quizMode === "topic" && state.quizTopicId) startTopicQuiz(state.quizTopicId);
  else if (state.quizMode === "exam" && state.quizExamId) startExamQuiz(state.quizExamId);
  else if (state.quizMode === "review") startReview(state.quizQuestions);
  else startRandomQuiz();
}

function reviewWrong() {
  if (!state.reviewQuestions.length) return go("home");
  startReview(state.reviewQuestions);
}

function startReview(questions) {
  state.quizMode = "review";
  state.quizQuestions = [...questions];
  state.quizIndex = 0;
  state.quizAnswers = new Array(state.quizQuestions.length).fill(null);
  state.quizChecked = false;
  go("quiz");
}

// ========== SCREEN: RESULT ==========
function renderResult() {
  const r = state.lastResult;
  if (!r) return '<p>Không có kết quả.</p>';
  const grade = r.percent >= 80 ? "good" : r.percent >= 50 ? "ok" : "bad";
  const msgs = {
    good: { t: "Xuất sắc!", s: "Con giỏi lắm, tiếp tục phát huy nhé!" },
    ok: { t: "Khá tốt!", s: "Cố gắng thêm chút nữa nhé!" },
    bad: { t: "Cần ôn thêm!", s: "Không sao, ôn lại rồi sẽ giỏi hơn!" }
  };

  let h = '<div class="result-hero">';
  if (r.isExam) h += '<p class="result-label">Kết quả đề ôn thi</p>';
  h += '<div class="score-circle ' + grade + '"><div class="score-num">' + r.correct + '/' + r.total + '</div>';
  h += '<div class="score-pct">' + r.percent + '%</div></div>';
  h += '<h2 class="result-msg">' + msgs[grade].t + '</h2>';
  h += '<p class="result-sub">' + msgs[grade].s + '</p>';
  if (r.isExam && r.elapsed) h += '<p class="result-time">' + ic("clock") + ' Thời gian: ' + formatTime(r.elapsed) + '</p>';
  h += '</div>';

  // Topic breakdown
  if (Object.keys(r.topicStats).length > 1) {
    h += '<div class="result-section"><h3 class="section-title">' + ic("chart") + ' Theo chủ đề</h3>';
    Object.entries(r.topicStats).forEach(([tid, s]) => {
      const t = getTopic(tid);
      const pct = Math.round(s.correct / s.total * 100);
      h += '<div class="topic-stat"><span>' + (t ? t.name : tid) + '</span>';
      h += '<div class="mini-bar"><div class="mini-fill" style="width:' + pct + '%;background:' + (t ? t.color : '#3B82F6') + '"></div></div>';
      h += '<span>' + s.correct + '/' + s.total + '</span></div>';
    });
    h += '</div>';
  }

  // Wrong answers
  if (r.wrongList.length > 0) {
    h += '<div class="result-section"><h3 class="section-title">' + ic("x") + ' Câu sai (' + r.wrongList.length + ')</h3>';
    r.wrongList.forEach(w => {
      const q = w.question;
      const userAns = getAnswerText(q, w.userAnswer);
      h += '<div class="card wrong-card">';
      h += '<div class="wrong-q">' + esc(q.question) + '</div>';
      if (q.speak) h += '<div class="wrong-detail">Bài nghe: ' + esc(q.speak) + '</div>';
      if (q.passage) h += '<div class="wrong-detail">' + esc(q.passage) + '</div>';
      h += '<div class="wrong-detail">Con chọn: ' + esc(userAns) + '</div>';
      h += '<div class="wrong-detail">Đáp án: <strong>' + esc(getCorrectText(q, w.userAnswer)) + '</strong></div>';
      h += '<div class="wrong-explain">' + esc(q.explanation) + '</div>';
      h += '</div>';
    });
    h += '</div>';
  }

  // Badge milestone
  if (r.percent >= 80 && state.profile.totalCompleted <= 3) {
    h += '<div class="badge-earned">' + ic("trophy") + ' Huy hiệu: Ngôi sao mới!</div>';
  }

  // Actions
  h += '<div class="result-actions">';
  h += '<button class="btn btn-primary" data-action="retry">' + ic("refresh") + ' Làm lại</button>';
  if (r.wrongList.length > 0) {
    h += '<button class="btn btn-outline" data-action="review-wrong">' + ic("book") + ' Ôn phần sai</button>';
  }
  if (state.quizMode === "topic" && getTopic(state.quizTopicId).notes) {
    h += '<button class="btn btn-outline" data-action="open-topic" data-value="' + state.quizTopicId + '">' + ic("book") + ' Xem lại đề cương</button>';
  }
  h += '<button class="btn btn-outline" data-action="go-home">' + ic("home") + ' Về trang chủ</button>';
  h += '</div>';
  return h;
}

// ========== SCREEN: PROGRESS ==========
function renderProgress() {
  let h = '<h2 class="screen-title">' + ic("chart") + ' Tiến bộ học tập</h2>';

  // Overview stats
  const totalDone = state.profile.totalAnswered;
  const totalCorrect = state.profile.totalCorrect;
  const avgPct = totalDone > 0 ? Math.round(totalCorrect / totalDone * 100) : 0;

  h += '<div class="progress-stats">';
  h += '<div class="pstat"><div class="pstat-num">' + state.profile.totalCompleted + '</div><div class="pstat-lbl">Bài đã làm</div></div>';
  h += '<div class="pstat"><div class="pstat-num">' + totalDone + '</div><div class="pstat-lbl">Câu đã làm</div></div>';
  h += '<div class="pstat accent"><div class="pstat-num">' + avgPct + '%</div><div class="pstat-lbl">Tỷ lệ đúng</div></div>';
  h += '</div>';

  // Per-topic progress
  h += '<div class="progress-section"><h3 class="section-title">' + ic("target") + ' Môn ' + getCourse().name + '</h3>';
  h += renderCoursePicker();
  getCourseTopics().forEach(t => {
    const tp = state.topicProgress[t.id];
    const pct = tp && tp.total > 0 ? Math.round(tp.correct / tp.total * 100) : 0;
    const total = tp ? tp.total : 0;
    h += '<div class="topic-prog">';
    h += '<div class="tp-header"><span class="tp-name">' + t.name + '</span><span class="tp-pct">' + pct + '% (' + (tp ? tp.correct : 0) + '/' + total + ')</span></div>';
    h += '<div class="mini-bar"><div class="mini-fill" style="width:' + pct + '%;background:' + t.color + '"></div></div>';
    h += '</div>';
  });
  h += '</div>';

  // Strongest / weakest
  const sorted = getCourseTopics().map(t => {
    const tp = state.topicProgress[t.id];
    return { name: t.name, pct: tp && tp.total > 0 ? Math.round(tp.correct / tp.total * 100) : -1 };
  }).filter(x => x.pct >= 0).sort((a, b) => b.pct - a.pct);

  if (sorted.length > 0) {
    h += '<div class="progress-section">';
    h += '<div class="strength-card good">' + ic("star") + ' Mạnh nhất: <strong>' + sorted[0].name + '</strong> (' + sorted[0].pct + '%)</div>';
    if (sorted.length > 1) {
      const weakest = sorted[sorted.length - 1];
      h += '<div class="strength-card weak">' + ic("sprout") + ' Cần luyện thêm: <strong>' + weakest.name + '</strong> (' + weakest.pct + '%)</div>';
    }
    h += '</div>';
  }

  if (totalDone === 0) {
    h += '<div class="empty-state">' + ic("sprout") + '<p>Chưa có dữ liệu. Hãy bắt đầu luyện tập nhé!</p>';
    h += '<button class="btn btn-primary" data-go="mode">' + ic("play") + ' Bắt đầu học</button></div>';
  }

  return h;
}

// ========== SCREEN: PROFILE ==========
function renderProfile() {
  const nick = getNickname();
  let h = '<div class="profile-header">';
  h += '<div class="profile-avatar" style="background:' + state.profile.avatarColor + '">' + esc(nick.charAt(0).toUpperCase()) + '</div>';
  h += '<h2>' + esc(nick) + '</h2>';
  h += '<button class="btn btn-outline btn-sm" data-action="set-nickname">' + ic("edit") + ' Đổi biệt danh</button>';
  h += '</div>';

  // Today goal
  h += '<div class="card profile-goal">';
  h += '<h3>' + ic("target") + ' Mục tiêu hôm nay</h3>';
  h += '<p>Hoàn thành 3 bài luyện tập</p>';
  h += '<div class="mini-bar"><div class="mini-fill" style="width:' + Math.min(100, Math.round(state.profile.todayCompleted / 3 * 100)) + '%;background:#10B981"></div></div>';
  h += '<span class="goal-text">' + state.profile.todayCompleted + ' / 3 bài</span>';
  h += '</div>';

  // Badges
  h += '<div class="profile-section"><h3 class="section-title">' + ic("award") + ' Huy hiệu</h3>';
  const badges = [];
  if (state.profile.totalCompleted >= 1) badges.push({ name: "Bước đầu tiên", icon: "sprout" });
  if (state.profile.totalCompleted >= 5) badges.push({ name: "Chăm chỉ", icon: "star" });
  if (state.profile.totalCompleted >= 10) badges.push({ name: "Siêu sao", icon: "trophy" });
  if (badges.length === 0) {
    h += '<p class="empty-text">Hoàn thành bài đầu tiên để nhận huy hiệu!</p>';
  } else {
    h += '<div class="badge-list">';
    badges.forEach(b => {
      h += '<div class="badge-chip">' + ic(b.icon) + ' ' + b.name + '</div>';
    });
    h += '</div>';
  }
  h += '</div>';

  // Lifetime stats
  h += '<div class="profile-section"><h3 class="section-title">' + ic("chart") + ' Tổng thành tích</h3>';
  h += '<div class="stats-row">';
  h += '<div class="stat-chip"><span class="stat-num">' + state.profile.totalCompleted + '</span><span class="stat-lbl">Bài xong</span></div>';
  h += '<div class="stat-chip"><span class="stat-num">' + state.profile.totalCorrect + '</span><span class="stat-lbl">Câu đúng</span></div>';
  h += '</div></div>';

  // Color picker
  h += '<div class="profile-section"><h3 class="section-title">' + ic("star") + ' Màu đại diện</h3>';
  h += '<div class="color-picker">';
  ["#3B82F6","#8B5CF6","#EC4899","#EF4444","#F59E0B","#10B981","#6366F1","#14B8A6"].forEach(c => {
    const sel = c === state.profile.avatarColor ? ' selected' : '';
    h += '<button class="color-dot' + sel + '" style="background:' + c + '" onclick="state.profile.avatarColor=\'' + c + '\';saveProfile();render();" aria-label="Chọn màu"></button>';
  });
  h += '</div></div>';

  // Upload questions
  h += '<div class="profile-section">';
  h += '<h3 class="section-title">' + ic("upload") + ' Thêm câu hỏi</h3>';
  h += '<p class="upload-desc">Tải lên file CSV hoặc JSON để thêm câu hỏi mới.</p>';
  h += '<div class="upload-area" id="upload-area">';
  h += '<input type="file" id="file-input" accept=".csv,.json" class="file-input" aria-label="Chọn file CSV hoặc JSON">';
  h += '<label for="file-input" class="upload-label">';
  h += ic("file") + ' <span>Chọn file .csv hoặc .json</span>';
  h += '</label>';
  h += '</div>';
  h += '<div id="upload-status"></div>';
  h += '<div class="upload-info">';
  h += '<details class="format-guide"><summary>Hướng dẫn định dạng</summary>';
  h += '<div class="format-content">';
  h += '<p><strong>CSV:</strong> Dòng đầu là header, các cột:</p>';
  h += '<code>id,topicId,lessonId,type,difficulty,question,options,correctAnswer,explanation,hint</code>';
  h += '<p>Cột <em>options</em> phân cách bằng dấu <code>|</code> (ví dụ: A|B|C|D)</p>';
  h += '<p><strong>JSON:</strong> Mảng các object, mỗi object có các trường như trên.</p>';
  h += '<p>Mã <em>topicId</em> của môn ' + getCourse().name + ':</p><ul>';
  getCourseTopics().forEach(t => { h += '<li><code>' + t.id + '</code> ' + t.name + '</li>'; });
  h += '</ul><p>Muốn đưa câu vào đề thi, thêm cột <code>examId</code>:</p><ul>';
  getCourseExams().forEach(e => { h += '<li><code>' + e.id + '</code> ' + e.title + '</li>'; });
  h += '</ul></div></details>';
  h += '</div>';
  // Show imported count
  const imported = getImportedQuestions().length;
  if (imported > 0) {
    h += '<div class="upload-result">' + ic("check") + ' Đang có ' + imported + ' câu đã nhập. Tổng: ' + APP_DATA.questions.length + ' câu.</div>';
    h += '<button class="btn btn-outline btn-sm" style="margin-top:10px" data-action="clear-imported">' + ic("trash") + ' Xóa câu đã nhập</button>';
  }
  h += '</div>';

  h += renderModal();
  return h;
}

// ========== FILE UPLOAD (CSV / JSON) ==========
function handleFileUpload(file) {
  if (!file) return;
  const name = file.name.toLowerCase();
  const reader = new FileReader();

  reader.onload = function(e) {
    const content = e.target.result;
    let questions = [];
    let error = null;

    try {
      if (name.endsWith('.json')) {
        questions = parseJSON(content);
      } else if (name.endsWith('.csv')) {
        questions = parseCSV(content);
      } else {
        error = "Chỉ hỗ trợ file .csv hoặc .json";
      }
    } catch (err) {
      error = "Lỗi đọc file: " + err.message;
    }

    if (!error && questions.length === 0) error = "Không tìm thấy câu hỏi hợp lệ trong file.";
    if (error) {
      showUploadStatus(uploadMessage("error", "x", error));
      return;
    }

    const { added, duplicates, errors } = addImportedQuestions(questions);
    const saved = added === 0 || saveImportedQuestions();

    let msg = "";
    if (added > 0) msg += uploadMessage("success", "check", "Đã thêm " + added + " câu hỏi thành công!");
    if (!saved) msg += uploadMessage("warn", "x", "Không lưu được trên thiết bị này, câu mới sẽ mất khi tải lại trang.");
    if (duplicates > 0) msg += uploadMessage("warn", "x", "Bỏ qua " + duplicates + " câu trùng id với câu đã có.");
    if (errors.length > 0) {
      msg += uploadMessage("warn", "x", errors.length + " câu bị lỗi: " + errors.slice(0, 3).join("; ") + (errors.length > 3 ? "..." : ""));
    }
    showUploadStatus(msg);
  };

  reader.readAsText(file, 'UTF-8');
}

function uploadMessage(kind, icon, text) {
  return '<div class="upload-' + kind + '">' + ic(icon) + ' <span>' + esc(text) + '</span></div>';
}

function showUploadStatus(html) {
  if (state.screen !== "profile") return;
  render();
  const statusEl = document.getElementById("upload-status");
  if (statusEl) statusEl.innerHTML = html;
}

function getImportedQuestions() {
  return APP_DATA.questions.filter(q => q.imported);
}

function addImportedQuestions(rawQuestions) {
  const result = { added: 0, duplicates: 0, errors: [] };
  rawQuestions.forEach((raw, i) => {
    const v = validateQuestion(raw, i);
    if (!v.ok) { result.errors.push(v.error); return; }
    const q = v.question;
    if (APP_DATA.questions.some(existing => existing.id === q.id)) { result.duplicates++; return; }
    q.imported = true;
    APP_DATA.questions.push(q);
    const examIds = APP_DATA.examQuestions[q.examId];
    if (Array.isArray(examIds)) examIds.push(q.id);
    result.added++;
  });
  return result;
}

function saveImportedQuestions() {
  return ls("mint-questions", JSON.stringify(getImportedQuestions())) === true;
}

function loadImportedQuestions() {
  const saved = lsObject("mint-questions");
  if (Array.isArray(saved)) addImportedQuestions(saved);
}

function clearImportedQuestions() {
  const ids = getImportedQuestions().map(q => q.id);
  if (!confirm("Xóa " + ids.length + " câu hỏi đã nhập?")) return;
  APP_DATA.questions = APP_DATA.questions.filter(q => !q.imported);
  Object.keys(APP_DATA.examQuestions).forEach(examId => {
    APP_DATA.examQuestions[examId] = APP_DATA.examQuestions[examId].filter(id => !ids.includes(id));
  });
  saveImportedQuestions();
  render();
}

function parseJSON(content) {
  const data = JSON.parse(content);
  if (Array.isArray(data)) return data;
  if (data.questions && Array.isArray(data.questions)) return data.questions;
  return [];
}

function parseCSV(content) {
  const lines = content.split(/\r?\n/).filter(line => line.trim());
  if (lines.length < 2) return [];

  const headers = parseCSVLine(lines[0]);
  const questions = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length < 2) continue;

    const obj = {};
    headers.forEach((h, idx) => {
      obj[h.trim()] = (values[idx] || '').trim();
    });

    // Convert options from pipe-separated string to array
    if (obj.options && typeof obj.options === 'string') {
      obj.options = obj.options.split('|').map(o => o.trim()).filter(Boolean);
    }

    questions.push(obj);
  }

  return questions;
}

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function validateQuestion(q, index) {
  const fail = reason => ({ ok: false, error: 'Dòng ' + (index + 1) + ': ' + reason });
  if (!q || typeof q !== 'object') return fail('không phải câu hỏi hợp lệ');

  const text = field => q[field] === undefined || q[field] === null ? '' : String(q[field]).trim();
  for (const field of ['id', 'topicId', 'type', 'question', 'correctAnswer']) {
    if (!text(field)) return fail('thiếu trường "' + field + '"');
  }

  if (!getTopic(text('topicId'))) {
    return fail('topicId "' + text('topicId') + '" không tồn tại');
  }

  const type = text('type');
  const correctAnswer = text('correctAnswer');
  let options = [];
  if (type === 'multiple-choice') {
    const raw = Array.isArray(q.options) ? q.options : text('options').split('|');
    options = raw.map(o => String(o).trim()).filter(Boolean);
    if (options.length < 2) return fail('multiple-choice cần ít nhất 2 options');
    if (!options.includes(correctAnswer)) return fail('correctAnswer không nằm trong options');
  } else if (type === 'input') {
    if (!Number.isFinite(Number(correctAnswer))) return fail('câu dạng input cần correctAnswer là số');
  } else {
    return fail('type phải là "multiple-choice" hoặc "input"');
  }

  // Build clean question object
  const clean = {
    id: text('id'),
    topicId: text('topicId'),
    lessonId: text('lessonId'),
    type: type,
    difficulty: DIFFICULTIES.includes(text('difficulty')) ? text('difficulty') : 'easy',
    question: text('question'),
    correctAnswer: correctAnswer,
    explanation: text('explanation'),
    hint: text('hint')
  };
  if (type === 'multiple-choice') clean.options = options;
  if (text('examId')) clean.examId = text('examId');

  return { ok: true, question: clean };
}

// ========== INIT ==========
function initApp() {
  getProfile();
  loadProgress();
  loadImportedQuestions();
  initTheme();
  if (window.speechSynthesis) window.speechSynthesis.getVoices(); // start loading voices
  render();

  document.getElementById("btn-theme").addEventListener("click", toggleTheme);

  document.querySelectorAll(".bnav-item").forEach(el => {
    el.addEventListener("click", function() {
      const nav = this.dataset.nav;
      if (nav === "learn") go("mode");
      else go(nav);
    });
  });

  document.querySelector(".nav-logo").addEventListener("click", () => go("home"));
}

document.addEventListener("DOMContentLoaded", initApp);
