// 🎯 GAME STATE
let currentLevel = 1;
let currentQuestion = 0;
let score = 0;
let streak = 0;
let timer;
let timeLeft = 3;
let wrongAttempts = 0;
let startTime;
let totalQuestions = 0;
let lives = 3;
let gameOver = false;
let comebackStreak = 0;

// 🏆 ACHIEVEMENTS SYSTEM
let achievements = {
  firstBlood: {
    unlocked: false,
    name: 'First Blood!',
    desc: 'Jawab pertanyaan pertama dengan benar',
    icon: '🩸',
  },
  perfectLevel: {
    unlocked: false,
    name: 'Level Sempurna!',
    desc: 'Selesaikan level dengan nilai sempurna',
    icon: '⭐',
  },
  speedDemon: {
    unlocked: false,
    name: 'Speed Demon!',
    desc: 'Jawab 3 pertanyaan dalam waktu < 3 detik',
    icon: '⚡',
  },
  comebackKing: {
    unlocked: false,
    name: 'Comeback King!',
    desc: 'Dapat 3 jawaban benar beruntun setelah salah',
    icon: '👑',
  },
  quizMaster: {
    unlocked: false,
    name: 'Quiz Master!',
    desc: 'Selesaikan semua level',
    icon: '🏆',
  },
  survivor: {
    unlocked: false,
    name: 'Survivor!',
    desc: 'Selesaikan quiz dengan sisa nyawa',
    icon: '💪',
  },
};

// 🎨 THEMES
const themes = {
  default: 'linear-gradient(135deg, #fddb92, #d1fdff)',
  purple: 'linear-gradient(135deg, #667eea, #764ba2)',
  pink: 'linear-gradient(135deg, #f093fb, #f5576c)',
  blue: 'linear-gradient(135deg, #4facfe, #00f2fe)',
  green: 'linear-gradient(135deg, #43e97b, #38f9d7)',
  sunset: 'linear-gradient(135deg, #fa709a, #fee140)',
  mintsky: 'linear-gradient(135deg, #a1c4fd, #c2e9fb)',
  peach: 'linear-gradient(135deg, #ffecd2, #fcb69f)',
};

// 🎛️ DOM ELEMENTS
const elements = {
  question: document.getElementById('question'),
  answers: document.getElementById('answers'),
  result: document.getElementById('result'),
  timer: document.getElementById('timer'),
  shareBtn: document.getElementById('share-btn'),
  tryAgainBtn: document.getElementById('tryagain-btn'),
  nextLevelBtn: document.getElementById('nextlevel-btn'),
  levelDisplay: document.getElementById('level-display'),
  questionCounter: document.getElementById('question-counter'),
  progressFill: document.getElementById('progress-fill'),
  levelBadge: document.getElementById('level-badge'),
  streakCounter: document.getElementById('streak-counter'),
  scoreDisplay: document.getElementById('score-display'),
  achievementBtn: document.getElementById('achievement-btn'),
  themeBtn: document.getElementById('theme-btn'),
  avatarBtn: document.getElementById('avatar-btn'),
  announcement: document.getElementById('announcement'),
  livesContainer: document.querySelector('.lives-container'),
  attemptsContainer: document.querySelector('.attempts-counter'),
  // Confetti elements
  confettiCenter: document.getElementById('confetti-center'),
  confettiTL: document.getElementById('confetti-tl'),
  confettiTR: document.getElementById('confetti-tr'),
  confettiBL: document.getElementById('confetti-bl'),
  confettiBR: document.getElementById('confetti-br'),
  // Audio elements
  soundCorrect: document.getElementById('sound-correct'),
  soundWrong: document.getElementById('sound-wrong'),
  soundLevelup: document.getElementById('sound-levelup'),
  soundAchievement: document.getElementById('sound-achievement'),
  soundLifeLost: document.getElementById('sound-lifeLost'),
  soundGameover: document.getElementById('sound-gameover'),
  soundLaught: document.getElementById('sound-laught'),
  // Popup elements
  popupOverlay: document.getElementById('popup-overlay'),
  achievementsList: document.getElementById('achievements-list'),
  achievementsContainer: document.getElementById('achievements-container'),
};

