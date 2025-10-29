// 🎯 DOM ELEMENTS
const elements = {
  registerForm: document.getElementById('register-form'),
  guestForm: document.getElementById('guest-form'),
  switchToGuest: document.getElementById('switch-to-guest'),
  switchToRegister: document.getElementById('switch-to-register'),
  nameInput: document.getElementById('name'),
  emailInput: document.getElementById('email'),
  phoneInput: document.getElementById('phone'),
  nameError: document.getElementById('name-error'),
  emailError: document.getElementById('email-error'),
  phoneError: document.getElementById('phone-error'),
  avatarOptions: document.querySelectorAll('.avatar-option'),
  scrollIndicator: document.getElementById('scroll-indicator'),
};

// 🎪 VARIABLES
let selectedAvatar = '🐱';
let currentForm = 'register';

// 🎮 EVENT LISTENERS
function initEventListeners() {
  // Form submissions
  elements.registerForm.addEventListener('submit', handleRegister);
  elements.guestForm.addEventListener('submit', handleGuest);

  // Form switching
  elements.switchToGuest.addEventListener('click', switchToGuestForm);
  elements.switchToRegister.addEventListener('click', switchToRegisterForm);

  // Avatar selection
  elements.avatarOptions.forEach((option) => {
    option.addEventListener('click', () => {
      // Remove selected class from all options
      elements.avatarOptions.forEach((opt) => opt.classList.remove('selected'));
      // Add selected class to clicked option
      option.classList.add('selected');
      selectedAvatar = option.getAttribute('data-avatar');
    });
  });

  // Input validation
  elements.nameInput.addEventListener('input', validateName);
  elements.emailInput.addEventListener('input', validateEmail);
  elements.phoneInput.addEventListener('input', validatePhone);

  // Check scroll position untuk indicator
  window.addEventListener('scroll', checkScrollPosition);
  window.addEventListener('resize', checkScrollPosition);
}

// 🔄 FORM SWITCHING
function switchToGuestForm(e) {
  e.preventDefault();
  elements.registerForm.style.display = 'none';
  elements.guestForm.style.display = 'block';
  currentForm = 'guest';
  checkScrollPosition(); // Update scroll indicator
}

function switchToRegisterForm(e) {
  e.preventDefault();
  elements.guestForm.style.display = 'none';
  elements.registerForm.style.display = 'block';
  currentForm = 'register';
  checkScrollPosition(); // Update scroll indicator
}

// 📜 SCROLL MANAGEMENT
function checkScrollPosition() {
  const loginBox = document.getElementById('login-box');
  const boxRect = loginBox.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  // Tampilkan scroll indicator jika konten tidak muat di viewport
  if (boxRect.bottom > windowHeight - 20) {
    elements.scrollIndicator.style.display = 'block';
  } else {
    elements.scrollIndicator.style.display = 'none';
  }
}

// ✅ VALIDATION FUNCTIONS
function validateName() {
  const name = elements.nameInput.value.trim();
  if (name.length === 0) {
    showError(elements.nameError, 'Nama tidak boleh kosong');
    return false;
  } else if (name.length < 2) {
    showError(elements.nameError, 'Nama minimal 2 karakter');
    return false;
  } else {
    hideError(elements.nameError);
    return true;
  }
}

function validateEmail() {
  const email = elements.emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.length === 0) {
    showError(elements.emailError, 'Email tidak boleh kosong');
    return false;
  } else if (!emailRegex.test(email)) {
    showError(elements.emailError, 'Format email tidak valid');
    return false;
  } else {
    hideError(elements.emailError);
    return true;
  }
}

function validatePhone() {
  const phone = elements.phoneInput.value.trim();
  const phoneRegex = /^[0-9]{10,13}$/;

  if (phone.length === 0) {
    showError(elements.phoneError, 'Nomor telepon tidak boleh kosong');
    return false;
  } else if (!phoneRegex.test(phone)) {
    showError(elements.phoneError, 'Nomor telepon 10-13 digit');
    return false;
  } else {
    hideError(elements.phoneError);
    return true;
  }
}

function showError(element, message) {
  element.textContent = message;
  element.style.display = 'block';
}

function hideError(element) {
  element.style.display = 'none';
}

// 🎯 FORM HANDLERS
function handleRegister(e) {
  e.preventDefault();

  // Validate all fields
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();

  if (isNameValid && isEmailValid && isPhoneValid) {
    const userData = {
      type: 'registered',
      name: elements.nameInput.value.trim(),
      email: elements.emailInput.value.trim(),
      phone: elements.phoneInput.value.trim(),
      avatar: selectedAvatar,
      registeredAt: new Date().toISOString(),
    };

    saveUserData(userData);
    redirectToGame();
  }
}

function handleGuest(e) {
  e.preventDefault();

  const guestName = `Player${Math.floor(Math.random() * 10000)}`;
  const userData = {
    type: 'guest',
    name: guestName,
    avatar: selectedAvatar,
    guestId: generateGuestId(),
    createdAt: new Date().toISOString(),
  };

  saveUserData(userData);
  redirectToGame();
}

// 💾 STORAGE FUNCTIONS
function saveUserData(userData) {
  localStorage.setItem('quizUserData', JSON.stringify(userData));
}

function generateGuestId() {
  return 'guest_' + Math.random().toString(36).substr(2, 9);
}

// 🚀 REDIRECT TO GAME
function redirectToGame() {
  window.location.href = 'quiz.html';
}

// 🔍 CHECK EXISTING USER
function checkExistingUser() {
  const existingUser = localStorage.getItem('quizUserData');
  if (existingUser) {
    // Auto redirect jika sudah ada user data
    const user = JSON.parse(existingUser);
    if (confirm(`Halo ${user.name}! Lanjutkan game sebelumnya?`)) {
      redirectToGame();
    } else {
      // Opsional: Clear data jika mau mulai baru
      if (confirm('Mau mulai dari awal?')) {
        localStorage.removeItem('quizUserData');
        localStorage.removeItem('quizRecehSave');
      } else {
        redirectToGame();
      }
    }
  }
}

// 🚀 INITIALIZE
function init() {
  initEventListeners();
  checkExistingUser();
  // Check scroll position setelah semua element loaded
  setTimeout(checkScrollPosition, 100);
}

// Start the application
init();
