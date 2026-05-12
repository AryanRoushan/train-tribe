import { muscles, exercises } from './data.js';

// State
let state = {
  environment: 'gym', // 'gym' or 'home'
  currentView: 'muscleSelection', // 'muscleSelection', 'exerciseLibrary', 'exerciseDetail', 'dashboard'
  selectedMuscleId: null,
  selectedExerciseId: null,
  dashboardGraphExId: null, // tracks which exercise to show in the graph
  user: JSON.parse(localStorage.getItem('trainTribe_user')) || null,
  token: localStorage.getItem('trainTribe_token') || null,
  workoutData: {} // Fetched from backend
};

function saveLocalUser(user, token) {
  if (user && token) {
    localStorage.setItem('trainTribe_user', JSON.stringify(user));
    localStorage.setItem('trainTribe_token', token);
    state.user = user;
    state.token = token;
  } else {
    localStorage.removeItem('trainTribe_user');
    localStorage.removeItem('trainTribe_token');
    state.user = null;
    state.token = null;
    state.workoutData = {};
  }
}

async function fetchWorkouts() {
  if (!state.token) return;
  try {
    const res = await fetch('/api/workouts', {
      headers: { 'Authorization': `Bearer ${state.token}` }
    });
    if (res.ok) {
      state.workoutData = await res.json();
    }
  } catch(e) {
    console.error("Failed to fetch workouts", e);
  }
}

// DOM Elements
const appDiv = document.getElementById('app');

// Initialization
async function init() {
  if (state.token) {
    await fetchWorkouts();
  }
  render();
}

// Actions
function setEnvironment(env) {
  state.environment = env;
  if (state.currentView === 'exerciseDetail') {
      // Check if current exercise exists in new environment
      const currentExercise = exercises.find(e => e.id === state.selectedExerciseId);
      if (!currentExercise.environments.includes(env)) {
          state.currentView = 'exerciseLibrary';
          state.selectedExerciseId = null;
      }
  }
  render();
}