// 🚀 INITIALIZE GAME
function initGame() {
  loadUserProfile();
  loadGame();
  updateLivesDisplay();
  updateAttemptsDisplay();

  // PERBAIKAN: Validasi initial state
  const currentLevelData = quizData[`level${currentLevel}`];
  if (
    currentLevelData &&
    currentQuestion >= currentLevelData.questions.length
  ) {
    currentQuestion = 0;
  }

  showQuestion();
  updateProgress();
  startTime = Date.now();

  // Add event listeners
  elements.tryAgainBtn.addEventListener('click', tryAgainWithLifeLoss);
  elements.nextLevelBtn.addEventListener('click', goToNextLevel);
  elements.shareBtn.addEventListener('click', shareResults);
  elements.themeBtn.addEventListener('click', showThemeSelector);
  elements.achievementBtn.addEventListener('click', showAchievements);
  elements.avatarBtn.addEventListener('click', changeAvatar);

  // Add overlay click listener
  elements.popupOverlay.addEventListener('click', closeAllPopups);
}

// 🔧 USER PROFILE SYSTEM
function loadUserProfile() {
  const userData = JSON.parse(localStorage.getItem('quizUserData'));

  if (userData) {
    document.getElementById('username').textContent = userData.name;
    const avatarBtn = document.getElementById('avatar-btn');
    if (avatarBtn) {
      avatarBtn.textContent = userData.avatar;
    }
    console.log('👤 User profile loaded:', userData.name);
  } else {
    // Fallback jika tidak ada user data
    const guestName = `Player${Math.floor(Math.random() * 10000)}`;
    const fallbackData = {
      type: 'guest',
      name: guestName,
      avatar: '🐱',
      guestId: 'guest_' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('quizUserData', JSON.stringify(fallbackData));
    document.getElementById('username').textContent = guestName;
  }
}

// ❤️ UPDATE LIVES DISPLAY
function updateLivesDisplay() {
  const lifeElements = elements.livesContainer.querySelectorAll('.life');
  lifeElements.forEach((life, index) => {
    if (index < lives) {
      life.classList.remove('lost');
    } else {
      life.classList.add('lost');
    }
  });
}

// 🔥 UPDATE ATTEMPTS DISPLAY
function updateAttemptsDisplay() {
  const attemptElements =
    elements.attemptsContainer.querySelectorAll('.attempt');
  attemptElements.forEach((attempt, index) => {
    if (index < wrongAttempts) {
      attempt.classList.add('used');
    } else {
      attempt.classList.remove('used');
    }
  });
}

// 🎯 SHOW QUESTION
function showQuestion() {
  if (gameOver) return;

  clearInterval(timer);
  elements.timer.style.display = 'none';
  elements.result.textContent = '';
  elements.tryAgainBtn.style.display = 'none';
  elements.nextLevelBtn.style.display = 'none';
  elements.shareBtn.style.display = 'none';

  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.style.display = 'none';
  }

  // Hide confetti when showing new question
  hideConfetti();

  // Check if level exists
  const currentLevelKey = `level${currentLevel}`;
  if (!quizData[currentLevelKey]) {
    console.error(`Level ${currentLevel} not found!`);
    showFinalResult();
    return;
  }

  const currentLevelData = quizData[currentLevelKey];

  // PERBAIKAN: Check if question exists dengan index yang benar
  if (
    !currentLevelData.questions ||
    currentQuestion >= currentLevelData.questions.length ||
    currentQuestion < 0
  ) {
    console.error(
      `Question ${currentQuestion} not found in level ${currentLevel}! Total questions: ${currentLevelData.questions.length}`
    );

    // PERBAIKAN: Jika question tidak ditemukan, lanjut ke next level atau final result
    if (currentLevel < Object.keys(quizData).length) {
      currentLevel++;
      currentQuestion = 0;
      showQuestion();
    } else {
      showFinalResult();
    }
    return;
  }

  const data = currentLevelData.questions[currentQuestion];

  // Update displays
  elements.levelDisplay.textContent = `Level ${currentLevel} - ${currentLevelData.theme}`;
  elements.questionCounter.textContent = `${currentQuestion + 1}/${
    currentLevelData.questions.length
  }`;
  elements.levelBadge.textContent = `Level ${currentLevel}`;

  elements.question.textContent = data.question;
  elements.answers.innerHTML = '';

  // Create answer buttons
  data.answers.forEach((ans, i) => {
    const btn = document.createElement('button');
    btn.textContent = ans;
    btn.onclick = () => checkAnswer(i);
    btn.setAttribute('aria-label', `Jawaban ${i + 1}: ${ans}`);
    elements.answers.appendChild(btn);
  });

  updateProgress();
}

