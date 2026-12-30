const USERS_KEY = 'readora_users_v1';
const SESSION_KEY = 'readora_session_v1';

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

async function hashPassword(password, salt) {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return toHex(digest);
}

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function sanitizeUser(user) {
  const { passwordHash, salt, ...safe } = user;
  return safe;
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function registerUser({ name, email, password, readingGoal = 'Intermediate' }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanName || !cleanEmail || password.length < 6) {
    throw new Error('Please provide a name, valid email, and password (min 6 characters).');
  }

  const users = loadUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists.');
  }

  const salt = generateSalt();
  const passwordHash = await hashPassword(password, salt);
  const newUser = {
    id: crypto.randomUUID ? crypto.randomUUID() : `user_${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    readingGoal,
    bio: '',
    createdAt: new Date().toISOString(),
    salt,
    passwordHash,
  };

  saveUsers([...users, newUser]);
  const safeUser = sanitizeUser(newUser);
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  return safeUser;
}

export async function loginUser({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  const users = loadUsers();
  const user = users.find((u) => u.email === cleanEmail);
  if (!user) {
    throw new Error('Invalid email or password.');
  }

  const candidateHash = await hashPassword(password, user.salt);
  if (candidateHash !== user.passwordHash) {
    throw new Error('Invalid email or password.');
  }

  const safeUser = sanitizeUser(user);
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  return safeUser;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

export function updateProfile(userId, { name, readingGoal, bio }) {
  const users = loadUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) {
    throw new Error('User not found.');
  }

  const updated = {
    ...users[idx],
    name: name.trim() || users[idx].name,
    readingGoal: readingGoal || users[idx].readingGoal,
    bio: bio ?? users[idx].bio,
  };

  users[idx] = updated;
  saveUsers(users);
  const safeUser = sanitizeUser(updated);
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  return safeUser;
}