function setView(view, payload = {}) {
  state.currentView = view;
  if (payload.muscleId) state.selectedMuscleId = payload.muscleId;
  if (payload.exerciseId) state.selectedExerciseId = payload.exerciseId;
  
  // Scroll to top on view change
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

// Render Functions
function render() {
  // Update Body Class for CSS theming
  document.body.className = `app-${state.environment}`;
  
  appDiv.innerHTML = `
    ${renderNavbar()}
    <main class="main-content container">
      ${renderCurrentView()}
    </main>
  `;

  attachEventListeners();
}

function renderNavbar() {
  let navActions = '';
  if (state.user) {
    navActions = `
      <div class="user-profile js-open-dashboard" style="cursor: pointer; display: flex; align-items: center; gap: 8px; border: 1px solid rgba(255,255,255,0.1); padding: 4px 12px; clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); background: rgba(255,255,255,0.05); transition: all 0.3s;">
        <span style="font-family: var(--font-heading); font-size: 0.9rem; color: var(--accent-${state.environment}); text-shadow: 0 0 5px var(--accent-${state.environment});">${state.user.username.toUpperCase()}</span>
      </div>
    `;
  } else {
    navActions = `
      <button class="sci-btn js-open-auth" style="padding: 6px 16px; font-size: 0.8rem;">LOGIN</button>
    `;
  }

  return `
    <nav class="navbar">
      <div class="container" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
        <div class="navbar-brand js-go-home">TRAIN TRIBE</div>
        <div class="env-toggle-wrapper">
          <div class="toggle-option ${state.environment === 'gym' ? 'active' : ''}" data-env="gym">Gym</div>
          <div class="toggle-option ${state.environment === 'home' ? 'active' : ''}" data-env="home">Home</div>
        </div>
        <div class="nav-actions">
          ${navActions}
        </div>
      </div>
    </nav>
  `;
}

function renderCurrentView() {
  switch (state.currentView) {
    case 'muscleSelection': return renderMuscleSelection();
    case 'exerciseLibrary': return renderExerciseLibrary();
    case 'exerciseDetail': return renderExerciseDetail();
    case 'dashboard': return renderDashboard();
    case 'signIn': return renderSignIn();
    case 'register': return renderRegister();
    case 'forgotPassword': return renderForgotPassword();
    default: return renderMuscleSelection();
  }
}

function renderSignIn() {
  return `
    <div class="auth-page animate-fade-in" style="min-height: 70vh; display: flex; align-items: center; justify-content: center;">
      <div class="auth-card" style="background: var(--bg-card); padding: 40px; border: 1px solid rgba(255,255,255,0.1); width: 100%; max-width: 450px; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);">
        <h2 class="${state.environment === 'gym' ? 'text-gradient-gym' : 'text-gradient-home'}" style="margin-bottom: 10px; font-size: 2rem; text-align: center;">SYSTEM LOGIN</h2>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 30px; font-size: 0.9rem;">Authenticate to unlock progressive tracking capabilities.</p>
        
        <div id="loginError" style="color: var(--accent-error); font-size: 0.8rem; text-align: center; margin-bottom: 15px;"></div>

        <div style="margin-bottom: 20px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading); letter-spacing: 1px;">OPERATIVE ID</label>
          <input type="text" id="authUsername" placeholder="Enter username" class="sci-input" style="margin-top: 5px;">
        </div>
        
        <div style="margin-bottom: 10px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading); letter-spacing: 1px;">PASSCODE</label>
          <input type="password" id="authPassword" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" class="sci-input" style="margin-top: 5px;">
        </div>
        
        <div style="text-align: right; margin-bottom: 25px;">
          <button id="forgotPassBtn" style="background: none; border: none; color: var(--accent-${state.environment}); font-size: 0.8rem; cursor: pointer;">Forgot Passcode?</button>
        </div>
        
        <button id="loginSubmitBtn" class="sci-btn" style="width: 100%; font-size: 1.1rem; padding: 12px; margin-bottom: 15px;">INITIALIZE SESSION</button>
        
        <div style="text-align: center; margin-bottom: 20px;">
          <span style="color: var(--text-muted); font-size: 0.9rem;">No account? </span>
          <button id="goToRegisterBtn" style="background: none; border: none; color: white; text-decoration: underline; cursor: pointer; font-family: var(--font-heading);">Register</button>
        </div>
        
        <button class="js-go-home" style="background: none; border: none; color: var(--text-muted); text-decoration: underline; width: 100%; text-align: center; cursor: pointer;">Return to Database</button>
      </div>
    </div>
  `;
}

function renderRegister() {
  const optionsHtml = `
    <option value="">-- Select a Question --</option>
    <option value="What was the name of your first gym?">What was the name of your first gym?</option>
    <option value="What is your favorite muscle group?">What is your favorite muscle group?</option>
    <option value="Who is your fitness idol?">Who is your fitness idol?</option>
    <option value="What is your ultimate lifting goal?">What is your ultimate lifting goal?</option>
    <option value="What year did you start training?">What year did you start training?</option>
  `;

  return `
    <div class="auth-page animate-fade-in" style="min-height: 70vh; display: flex; align-items: center; justify-content: center; padding: 40px 0;">
      <div class="auth-card" style="background: var(--bg-card); padding: 40px; border: 1px solid rgba(255,255,255,0.1); width: 100%; max-width: 480px; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);">
        <h2 class="${state.environment === 'gym' ? 'text-gradient-gym' : 'text-gradient-home'}" style="margin-bottom: 10px; font-size: 1.5rem; text-align: center;">NEW OPERATIVE REGISTRATION</h2>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 20px; font-size: 0.8rem;">Create an account to securely sync your progress.</p>
        
        <div id="registerError" style="color: var(--accent-error); font-size: 0.8rem; text-align: center; margin-bottom: 15px;"></div>

        <div style="margin-bottom: 15px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">OPERATIVE ID (USERNAME)</label>
          <input type="text" id="regUsername" placeholder="Choose a unique name" class="sci-input" style="margin-top: 5px; padding: 8px;">
        </div>
        
        <div style="margin-bottom: 20px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">PASSCODE</label>
          <input type="password" id="regPassword" placeholder="Create a password" class="sci-input" style="margin-top: 5px; padding: 8px;">
        </div>
        
        <div style="margin-bottom: 15px; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 15px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">SECURITY QUESTION 1</label>
          <select id="regQuestion1" class="sci-select sci-input" style="margin-top: 5px; padding: 8px; font-size: 0.8rem;">
            ${optionsHtml}
          </select>
          <input type="text" id="regAnswer1" placeholder="Your secret answer 1" class="sci-input" style="margin-top: 5px; padding: 8px;">
        </div>
        
        <div style="margin-bottom: 25px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">SECURITY QUESTION 2</label>
          <select id="regQuestion2" class="sci-select sci-input" style="margin-top: 5px; padding: 8px; font-size: 0.8rem;">
            ${optionsHtml}
          </select>
          <input type="text" id="regAnswer2" placeholder="Your secret answer 2" class="sci-input" style="margin-top: 5px; padding: 8px;">
        </div>
        
        <button id="registerSubmitBtn" class="sci-btn" style="width: 100%; font-size: 1rem; padding: 10px; margin-bottom: 15px;">REGISTER & INITIALIZE</button>
        
        <div style="text-align: center;">
          <span style="color: var(--text-muted); font-size: 0.9rem;">Already registered? </span>
          <button id="goToLoginBtn" style="background: none; border: none; color: white; text-decoration: underline; cursor: pointer; font-family: var(--font-heading);">Sign In</button>
        </div>
      </div>
    </div>
  `;
}

function renderForgotPassword() {
  return `
    <div class="auth-page animate-fade-in" style="min-height: 70vh; display: flex; align-items: center; justify-content: center; padding: 40px 0;">
      <div class="auth-card" style="background: var(--bg-card); padding: 40px; border: 1px solid rgba(255,255,255,0.1); width: 100%; max-width: 480px; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);">
        <h2 class="${state.environment === 'gym' ? 'text-gradient-gym' : 'text-gradient-home'}" style="margin-bottom: 10px; font-size: 1.5rem; text-align: center;">SYSTEM RECOVERY</h2>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 20px; font-size: 0.8rem;">Answer your security questions to reset your passcode.</p>
        
        <div id="recoveryError" style="color: var(--accent-error); font-size: 0.8rem; text-align: center; margin-bottom: 15px;"></div>

        <!-- Step 1: Identify User -->
        <div id="recoveryStep1">
          <div style="margin-bottom: 20px;">
            <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">OPERATIVE ID</label>
            <input type="text" id="recUsername" placeholder="Enter your username" class="sci-input" style="margin-top: 5px; padding: 8px;">
          </div>
          <button id="fetchQuestionBtn" class="sci-btn" style="width: 100%; padding: 10px; margin-bottom: 15px;">RETRIEVE SECURITY QUESTIONS</button>
        </div>

        <!-- Step 2: Answer & Reset (Hidden initially) -->
        <div id="recoveryStep2" class="hidden">
          <div style="margin-bottom: 15px;">
            <p id="displayQuestion1" style="font-weight: bold; margin-bottom: 5px; color: var(--accent-${state.environment}); font-size: 0.9rem;"></p>
            <input type="text" id="recAnswer1" placeholder="Answer 1" class="sci-input" style="padding: 8px;">
          </div>
          
          <div style="margin-bottom: 20px;">
            <p id="displayQuestion2" style="font-weight: bold; margin-bottom: 5px; color: var(--accent-${state.environment}); font-size: 0.9rem;"></p>
            <input type="text" id="recAnswer2" placeholder="Answer 2" class="sci-input" style="padding: 8px;">
          </div>
          
          <div style="margin-bottom: 25px; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 15px;">
            <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">NEW PASSCODE</label>
            <input type="password" id="recNewPassword" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" class="sci-input" style="margin-top: 5px; padding: 8px;">
          </div>

          <button id="resetPasswordBtn" class="sci-btn" style="width: 100%; padding: 10px; margin-bottom: 15px;">RESET PASSCODE</button>
        </div>
        
        <div style="text-align: center; margin-top: 10px;">
          <button id="goToLoginBtn2" style="background: none; border: none; color: var(--text-muted); text-decoration: underline; cursor: pointer; font-family: var(--font-heading);">Back to Login</button>
        </div>
      </div>
    </div>
  `;
}

function renderMuscleSelection() {
  return `
    <div class="view-header animate-fade-in">
      <h1 class="${state.environment === 'gym' ? 'text-gradient-gym' : 'text-gradient-home'}">Select Target Muscle</h1>
      <p>Click on the body part you want to train at the ${state.environment.charAt(0).toUpperCase() + state.environment.slice(1)}</p>
    </div>
    <div class="hud-display animate-fade-in">
      <span id="hudText">> SYSTEM_IDLE...</span><span class="typewriter"></span>
    </div>
    <div class="body-map-container animate-fade-in">
      <svg viewBox="0 0 500 380" width="100%" height="100%" style="max-width: 600px; display: block; margin: 0 auto; overflow: visible;">
        <!-- FRONT FIGURE -->
        <g class="figure-front">
          <text x="150" y="10" fill="var(--text-muted)" font-family="var(--font-heading)" font-size="16" text-anchor="middle" letter-spacing="3">FRONT</text>
          
          <circle cx="150" cy="40" r="18" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          <rect x="142" y="60" width="16" height="15" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          
          <circle cx="105" cy="85" r="16" class="muscle-path" data-id="shoulders"><title>Shoulders</title></circle>
          <circle cx="195" cy="85" r="16" class="muscle-path" data-id="shoulders"><title>Shoulders</title></circle>
          
          <path d="M 115 75 L 185 75 L 175 120 L 150 130 L 125 120 Z" class="muscle-path" data-id="chest"><title>Chest</title></path>
          
          <path d="M 127 125 L 150 135 L 173 125 L 165 180 L 135 180 Z" class="muscle-path" data-id="core"><title>Core & Abs</title></path>
          
          <rect x="80" y="100" width="16" height="35" rx="8" transform="rotate(15 88 117)" class="muscle-path" data-id="biceps"><title>Biceps</title></rect>
          <rect x="204" y="100" width="16" height="35" rx="8" transform="rotate(-15 212 117)" class="muscle-path" data-id="biceps"><title>Biceps</title></rect>
          
          <rect x="70" y="140" width="12" height="40" rx="6" transform="rotate(10 76 160)" class="muscle-path" data-id="biceps"><title>Forearms</title></rect>
          <rect x="218" y="140" width="12" height="40" rx="6" transform="rotate(-10 224 160)" class="muscle-path" data-id="biceps"><title>Forearms</title></rect>
          
          <path d="M 130 185 L 170 185 L 160 210 L 150 220 L 140 210 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          
          <rect x="120" y="205" width="22" height="65" rx="11" transform="rotate(5 131 237)" class="muscle-path" data-id="legs"><title>Legs (Quads)</title></rect>
          <rect x="158" y="205" width="22" height="65" rx="11" transform="rotate(-5 169 237)" class="muscle-path" data-id="legs"><title>Legs (Quads)</title></rect>
          
          <rect x="115" y="275" width="18" height="55" rx="9" class="muscle-path" data-id="legs"><title>Calves</title></rect>
          <rect x="167" y="275" width="18" height="55" rx="9" class="muscle-path" data-id="legs"><title>Calves</title></rect>
        </g>
        
        <!-- BACK FIGURE -->
        <g class="figure-back">
          <text x="350" y="10" fill="var(--text-muted)" font-family="var(--font-heading)" font-size="16" text-anchor="middle" letter-spacing="3">BACK</text>
          
          <circle cx="350" cy="40" r="18" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          <rect x="342" y="60" width="16" height="15" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          
          <circle cx="305" cy="85" r="16" class="muscle-path" data-id="shoulders"><title>Shoulders</title></circle>
          <circle cx="395" cy="85" r="16" class="muscle-path" data-id="shoulders"><title>Shoulders</title></circle>
          
          <path d="M 315 75 L 385 75 L 365 150 L 335 150 Z" class="muscle-path" data-id="back"><title>Back</title></path>
          
          <rect x="280" y="100" width="16" height="35" rx="8" transform="rotate(15 288 117)" class="muscle-path" data-id="triceps"><title>Triceps</title></rect>
          <rect x="404" y="100" width="16" height="35" rx="8" transform="rotate(-15 412 117)" class="muscle-path" data-id="triceps"><title>Triceps</title></rect>
          
          <rect x="270" y="140" width="12" height="40" rx="6" transform="rotate(10 276 160)" class="muscle-path" data-id="biceps"><title>Forearms</title></rect>
          <rect x="418" y="140" width="12" height="40" rx="6" transform="rotate(-10 424 160)" class="muscle-path" data-id="biceps"><title>Forearms</title></rect>
          
          <path d="M 325 155 L 375 155 L 385 195 L 350 205 L 315 195 Z" class="muscle-path" data-id="legs"><title>Glutes</title></path>
          
          <rect x="320" y="195" width="22" height="65" rx="11" transform="rotate(5 331 227)" class="muscle-path" data-id="legs"><title>Hamstrings</title></rect>
          <rect x="358" y="195" width="22" height="65" rx="11" transform="rotate(-5 369 227)" class="muscle-path" data-id="legs"><title>Hamstrings</title></rect>
          
          <rect x="315" y="265" width="18" height="55" rx="9" class="muscle-path" data-id="legs"><title>Calves</title></rect>
          <rect x="367" y="265" width="18" height="55" rx="9" class="muscle-path" data-id="legs"><title>Calves</title></rect>
        </g>
      </svg>
    </div>
  `;
}

function renderExerciseLibrary() {
  const muscle = muscles.find(m => m.id === state.selectedMuscleId);
  const filteredExercises = exercises.filter(e => 
    e.muscleId === state.selectedMuscleId && e.environments.includes(state.environment)
  );

  const headerHtml = `
    <button class="back-btn js-back-to-muscles">← Back to Muscles</button>
    <div class="view-header animate-fade-in">
      <h1 class="${state.environment === 'gym' ? 'text-gradient-gym' : 'text-gradient-home'}">${muscle.name} Exercises</h1>
      <p>${filteredExercises.length} exercises available for ${state.environment} training</p>
    </div>
  `;

  if (filteredExercises.length === 0) {
    return `
      ${headerHtml}
      <div class="card animate-fade-in" style="text-align: center; padding: 40px;">
        <h3>No exercises found.</h3>
        <p>We are still adding content for this category.</p>
      </div>
    `;
  }

  const cardsHtml = filteredExercises.map((e, i) => `
    <div class="card exercise-card animate-fade-in" style="animation-delay: ${i * 0.05}s; padding: 0; overflow: hidden; display: flex; flex-direction: column;" data-id="${e.id}">
      <div class="card-video-container" style="width: 100%; height: 180px; background: #000; position: relative;">
        <iframe src="${e.videoUrl}" allow="autoplay; encrypted-media" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.8; transition: opacity 0.3s; pointer-events: none; border: none;"></iframe>
      </div>
      <div style="padding: 24px; flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <h3 style="margin-bottom: 8px;">${e.name}</h3>
          <p style="color: var(--accent-${state.environment}); font-weight: 600; font-size: 0.9rem; margin-bottom: 12px;">${e.sets}</p>
        </div>
        <p style="font-size: 0.9rem;">View perfect form & posture ←’</p>
      </div>
    </div>
  `).join('');

  return `
    ${headerHtml}
    <div class="cards-grid">
      ${cardsHtml}
    </div>
  `;
}

function renderExerciseDetail() {
  const exercise = exercises.find(e => e.id === state.selectedExerciseId);
  
  // Progress Tracking Module HTML
  let trackingHtml = '';
  if (!state.user) {
    trackingHtml = `
      <div class="tracking-locked animate-fade-in" style="margin-top: 20px; padding: 30px; background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.2); text-align: center;">
        <h3 style="margin-bottom: 10px; font-size: 1.2rem;">TRACKING LOCKED</h3>
        <p style="color: var(--text-muted); margin-bottom: 20px;">You must sign in to log sets and view your historical performance data.</p>
        <button class="sci-btn js-open-auth">SIGN IN TO UNLOCK</button>
      </div>
    `;
  } else {
    const history = state.workoutData[exercise.id] || [];
    
    // Default to today
    const todayISO = (function(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
    const todayStr = new Date().toDateString();
    const todaySets = history.filter(h => new Date(h.date).toDateString() === todayStr);
    
    let todaySessionHtml = '<div id="todaySetsList" style="margin-bottom: 15px;">';
    if (todaySets.length > 0) {
      todaySets.forEach((set, idx) => {
        todaySessionHtml += `<div class="session-log-item" data-id="${set.id}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,0.02);border-left:2px solid var(--accent-${state.environment});margin-bottom:8px;"><span style="color:var(--text-muted);font-size:0.85rem;min-width:40px;">SET ${idx + 1}</span><span style="font-weight:bold;color:var(--accent-${state.environment});flex:1;text-align:center;">${set.weight}${set.unit} x ${set.reps} REPS</span><button class="delete-log-btn" data-id="${set.id}" style="background:none;border:none;color:var(--accent-error);cursor:pointer;font-size:1rem;padding:0 4px;opacity:0.7;" title="Delete log">&#x2715;</button></div>`;
      });
    } else {
      let lastMsg = `<p id="noDataMsg" style="color:var(--text-muted);font-size:0.85rem;margin-bottom:10px;">No sets logged for today yet.</p>`;
      if (history.length > 0) {
        const last = [...history].sort((a,b) => new Date(b.date) - new Date(a.date))[0];
        const lastDateStr = new Date(last.date).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'2-digit' });
        lastMsg = `<div id="noDataMsg" style="background:rgba(255,255,255,0.05);padding:8px 12px;margin-bottom:10px;display:flex;justify-content:space-between;border-left:2px solid rgba(255,255,255,0.2);"><span style="font-family:var(--font-heading);font-size:0.8rem;color:var(--text-muted);">LAST SESSION (${lastDateStr}):</span><span style="font-weight:bold;color:var(--text-muted);">${last.weight}${last.unit} x ${last.reps}</span></div>`;
      }
      todaySessionHtml += lastMsg;
    }
    todaySessionHtml += '</div>';

    const currentSetNum = todaySets.length + 1;

    trackingHtml = `
      <div class="tracking-active animate-fade-in" style="margin-top:20px;padding:25px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:10px;">
          <h3 style="font-size:1.1rem;letter-spacing:2px;margin:0;">SESSION LOG</h3>
          <div style="display:flex;align-items:center;gap:8px;">
            <label style="font-size:0.7rem;color:var(--text-muted);font-family:var(--font-heading);letter-spacing:1px;">DATE</label>
            <input type="date" id="logDate" value="${todayISO}" max="${todayISO}"
              style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.2);color:white;padding:4px 8px;font-family:var(--font-heading);font-size:0.75rem;outline:none;cursor:pointer;color-scheme:dark;">
          </div>
        </div>

        ${todaySessionHtml}

        <div style="display:flex;gap:10px;align-items:flex-end;margin-top:10px;">
          <div style="flex:0 0 50px;">
            <label style="font-size:0.7rem;color:var(--text-muted);">SET</label>
            <input type="number" id="logSetNum" value="${currentSetNum}" disabled class="sci-input" style="width:100%;text-align:center;opacity:0.5;">
          </div>
          <div style="flex:1;display:flex;flex-direction:column;">
            <label style="font-size:0.7rem;color:var(--text-muted);">WEIGHT</label>
            <div style="display:flex;">
              <input type="number" id="logWeight" placeholder="0" class="sci-input" style="width:100%;border-right:none;">
              <select id="logUnit" class="sci-select" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:white;padding:0 10px;outline:none;font-family:var(--font-heading);"><option value="kg">KG</option><option value="lbs">LBS</option></select>
            </div>
          </div>
          <div style="flex:0 0 70px;">
            <label style="font-size:0.7rem;color:var(--text-muted);">REPS</label>
            <input type="number" id="logReps" placeholder="0" class="sci-input" style="width:100%;text-align:center;">
          </div>
        </div>
        <button id="submitLog" class="sci-btn" data-ex="${exercise.id}" style="width:100%;margin-top:15px;background:rgba(255,255,255,0.1);">LOG SET</button>
      </div>
    `;
  }

  return `
    <button class="back-btn js-back-to-library">← Back to ${muscles.find(m => m.id === exercise.muscleId).name} Exercises</button>
    <div class="clinic-layout animate-fade-in">
      <div class="clinic-media">
        <div class="clinic-video-wrapper" style="width:100%; aspect-ratio: 16/9; border-radius: 16px; overflow: hidden; border: 2px solid rgba(255,255,255,0.1);">
          <iframe src="${exercise.videoUrl}" allow="autoplay; encrypted-media" allowfullscreen style="width: 100%; height: 100%; border: none;"></iframe>
        </div>
        ${trackingHtml}
      </div>
      
      <div class="clinic-content">
        <h2 class="${state.environment === 'gym' ? 'text-gradient-gym' : 'text-gradient-home'}">${exercise.name}</h2>
        
        <div class="info-section" style="padding: 16px; background: rgba(255,255,255,0.05); border-left: 4px solid var(--accent-${state.environment});">
          <strong style="font-size: 1.1rem; color: var(--accent-${state.environment});">Recommended Sets & Reps:</strong>
          <p style="margin-top: 8px; font-weight: bold; font-size: 1.2rem;">${exercise.sets}</p>
        </div>
        
        <div class="info-section">
          <h3>Execution Steps</h3>
          <ol class="info-list">
            ${exercise.steps.map(step => `<li>${step}</li>`).join('')}
          </ol>
        </div>
        
        <div class="info-section posture">
          <h3>Perfect Posture Checklist</h3>
          <ul class="info-list">
            ${exercise.posture.map(point => `<li>${point}</li>`).join('')}
          </ul>
        </div>
        
        <div class="info-section mistakes">
          <h3>Common Mistakes (What NOT to do)</h3>
          <ul class="info-list mistakes-list">
            ${exercise.mistakes.map(mistake => `<li>${mistake}</li>`).join('')}
          </ul>
        </div>
        
        <div class="info-section">
          <h3>Breathing Cue</h3>
          <p>${exercise.breathing}</p>
        </div>
      </div>
    </div>
  `;
}

function renderDashboard() {
  if (!state.user) return '';

  // Build list of all exercises the user has logged data for
  const loggedExIds = Object.keys(state.workoutData).filter(id => state.workoutData[id]?.length > 0);

  // Default to first logged exercise, or bench-press fallback
  const defaultExId = loggedExIds[0] || 'bench-press';
  const selectedGraphExId = state.dashboardGraphExId || defaultExId;

  // Build graph for the selected exercise
  const rawLogs = (state.workoutData[selectedGraphExId] || [])
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  let graphHtml;

  if (rawLogs.length === 0) {
    graphHtml = `<p style="color: var(--text-muted); padding: 40px; text-align: center;">No data logged yet. Start logging sets to see your growth chart!</p>`;
  } else {
    // Aggregate: for each calendar date, take the MAX weight lifted
    const byDate = {};
    rawLogs.forEach(log => {
      const dateKey = new Date(log.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      const w = parseFloat(log.weight);
      if (!byDate[dateKey] || w > byDate[dateKey].weight) {
        byDate[dateKey] = { weight: w, unit: log.unit, reps: log.reps };
      }
    });

    const datePoints = Object.entries(byDate); // [ [dateStr, {weight, unit}], ... ]
    const weights = datePoints.map(([, v]) => v.weight);
    const minW = Math.min(...weights);
    const maxW = Math.max(...weights);
    const range = maxW - minW || 1; // avoid division by zero when all same

    const PAD_LEFT = 42;  // space for Y labels
    const PAD_BOT  = 28;  // space for X labels
    const W = 520;        // internal SVG width
    const H = 160;        // internal SVG height (plot area)
    const totalW = W + PAD_LEFT;
    const totalH = H + PAD_BOT + 10;

    // Compute SVG points
    const pts = datePoints.map(([, v], i) => {
      const x = PAD_LEFT + (datePoints.length === 1 ? W / 2 : (i / (datePoints.length - 1)) * W);
      const y = 10 + H - ((v.weight - minW) / range) * H;
      return { x, y, weight: v.weight, unit: v.unit };
    });

    const polylinePoints = pts.map(p => `${p.x},${p.y}`).join(' ');

    // Y-axis labels (3 ticks: min, mid, max)
    const yTicks = [minW, (minW + maxW) / 2, maxW].map((w, ti) => {
      const y = 10 + H - ((w - minW) / range) * H;
      return `<text x="${PAD_LEFT - 6}" y="${y + 4}" text-anchor="end" fill="rgba(255,255,255,0.4)" font-size="9" font-family="monospace">${Math.round(w)}</text>
              <line x1="${PAD_LEFT}" y1="${y}" x2="${PAD_LEFT + W}" y2="${y}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3,3"/>`;
    }).join('');

    // X-axis date labels â€” show max 6 to avoid crowding
    const step = Math.max(1, Math.ceil(datePoints.length / 6));
    const xLabels = datePoints
      .filter((_, i) => i % step === 0 || i === datePoints.length - 1)
      .map(([dateStr], idx) => {
        const origIdx = datePoints.findIndex(([d]) => d === dateStr);
        const x = PAD_LEFT + (datePoints.length === 1 ? W / 2 : (origIdx / (datePoints.length - 1)) * W);
        return `<text x="${x}" y="${totalH - 4}" text-anchor="middle" fill="rgba(255,255,255,0.4)" font-size="8" font-family="monospace">${dateStr}</text>`;
      }).join('');

    // Dots with tooltips
    const dots = pts.map(p =>
      `<circle cx="${p.x}" cy="${p.y}" r="4" fill="var(--accent-${state.environment})" stroke="#0f0f11" stroke-width="2" style="filter: drop-shadow(0 0 4px var(--accent-${state.environment}));">
        <title>${p.weight}${p.unit}</title>
       </circle>`
    ).join('');

    // Fill area under the line
    const areaPoints = `${pts[0].x},${10 + H} ${polylinePoints} ${pts[pts.length - 1].x},${10 + H}`;

    graphHtml = `
      <svg viewBox="0 0 ${totalW} ${totalH}" width="100%" style="overflow: visible; margin-top: 15px;">
        <!-- Grid & Y labels -->
        ${yTicks}
        <!-- Area fill -->
        <polygon points="${areaPoints}" fill="url(#graphGradient)" opacity="0.2"/>
        <!-- Gradient def -->
        <defs>
          <linearGradient id="graphGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent-${state.environment})" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="var(--accent-${state.environment})" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Line -->
        <polyline fill="none" stroke="var(--accent-${state.environment})" stroke-width="2.5"
          points="${polylinePoints}"
          style="filter: drop-shadow(0 0 6px var(--accent-${state.environment}));"/>
        <!-- Dots -->
        ${dots}
        <!-- X labels -->
        ${xLabels}
        <!-- Axes -->
        <line x1="${PAD_LEFT}" y1="10" x2="${PAD_LEFT}" y2="${10 + H}" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <line x1="${PAD_LEFT}" y1="${10 + H}" x2="${PAD_LEFT + W}" y2="${10 + H}" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
      </svg>
      <p style="color: var(--text-muted); font-size: 0.75rem; text-align: right; margin-top: 4px;">Max weight per session Â· ${datePoints.length} session${datePoints.length > 1 ? 's' : ''} tracked</p>
    `;
  }

  // Exercise selector for the graph
  const exerciseSelectorHtml = loggedExIds.length > 0 ? `
    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
      <h3 style="letter-spacing: 2px; margin: 0; white-space: nowrap;">PROGRESS GRAPH</h3>
      <select id="graphExerciseSelect" style="background: #1c1c1f; border: 1px solid rgba(255,255,255,0.25); color: #ffffff; padding: 5px 10px; font-family: var(--font-heading); font-size: 0.75rem; outline: none; cursor: pointer; flex: 1; border-radius: 2px;">
        ${loggedExIds.map(id => {
          const ex = exercises.find(e => e.id === id);
          return `<option value="${id}" ${id === selectedGraphExId ? 'selected' : ''} style="background:#1c1c1f;color:#ffffff;">${ex ? ex.name : id}</option>`;
        }).join('')}
      </select>
    </div>
  ` : `<h3 style="letter-spacing: 2px; margin-bottom: 5px;">PROGRESS GRAPH</h3>`;

  // Recent Activity
  let recentHtml = '';
  const allLogs = [];
  Object.keys(state.workoutData).forEach(exId => {
    state.workoutData[exId].forEach(log => {
      allLogs.push({...log, exId});
    });
  });
  allLogs.sort((a, b) => new Date(b.date) - new Date(a.date));
  const recentLogs = allLogs.slice(0, 8);

  if (recentLogs.length > 0) {
    recentHtml = recentLogs.map(log => {
      const exName = exercises.find(e => e.id === log.exId)?.name || 'Unknown';
      const dateStr = new Date(log.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
      const timeStr = new Date(log.date).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      return `<div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.05);">
        <span style="font-weight: bold; font-size: 0.9rem;">${exName}</span>
        <span style="color: var(--accent-${state.environment}); font-family: var(--font-heading); font-size: 0.9rem;">${log.weight}${log.unit} Ã— ${log.reps} reps</span>
        <span style="color: var(--text-muted); font-size: 0.75rem;">${dateStr} ${timeStr}</span>
      </div>`;
    }).join('');
  } else {
    recentHtml = '<p style="color: var(--text-muted); padding: 20px; text-align: center;">No activity logged yet.</p>';
  }

  return `
    <button class="back-btn js-go-home">← ABORT TO HOME</button>
    <div class="dashboard-layout animate-fade-in" style="max-width: 860px; margin: 0 auto;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.1);">
        <h1 class="${state.environment === 'gym' ? 'text-gradient-gym' : 'text-gradient-home'}" style="font-size: 1.8rem; margin: 0;">OPERATIVE_ID: ${state.user.username.toUpperCase()}</h1>
        <button id="logoutBtn" class="sci-btn" style="background: transparent; border-color: var(--accent-error); color: var(--accent-error); font-size: 0.8rem; padding: 6px 12px;">TERMINATE SESSION</button>
      </div>

      <div style="background: rgba(255,255,255,0.02); padding: 30px; margin-bottom: 30px; border: 1px solid rgba(255,255,255,0.05); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);">
        ${exerciseSelectorHtml}
        ${graphHtml}
      </div>
        
      <div style="background: rgba(255,255,255,0.02); padding: 30px; border: 1px solid rgba(255,255,255,0.05); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);">
        <h3 style="letter-spacing: 2px; margin-bottom: 15px;">RECENT ACTIVITY LOG</h3>
        ${recentHtml}
      </div>
    </div>
  `;
}


// Event Listeners (Delegated)
function attachEventListeners() {
  // Environment Toggle
  const toggleOptions = document.querySelectorAll('.toggle-option');
  toggleOptions.forEach(opt => {
    opt.addEventListener('click', (e) => {
      const env = e.target.dataset.env;
      if (env !== state.environment) {
        setEnvironment(env);
      }
    });
  });

  // Global Navigation
  document.querySelectorAll('.js-go-home').forEach(btn => {
    btn.addEventListener('click', () => setView('muscleSelection'));
  });
  document.querySelectorAll('.js-back-to-muscles').forEach(btn => {
    btn.addEventListener('click', () => setView('muscleSelection'));
  });
  document.querySelectorAll('.js-back-to-library').forEach(btn => {
    btn.addEventListener('click', () => setView('exerciseLibrary'));
  });
  document.querySelectorAll('.js-open-dashboard').forEach(btn => {
    btn.addEventListener('click', () => setView('dashboard'));
  });
  document.querySelectorAll('.js-open-auth').forEach(btn => {
    btn.addEventListener('click', () => setView('signIn'));
  });

  // --- AUTH ROUTING ---
  const goToRegisterBtn = document.getElementById('goToRegisterBtn');
  if (goToRegisterBtn) goToRegisterBtn.addEventListener('click', () => setView('register'));

  const goToLoginBtn = document.getElementById('goToLoginBtn');
  if (goToLoginBtn) goToLoginBtn.addEventListener('click', () => setView('signIn'));

  const goToLoginBtn2 = document.getElementById('goToLoginBtn2');
  if (goToLoginBtn2) goToLoginBtn2.addEventListener('click', () => setView('signIn'));

  const forgotPassBtn = document.getElementById('forgotPassBtn');
  if (forgotPassBtn) forgotPassBtn.addEventListener('click', () => setView('forgotPassword'));

  // --- API CALLS ---
  // Login
  const loginSubmitBtn = document.getElementById('loginSubmitBtn');
  if (loginSubmitBtn) {
    loginSubmitBtn.addEventListener('click', async () => {
      const username = document.getElementById('authUsername').value.trim();
      const password = document.getElementById('authPassword').value;
      const errorDiv = document.getElementById('loginError');
      
      if (!username || !password) return errorDiv.textContent = 'Please enter both username and password.';

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });
        const data = await res.json();

        if (!res.ok) {
          errorDiv.textContent = data.error;
        } else {
          saveLocalUser(data.user, data.token);
          await fetchWorkouts();
          setView('dashboard');
        }
      } catch (err) {
        errorDiv.textContent = 'Cannot connect to server.';
      }
    });
  }

  // Register
  const registerSubmitBtn = document.getElementById('registerSubmitBtn');
  if (registerSubmitBtn) {
    registerSubmitBtn.addEventListener('click', async () => {
      const username = document.getElementById('regUsername').value.trim();
      const password = document.getElementById('regPassword').value;
      const q1 = document.getElementById('regQuestion1').value;
      const a1 = document.getElementById('regAnswer1').value;
      const q2 = document.getElementById('regQuestion2').value;
      const a2 = document.getElementById('regAnswer2').value;
      const errorDiv = document.getElementById('registerError');

      if (!username || !password || !q1 || !a1 || !q2 || !a2) {
        return errorDiv.textContent = 'All fields are required.';
      }

      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password, q1, a1, q2, a2 })
        });
        const data = await res.json();

        if (!res.ok) {
          errorDiv.textContent = data.error;
        } else {
          // Auto login after register
          const loginRes = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
          });
          const loginData = await loginRes.json();
          saveLocalUser(loginData.user, loginData.token);
          setView('dashboard');
        }
      } catch (err) {
        errorDiv.textContent = 'Cannot connect to server.';
      }
    });
  }

  // Forgot Password
  const fetchQuestionBtn = document.getElementById('fetchQuestionBtn');
  if (fetchQuestionBtn) {
    fetchQuestionBtn.addEventListener('click', async () => {
      const username = document.getElementById('recUsername').value.trim();
      const errorDiv = document.getElementById('recoveryError');
      if (!username) return errorDiv.textContent = 'Enter a username first.';

      try {
        const res = await fetch('/api/auth/get-security-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username })
        });
        const data = await res.json();

        if (!res.ok) {
          errorDiv.textContent = data.error;
        } else {
          errorDiv.textContent = '';
          document.getElementById('recoveryStep1').classList.add('hidden');
          document.getElementById('recoveryStep2').classList.remove('hidden');
          
          if (data.questions.length >= 2) {
            document.getElementById('displayQuestion1').textContent = data.questions[0];
            document.getElementById('displayQuestion2').textContent = data.questions[1];
          } else {
            // legacy support
            document.getElementById('displayQuestion1').textContent = data.questions[0];
            document.getElementById('displayQuestion2').parentElement.style.display = 'none';
          }
        }
      } catch (err) {
        errorDiv.textContent = 'Cannot connect to server.';
      }
    });
  }

  const resetPasswordBtn = document.getElementById('resetPasswordBtn');
  if (resetPasswordBtn) {
    resetPasswordBtn.addEventListener('click', async () => {
      const username = document.getElementById('recUsername').value.trim();
      const a1 = (document.getElementById('recAnswer1').value || '').trim();
      const a2 = (document.getElementById('recAnswer2').value || '').trim();
      const newPassword = document.getElementById('recNewPassword').value;
      const errorDiv = document.getElementById('recoveryError');

      if (!a1 || !a2 || !newPassword) return errorDiv.textContent = 'Please fill out all fields.';
      if (!username) return errorDiv.textContent = 'Session expired. Please go back and enter your username again.';

      try {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, a1, a2, newPassword })
        });
        const data = await res.json();

        if (!res.ok) {
          errorDiv.textContent = data.error;
        } else {
          errorDiv.style.color = 'var(--accent-gym)';
          errorDiv.textContent = 'Passcode reset! Redirecting to login...';
          setTimeout(() => setView('signIn'), 2000);
        }
      } catch (err) {
        errorDiv.textContent = 'Cannot connect to server.';
      }
    });
  }


  // Muscle Selection (SVG Map)
  const musclePaths = document.querySelectorAll('.muscle-path');
  const hudText = document.getElementById('hudText');
  let typeInterval;

  musclePaths.forEach(path => {
    path.addEventListener('click', (e) => {
      const muscleId = e.currentTarget.dataset.id;
      if (muscleId) {
        setView('exerciseLibrary', { muscleId });
      }
    });

    path.addEventListener('mouseenter', (e) => {
      if (!hudText) return;
      clearInterval(typeInterval);
      const title = e.currentTarget.querySelector('title')?.textContent || 'UNKNOWN_REGION';
      const targetText = `> SCANNING: [ ${title.toUpperCase()} ]`;
      let i = 0;
      hudText.textContent = '';
      typeInterval = setInterval(() => {
        hudText.textContent += targetText.charAt(i);
        i++;
        if (i >= targetText.length) clearInterval(typeInterval);
      }, 30);
    });

    path.addEventListener('mouseleave', () => {
      if (!hudText) return;
      clearInterval(typeInterval);
      hudText.textContent = '> SYSTEM_IDLE...';
    });
  });

  // Exercise Selection
  const exerciseCards = document.querySelectorAll('.exercise-card');
  exerciseCards.forEach(card => {
    card.addEventListener('click', (e) => {
      const exerciseId = e.currentTarget.dataset.id;
      setView('exerciseDetail', { exerciseId });
    });
  });

  const submitLogBtn = document.getElementById('submitLog');
  if (submitLogBtn) {
    const exId = submitLogBtn.dataset.ex;

    // Refresh the sets list when date changes
    const logDateInput = document.getElementById('logDate');
    const todaySetsList = document.getElementById('todaySetsList');
    const setNumInput = document.getElementById('logSetNum');

    function refreshSessionDisplay(dateValue) {
      const history = state.workoutData[exId] || [];
      const selDateStr = new Date(dateValue + 'T12:00:00').toDateString();
      const setsForDate = history.filter(h => new Date(h.date).toDateString() === selDateStr);
      todaySetsList.innerHTML = '';
      if (setsForDate.length > 0) {
        setsForDate.forEach((set, idx) => {
          todaySetsList.insertAdjacentHTML('beforeend',
            `<div class="session-log-item" data-id="${set.id}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,0.02);border-left:2px solid var(--accent-${state.environment});margin-bottom:8px;"><span style="color:var(--text-muted);font-size:0.85rem;min-width:40px;">SET ${idx + 1}</span><span style="font-weight:bold;color:var(--accent-${state.environment});flex:1;text-align:center;">${set.weight}${set.unit} x ${set.reps} REPS</span><button class="delete-log-btn" data-id="${set.id}" style="background:none;border:none;color:var(--accent-error);cursor:pointer;font-size:1rem;padding:0 4px;opacity:0.7;" title="Delete log">&#x2715;</button></div>`
          );
        });
      } else {
        todaySetsList.insertAdjacentHTML('beforeend',
          `<p id="noDataMsg" style="color:var(--text-muted);font-size:0.85rem;margin-bottom:10px;">No sets logged for this date yet.</p>`
        );
      }
      if (setNumInput) setNumInput.value = setsForDate.length + 1;
    }

    if (logDateInput) {
      logDateInput.addEventListener('change', (e) => refreshSessionDisplay(e.target.value));
    }

    submitLogBtn.addEventListener('click', async () => {
      const weightInput = document.getElementById('logWeight');
      const repsInput   = document.getElementById('logReps');
      const unitInput   = document.getElementById('logUnit');
      const setNumInput = document.getElementById('logSetNum');
      const logDateInput = document.getElementById('logDate');

      const weight = weightInput.value;
      const reps   = repsInput.value;
      const unit   = unitInput.value;
      const exId   = submitLogBtn.dataset.ex;

      // Use selected date at noon to avoid timezone date-flip
      const selectedDate = logDateInput ? logDateInput.value : (function(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
      const dateISO = new Date(selectedDate + 'T12:00:00').toISOString();

      if (!weight || !reps) {
        alert('ERROR: Input required parameters (Weight and Reps).');
        return;
      }

      try {
        const res = await fetch('/api/workouts/log', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${state.token}`
          },
          body: JSON.stringify({ exId, weight, reps, unit, date: dateISO })
        });

        if (res.ok) {
          const newLog = await res.json();
          if (!state.workoutData[exId]) state.workoutData[exId] = [];
          state.workoutData[exId].push(newLog);

          // Update visible list
          const todaySetsList = document.getElementById('todaySetsList');
          const noDataMsg = document.getElementById('noDataMsg');
          if (noDataMsg) noDataMsg.remove();

          const setNum = parseInt(setNumInput.value);
          todaySetsList.insertAdjacentHTML('beforeend',
            `<div class="session-log-item animate-fade-in" data-id="${newLog.id}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,0.05);border-left:2px solid var(--accent-${state.environment});margin-bottom:8px;"><span style="color:var(--text-muted);font-size:0.85rem;min-width:40px;">SET ${setNum}</span><span style="font-weight:bold;color:var(--accent-${state.environment});flex:1;text-align:center;">${weight}${unit} x ${reps} REPS</span><button class="delete-log-btn" data-id="${newLog.id}" style="background:none;border:none;color:var(--accent-error);cursor:pointer;font-size:1rem;padding:0 4px;opacity:0.7;" title="Delete log">&#x2715;</button></div>`
          );

          setNumInput.value = setNum + 1;
          repsInput.value = '';

          // Visual feedback
          const orig = submitLogBtn.textContent;
          submitLogBtn.textContent = 'LOGGED!';
          submitLogBtn.style.background = `var(--accent-${state.environment})`;
          submitLogBtn.style.color = 'black';
          setTimeout(() => {
            submitLogBtn.textContent = orig;
            submitLogBtn.style.background = 'rgba(255,255,255,0.1)';
            submitLogBtn.style.color = 'white';
          }, 1000);
        } else {
          alert('Server error logging set.');
        }
      } catch (err) {
        alert('Network error connecting to backend.');
      }
    });
  }


  // Delete Log Entry
  const todaySetsListEl = document.getElementById('todaySetsList');
  if (todaySetsListEl) {
    todaySetsListEl.addEventListener('click', async (e) => {
      const btn = e.target.closest('.delete-log-btn');
      if (!btn) return;
      const logId = btn.dataset.id;
      if (!logId) return;

      try {
        const res = await fetch(`/api/workouts/${logId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${state.token}` }
        });
        if (res.ok) {
          // Remove from state
          Object.keys(state.workoutData).forEach(exId => {
            state.workoutData[exId] = state.workoutData[exId].filter(w => w.id !== logId);
          });
          // Remove from DOM
          const row = btn.closest('.session-log-item');
          if (row) {
            row.style.transition = 'opacity 0.3s';
            row.style.opacity = '0';
            setTimeout(() => {
              row.remove();
              // Update set numbers
              const items = todaySetsListEl.querySelectorAll('.session-log-item');
              items.forEach((item, i) => {
                const setLabel = item.querySelector('span:first-child');
                if (setLabel) setLabel.textContent = `SET ${i + 1}`;
              });
              // Update set counter
              const setNumInput = document.getElementById('logSetNum');
              if (setNumInput) setNumInput.value = items.length;
              // Show empty message if no sets left
              if (items.length === 0) {
                todaySetsListEl.insertAdjacentHTML('beforeend', '<p id="noDataMsg" style="color:var(--text-muted);font-size:0.85rem;margin-bottom:10px;">No sets logged for this date yet.</p>');
              }
            }, 300);
          }
        } else {
          alert('Could not delete log.');
        }
      } catch (err) {
        alert('Network error.');
      }
    });
  }

  // Dashboard Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      saveLocalUser(null, null);
      setView('muscleSelection');
    });
  }

  // Dashboard Graph â€” Exercise Selector
  const graphExerciseSelect = document.getElementById('graphExerciseSelect');
  if (graphExerciseSelect) {
    graphExerciseSelect.addEventListener('change', (e) => {
      state.dashboardGraphExId = e.target.value;
      // Re-render only dashboard content without full page reload
      const mainContent = document.querySelector('.main-content');
      if (mainContent) {
        mainContent.innerHTML = renderCurrentView();
        attachEventListeners();
      }
    });
  }
}

// Boot the app
init();