// ✅ CHECK ANSWER
function checkAnswer(index) {
  if (gameOver) return;

  clearInterval(timer);
  const currentLevelData = quizData[`level${currentLevel}`];
  const data = currentLevelData.questions[currentQuestion];

  // Get all answer buttons
  const buttons = elements.answers.querySelectorAll('button');

  if (index === data.correct) {
    // Correct answer
    score++;
    streak++;

    // PERBAIKAN: Track comeback streak
    if (wrongAttempts > 0) {
      comebackStreak++;
    } else {
      comebackStreak = 0; // Reset jika belum pernah salah
    }

    buttons[index].classList.add('correct');
    elements.result.textContent = '✅ Cerdas!';
    elements.announcement.textContent = 'Jawaban benar!';
    elements.soundCorrect.play();

    // Reset wrong attempts counter for correct answer
    // wrongAttempts = 0;
    // updateAttemptsDisplay();

    // Check for speed demon achievement
    if (score >= 3 && wrongAttempts === 0 && timeLeft >= 3) {
      checkAchievement('speedDemon');
      setTimeout(() => {
        closeAchievement();
      }, 2500);
    }

    // Check first blood
    if (currentQuestion === 0 && wrongAttempts === 0 && currentLevel === 1) {
      checkAchievement('firstBlood');
      setTimeout(() => {
        closeAchievement();
      }, 2500);
    }

    // PERBAIKAN: Check comeback king achievement
    if (comebackStreak >= 3) {
      checkAchievement('comebackKing');
      setTimeout(() => {
        closeAchievement();
      }, 2500);
      comebackStreak = 0; // Reset setelah achievement didapat
    }

    disableButtons();
    startTimerAutoNext();
  } else {
    // Wrong answer
    wrongAttempts++;
    streak = 0;
    comebackStreak = 0;
    buttons[index].classList.add('wrong');
    elements.result.textContent = `❌ Salah! (${wrongAttempts}/3 kesempatan)`;
    elements.announcement.textContent = 'Salah goblog!';
    elements.soundWrong.play();

    updateAttemptsDisplay();

    if (wrongAttempts >= 3) {
      elements.soundLaught.play();
      elements.result.textContent =
        "💀 Wkk tolol! Klik 'Ulangi' untuk lanjut (❤️ -1)";
      disableAllButtons();
      elements.tryAgainBtn.style.display = 'block';
    }
  }

  updateDisplays();
}

// 🔄 TRY AGAIN WITH LIFE LOSS
function tryAgainWithLifeLoss() {
  if (gameOver) return;

  // Kurangi nyawa
  lives--;
  updateLivesDisplay();
  elements.soundLifeLost.play();

  // Reset wrong attempts counter
  wrongAttempts = 0;
  comebackStreak = 0;
  updateAttemptsDisplay();

  // Check game over
  if (lives <= 0) {
    gameOver = true;
    showGameOver();
    return;
  }

  enableButtons();
  elements.result.textContent = '💪 Semangat! Nyawa tersisa: ' + lives;
  elements.tryAgainBtn.style.display = 'none';

  // Reset button styles
  const buttons = elements.answers.querySelectorAll('button');
  buttons.forEach((btn) => {
    btn.classList.remove('correct', 'wrong');
  });
}

// 💀 GAME OVER
function showGameOver() {
  elements.question.innerHTML = '<div class="game-over">💀 GAME OVER 💀</div>';
  elements.answers.innerHTML = '';
  elements.timer.style.display = 'none';
  elements.tryAgainBtn.style.display = 'none';
  elements.nextLevelBtn.style.display = 'none';
  elements.result.innerHTML = 'Nyawa habis! Skor akhir: ' + score;

  // TAMPILKAN TOMBOL SHARE DAN RESET DI ACTION-BUTTONS
  elements.shareBtn.style.display = 'block';

  // Buat tombol reset jika belum ada
  let resetBtn = document.getElementById('reset-btn');
  if (!resetBtn) {
    resetBtn = document.createElement('button');
    resetBtn.id = 'reset-btn';
    resetBtn.className = 'action-btn';
    resetBtn.innerHTML = '🗑️ Reset Game';
    resetBtn.style.background = '#607d8b';
    resetBtn.onclick = resetGameData;
    elements.tryAgainBtn.parentNode.appendChild(resetBtn);
  }
  resetBtn.style.display = 'block';

  elements.soundGameover.play();
}

