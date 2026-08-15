// LocalStorage persistence utility with clean 100% dynamic Day 0 initial state & Lockscreen security

const STORAGE_KEY = 'futureme_app_state_v3';
const SECURITY_KEY = 'futureme_security_pin_v1';

export const FRESH_START_STATE = {
  user: {
    name: 'Keerthi',
    tagline: 'Building my future one day at a time ✦'
  },
  streak: {
    count: 0,
    lastCheckedIn: null,
    history: Array.from({ length: 30 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (29 - i));
      const dateStr = d.toISOString().split('T')[0];
      return { date: dateStr, completed: false };
    })
  },
  goals: [
    {
      id: 'g1',
      title: 'Master Modern Web Architecture & Design',
      category: 'Skill & Career',
      targetDate: '2026-10-31',
      progress: 0,
      completed: false,
      color: '#C8B294'
    },
    {
      id: 'g2',
      title: 'Maintain 30-Minute Daily Reading Habit',
      category: 'Personal Growth',
      targetDate: '2026-12-15',
      progress: 0,
      completed: false,
      color: '#B8955A'
    }
  ],
  todayStep: {
    task: '',
    completed: false,
    timerSeconds: 900 // 15 minutes
  },
  countdown: {
    targetDate: '2027-01-01',
    eventTitle: 'UNTIL I BECOME A LITTLE CLOSER TO HER'
  },
  letters: [],
  stats: {
    focusSessionsCompleted: 0,
    totalFocusMinutes: 0,
    goalsCompletedCount: 0
  },
  activeMemberId: 'v'
};

export const loadAppState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveAppState(FRESH_START_STATE);
      return FRESH_START_STATE;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load state from localStorage:', err);
    return FRESH_START_STATE;
  }
};

export const saveAppState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save state to localStorage:', err);
  }
};

export const resetToFreshStart = () => {
  localStorage.removeItem(STORAGE_KEY);
  saveAppState(FRESH_START_STATE);
  return FRESH_START_STATE;
};

// Security PIN Helpers
export const getSavedPin = () => {
  try {
    return localStorage.getItem(SECURITY_KEY);
  } catch (e) {
    return null;
  }
};

export const savePin = (pin) => {
  try {
    localStorage.setItem(SECURITY_KEY, pin);
  } catch (e) {
    console.error('Failed to save PIN:', e);
  }
};