// 🔄 RESTART GAME
function restartGame() {
  currentLevel = 1;
  currentQuestion = 0;
  score = 0;
  streak = 0;
  lives = 3;
  wrongAttempts = 0;
  comebackStreak = 0;
  gameOver = false;
  updateLivesDisplay();
  updateAttemptsDisplay();
  updateDisplays();
  showQuestion();
  saveGame();
}

// 🚀 NEXT LEVEL
function goToNextLevel() {
  currentLevel++;
  currentQuestion = 0;

  elements.answers.style.display = 'grid';

  // PERBAIKAN: Validasi level berikutnya
  if (!quizData[`level${currentLevel}`]) {
    showFinalResult();
    return;
  }

  showQuestion();
  enableButtons();
  createConfetti();
  elements.soundLevelup.play();
}

// ⏰ TIMER
function startTimerAutoNext() {
  timeLeft = 3;
  elements.timer.style.display = 'block';
  elements.timer.textContent = `Lanjut dalam: ${timeLeft} detik`;
  elements.timer.classList.remove('timer-critical');

  timer = setInterval(() => {
    timeLeft--;
    elements.timer.textContent = `Lanjut dalam: ${timeLeft} detik`;

    if (timeLeft <= 1) {
      elements.timer.classList.add('timer-critical');
    }

    if (timeLeft <= 0) {
      clearInterval(timer);
      elements.timer.style.display = 'none';
      nextQuestion();
    }
  }, 1000);
}

// ➡️ NEXT QUESTION
function nextQuestion() {
  currentQuestion++;
  const currentLevelData = quizData[`level${currentLevel}`];

  // PERBAIKAN: Validasi sebelum menampilkan pertanyaan
  if (currentQuestion < currentLevelData.questions.length) {
    showQuestion();
    enableButtons();
  } else {
    // Check if perfect level
    const questionsInLevel = currentLevelData.questions.length;
    const levelScore = score - (currentLevel - 1) * questionsInLevel;

    if (levelScore === questionsInLevel) {
      checkAchievement('perfectLevel');
      setTimeout(() => {
        closeAchievement();
      }, 2500);
    }

    // Check survivor achievement
    if (lives > 0) {
      checkAchievement('survivor');
      setTimeout(() => {
        closeAchievement();
      }, 2500);
    }

    // Check if all levels completed
    if (!quizData[`level${currentLevel + 1}`]) {
      checkAchievement('quizMaster');
      setTimeout(() => {
        closeAchievement();
      }, 2500);
      showFinalResult();
    } else {
      showLevelComplete();
    }
  }
}

// 🏁 LEVEL COMPLETE
function showLevelComplete() {
  const currentLevelData = quizData[`level${currentLevel}`];
  const questionsInLevel = currentLevelData.questions.length;
  const levelScore = score - (currentLevel - 1) * questionsInLevel;

  elements.question.textContent = `Level ${currentLevel} Selesai! Skormu: ${levelScore}/${questionsInLevel}`;
  elements.answers.style.display = 'none';
  elements.timer.style.display = 'none';
  elements.tryAgainBtn.style.display = 'none';
  elements.result.innerHTML =
    '🎉 Selamat! Kamu berhasil menyelesaikan level ini!';
  elements.nextLevelBtn.style.display = 'block';

  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.style.display = 'none';
  }

  createConfetti();
  elements.soundLevelup.play();
  saveGame();
}

// 🏆 FINAL RESULT
function showFinalResult() {
  const totalQuestions = Object.keys(quizData).reduce((total, levelKey) => {
    return total + quizData[levelKey].questions.length;
  }, 0);

  elements.question.textContent = `SELESAI! Skor Akhir: ${score}/${totalQuestions}`;
  elements.answers.innerHTML = '';
  elements.timer.style.display = 'none';
  elements.tryAgainBtn.style.display = 'none';
  elements.nextLevelBtn.style.display = 'none';

  if (score >= totalQuestions * 0.8) {
    elements.result.innerHTML = '🏆 JENIUS ABSOLUT! Kamu master quiz receh!';
  } else if (score >= totalQuestions * 0.6) {
    elements.result.innerHTML = '🎯 Lumayan! Tapi masih bisa lebih receh lagi!';
  } else {
    elements.result.innerHTML = '😂 Waduh... perlu kursus intensif nih!';
  }

  elements.shareBtn.style.display = 'block';

  // Buat tombol reset jika belum ada
  let resetBtn = document.getElementById('reset-btn');
  if (!resetBtn) {
    resetBtn = document.createElement('button');
    resetBtn.id = 'reset-btn';
    resetBtn.className = 'action-btn';
    resetBtn.innerHTML = '🗑️ Reset Game';
    resetBtn.style.background = '#e5e900ff';
    resetBtn.onclick = resetGameData;
    elements.tryAgainBtn.parentNode.appendChild(resetBtn);
    elements.answers.style.display = 'none';
  }
  resetBtn.style.display = 'block';

  createConfetti();
  saveGame();
}

// 🔄 RESET GAME DATA - FUNGSI BARU
function resetGameData() {
  // Konfirmasi reset
  if (
    !confirm(
      'Yakin ingin mereset semua data game? Semua progress dan achievement akan dihapus!'
    )
  ) {
    return;
  }

  // Simpan theme yang sedang dipakai
  const currentTheme = localStorage.getItem('quizTheme') || 'default';

  // Hapus semua data game dari localStorage
  localStorage.removeItem('quizRecehSave');
  localStorage.removeItem('quizAvatar');

  // Kembalikan theme yang disimpan
  localStorage.setItem('quizTheme', currentTheme);

  // Reset semua state game
  currentLevel = 1;
  currentQuestion = 0;
  score = 0;
  streak = 0;
  lives = 3;
  wrongAttempts = 0;
  comebackStreak = 0;
  gameOver = false;

  // Reset achievements
  achievements = {
    firstBlood: {
      unlocked: false,
      name: 'First Blood!',
      desc: 'Jawab pertanyaan pertama dengan benar',
      icon: '🩸',
    },
    perfectLevel: {
      unlocked: false,
      name: 'Level Sempurna!',
      desc: 'Selesaikan level dengan nilai sempurna',
      icon: '⭐',
    },
    speedDemon: {
      unlocked: false,
      name: 'Speed Demon!',
      desc: 'Jawab 3 pertanyaan dalam waktu < 3 detik',
      icon: '⚡',
    },
    comebackKing: {
      unlocked: false,
      name: 'Comeback King!',
      desc: 'Dapat 3 jawaban benar beruntun setelah salah',
      icon: '👑',
    },
    quizMaster: {
      unlocked: false,
      name: 'Quiz Master!',
      desc: 'Selesaikan semua level',
      icon: '🏆',
    },
    survivor: {
      unlocked: false,
      name: 'Survivor!',
      desc: 'Selesaikan quiz dengan sisa nyawa',
      icon: '💪',
    },
  };

  // Reset user profile ke default
  const guestName = `Player${Math.floor(Math.random() * 10000)}`;
  const fallbackData = {
    type: 'guest',
    name: guestName,
    avatar: '🐱',
    guestId: 'guest_' + Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem('quizUserData', JSON.stringify(fallbackData));

  // Update tampilan
  updateLivesDisplay();
  updateAttemptsDisplay();
  updateDisplays();
  document.getElementById('username').textContent = guestName;
  elements.avatarBtn.textContent = '🐱';

  // Sembunyikan tombol reset
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.style.display = 'none';
  }

  // Mulai game dari awal
  showQuestion();
  elements.answers.style.display = 'grid';

  console.log('🎮 Game telah direset! Semua data telah dihapus kecuali theme.');

  // Tampilkan konfirmasi sukses
  elements.result.textContent = '✅ Game berhasil direset! Mulai dari awal...';
  setTimeout(() => {
    elements.result.textContent = '';
  }, 3000);
}

// 🎊 CONFETTI SYSTEM WITH GIF
function createConfetti() {
  const confettiContainer = document.getElementById('confetti-container');
  confettiContainer.style.display = 'block';

  // Trigger reflow untuk memastikan transition bekerja
  void confettiContainer.offsetWidth;

  confettiContainer.classList.add('active');

  setTimeout(() => {
    hideConfetti();
  }, 3000);
}

function hideConfetti() {
  const confettiContainer = document.getElementById('confetti-container');
  confettiContainer.classList.remove('active');

  // Sembunyikan container setelah transition selesai
  setTimeout(() => {
    confettiContainer.style.display = 'none';
  }, 500);
}

// 📤 SHARE RESULTS
function shareResults() {
  const totalQuestions = Object.keys(quizData).reduce((total, levelKey) => {
    return total + quizData[levelKey].questions.length;
  }, 0);

  const timeSpent = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(timeSpent / 60);
  const seconds = timeSpent % 60;

  const text = `
                  🎮 *HASIL QUIZ RECEH MAXIMAL!* 🎮

                  🏆 Skor: ${score}/${totalQuestions}
                  ⏱️ Waktu: ${minutes}m ${seconds}s
                  🚀 Level Tertinggi: ${currentLevel}
                  ❤️ Nyawa Tersisa: ${lives}
                  🔥 Streak Tertinggi: ${getHighestStreak()}

                  ${getAchievementStatus()}

                  Coba tantang aku! Main di: ${window.location.href}
                `.trim();

  const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// 🛠️ UTILITY FUNCTIONS
function disableButtons() {
  elements.answers.querySelectorAll('button').forEach((btn) => {
    btn.disabled = true;
  });
}

function disableAllButtons() {
  disableButtons();
  elements.tryAgainBtn.disabled = false;
}

function enableButtons() {
  elements.answers.querySelectorAll('button').forEach((btn) => {
    btn.disabled = false;
    btn.classList.remove('correct', 'wrong');
  });
}

function updateProgress() {
  const currentLevelData = quizData[`level${currentLevel}`];
  const progress = (currentQuestion / currentLevelData.questions.length) * 100;
  elements.progressFill.style.width = `${progress}%`;
}

function updateDisplays() {
  elements.streakCounter.textContent = `🔥 Streak: ${streak}`;
  elements.scoreDisplay.textContent = `⭐ Score: ${score}`;
}

function getHighestStreak() {
  return Math.max(streak, 5);
}

function getAchievementStatus() {
  const unlocked = Object.values(achievements).filter((a) => a.unlocked).length;
  return `🏅 Achievement: ${unlocked}/${Object.keys(achievements).length}`;
}

// 🏅 ACHIEVEMENT SYSTEM
function checkAchievement(achievementKey) {
  if (achievements[achievementKey] && !achievements[achievementKey].unlocked) {
    achievements[achievementKey].unlocked = true;
    showAchievement(achievementKey);
    elements.soundAchievement.play();
    createConfetti();
    saveGame();
  }
}

function showAchievement(achievementKey) {
  const achievement = achievements[achievementKey];
  const popup = document.getElementById('achievement-popup');
  const icon = document.getElementById('achievement-icon');
  const title = document.getElementById('achievement-title');
  const desc = document.getElementById('achievement-desc');

  icon.textContent = achievement.icon;
  title.textContent = achievement.name;
  desc.textContent = achievement.desc;

  // Show popup with overlay
  showPopup(popup);
}

function closeAchievement() {
  const popup = document.getElementById('achievement-popup');
  closePopup(popup);
}

function showAchievements() {
  // Clear previous content
  elements.achievementsContainer.innerHTML = '';

  // Add achievements to the list
  Object.values(achievements).forEach((achievement) => {
    const achievementItem = document.createElement('div');
    achievementItem.className = `achievement-item ${
      achievement.unlocked ? 'unlocked' : 'locked'
    }`;

    achievementItem.innerHTML = `
                    <div class="achievement-item-icon">${achievement.icon}</div>
                    <div class="achievement-item-info">
                        <div class="achievement-item-name">${achievement.name}</div>
                        <div class="achievement-item-desc">${achievement.desc}</div>
                    </div>
                `;

    elements.achievementsContainer.appendChild(achievementItem);
  });

  // Show achievements list with overlay
  showPopup(elements.achievementsList);
}

function closeAchievements() {
  closePopup(elements.achievementsList);
}

// 🎨 THEME SYSTEM
function showThemeSelector() {
  const themeSelector = document.getElementById('theme-selector');
  showPopup(themeSelector);
}

function closeThemeSelector() {
  const themeSelector = document.getElementById('theme-selector');
  closePopup(themeSelector);
}

function setTheme(themeName) {
  document.body.style.background = themes[themeName];
  closeThemeSelector();
  localStorage.setItem('quizTheme', themeName);
}

// 👤 AVATAR SYSTEM
const avatars = ['🐱', '🐶', '🐼', '🦊', '🐸', '🦁', '🐯', '🐮'];
let avatarIndex = 0;

function changeAvatar() {
  avatarIndex = (avatarIndex + 1) % avatars.length;
  elements.avatarBtn.textContent = avatars[avatarIndex];
  localStorage.setItem('quizAvatar', avatars[avatarIndex]);
}

// 💾 SAVE/LOAD SYSTEM
function saveGame() {
  const gameState = {
    currentLevel,
    currentQuestion,
    score,
    streak,
    lives,
    wrongAttempts,
    comebackStreak,
    achievements,
    avatar: elements.avatarBtn.textContent,
    theme: localStorage.getItem('quizTheme') || 'default',
  };
  localStorage.setItem('quizRecehSave', JSON.stringify(gameState));
}

function loadGame() {
  const saved = localStorage.getItem('quizRecehSave');
  if (saved) {
    try {
      const gameState = JSON.parse(saved);

      // PERBAIKAN: Validasi data yang diload
      currentLevel = gameState.currentLevel || 1;
      currentQuestion = gameState.currentQuestion || 0;
      score = gameState.score || 0;
      streak = gameState.streak || 0;
      lives = gameState.lives !== undefined ? gameState.lives : 3;
      wrongAttempts = gameState.wrongAttempts || 0;
      comebackStreak = gameState.comebackStreak || 0;
      achievements = gameState.achievements || achievements;

      // PERBAIKAN: Pastikan currentQuestion tidak melebihi batas
      const currentLevelData = quizData[`level${currentLevel}`];
      if (
        currentLevelData &&
        currentQuestion >= currentLevelData.questions.length
      ) {
        currentQuestion = 0; // Reset ke pertanyaan pertama jika invalid
      }

      const savedAvatar = localStorage.getItem('quizAvatar') || '🐱';
      elements.avatarBtn.textContent = savedAvatar;

      const savedTheme = localStorage.getItem('quizTheme') || 'default';
      setTheme(savedTheme);
    } catch (e) {
      console.error('Error loading saved game:', e);
      resetGame();
    }
  }

  updateDisplays();
}

// 🎮 KEYBOARD NAVIGATION
document.addEventListener('keydown', (e) => {
  if (gameOver) return;

  if (e.key >= '1' && e.key <= '4') {
    const index = parseInt(e.key) - 1;
    const buttons = elements.answers.querySelectorAll('button');
    if (buttons[index] && !buttons[index].disabled) {
      checkAnswer(index);
    }
  }

  if (e.key === ' ' && elements.tryAgainBtn.style.display === 'block') {
    elements.tryAgainBtn.click();
  }

  if (e.key === 'Enter' && elements.nextLevelBtn.style.display === 'block') {
    elements.nextLevelBtn.click();
  }
});

// 🎪 POPUP MANAGEMENT
function showPopup(popupElement) {
  // Show overlay
  elements.popupOverlay.style.display = 'block';

  // Show popup
  popupElement.style.display = 'flex';

  // Prevent scrolling
  document.body.style.overflow = 'hidden';
}

function closePopup(popupElement) {
  // Hide overlay
  elements.popupOverlay.style.display = 'none';

  // Hide popup
  popupElement.style.display = 'none';

  // Restore scrolling
  document.body.style.overflow = '';
}

function closeAllPopups() {
  // Close all popups
  closePopup(document.getElementById('achievement-popup'));
  closePopup(document.getElementById('achievements-list'));
  closePopup(document.getElementById('theme-selector'));
}

// 🚀 START THE GAME!
initGame();

// Make functions globally available
window.closeAchievement = closeAchievement;
window.closeAchievements = closeAchievements;
window.closeThemeSelector = closeThemeSelector;
window.setTheme = setTheme;
