const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const { Firestore } = require('@google-cloud/firestore');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Firestore
const db = new Firestore();
const usersCol = db.collection('users');
const workoutsCol = db.collection('workouts');

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-train-tribe-key-123';

// --- MIDDLEWARE ---
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: 'Access denied. No token provided.' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token.' });
    req.user = user;
    next();
  });
}

// --- AUTH ROUTES ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, q1, a1, q2, a2 } = req.body;
    
    if (!username || !password || !q1 || !a1 || !q2 || !a2) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const userSnapshot = await usersCol.where('username_lower', '==', username.toLowerCase()).get();
    if (!userSnapshot.empty) {
      return res.status(400).json({ error: 'This Operative ID is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const hashedA1 = await bcrypt.hash(a1.toLowerCase().trim(), 10);
    const hashedA2 = await bcrypt.hash(a2.toLowerCase().trim(), 10);

    const newUser = {
      username,
      username_lower: username.toLowerCase(),
      password: hashedPassword,
      q1,
      a1: hashedA1,
      q2,
      a2: hashedA2,
      createdAt: new Date().toISOString()
    };

    const docRef = await usersCol.add(newUser);
    res.status(201).json({ message: 'User registered successfully!', id: docRef.id });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ error: 'Server error during registration.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const snapshot = await usersCol.where('username_lower', '==', username.toLowerCase()).limit(1).get();
    if (snapshot.empty) return res.status(400).json({ error: 'Invalid credentials.' });

    const userDoc = snapshot.docs[0];
    const user = userDoc.data();

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Invalid credentials.' });

    const token = jwt.sign({ id: userDoc.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({ token, user: { id: userDoc.id, username: user.username } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error during login.' });
  }
});

app.post('/api/auth/get-security-questions', async (req, res) => {
  try {
    const { username } = req.body;
    const snapshot = await usersCol.where('username_lower', '==', username.toLowerCase()).limit(1).get();
    
    if (snapshot.empty) return res.status(404).json({ error: 'User not found.' });
    
    const user = snapshot.docs[0].data();
    const questions = user.q1 && user.q2 ? [user.q1, user.q2] : [user.securityQuestion];
    res.json({ questions });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { username, a1, a2, securityAnswer, newPassword } = req.body;
    
    const snapshot = await usersCol.where('username_lower', '==', username.toLowerCase()).limit(1).get();
    if (snapshot.empty) return res.status(404).json({ error: 'User not found.' });

    const userDoc = snapshot.docs[0];
    const user = userDoc.data();
    let valid = false;

    if (user.q1 && user.q2 && a1 && a2) {
      const validA1 = await bcrypt.compare(a1.toLowerCase().trim(), user.a1);
      const validA2 = await bcrypt.compare(a2.toLowerCase().trim(), user.a2);
      valid = validA1 && validA2;
    } else if (user.securityAnswer && securityAnswer) {
      valid = await bcrypt.compare(securityAnswer.toLowerCase().trim(), user.securityAnswer);
    }
    
    if (!valid) return res.status(400).json({ error: 'Incorrect security answers.' });

    const newHashedPassword = await bcrypt.hash(newPassword, 10);
    await userDoc.ref.update({ password: newHashedPassword });

    res.json({ message: 'Password reset successful!' });
  } catch (err) {
    res.status(500).json({ error: 'Server error during password reset.' });
  }
});

// --- WORKOUT ROUTES ---
app.get('/api/workouts', authenticateToken, async (req, res) => {
  try {
    const snapshot = await workoutsCol.where('userId', '==', req.user.id).get();
    
    const workoutData = {};
    snapshot.forEach(doc => {
      const data = { id: doc.id, ...doc.data() };
      if (!workoutData[data.exId]) workoutData[data.exId] = [];
      workoutData[data.exId].push(data);
    });

    res.json(workoutData);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching workouts.' });
  }
});

app.post('/api/workouts/log', authenticateToken, async (req, res) => {
  try {
    const { exId, weight, reps, unit, date } = req.body;
    
    if (!exId || !weight || !reps) {
      return res.status(400).json({ error: 'Missing required workout data.' });
    }

    const newLog = {
      userId: req.user.id,
      exId,
      weight,
      reps,
      unit: unit || 'kg',
      date: date || new Date().toISOString()
    };

    const docRef = await workoutsCol.add(newLog);
    res.status(201).json({ id: docRef.id, ...newLog });
  } catch (err) {
    res.status(500).json({ error: 'Server error logging workout.' });
  }
});

app.delete('/api/workouts/:id', authenticateToken, async (req, res) => {
  try {
    const docRef = workoutsCol.doc(req.params.id);
    const doc = await docRef.get();
    
    if (!doc.exists || doc.data().userId !== req.user.id) {
      return res.status(404).json({ error: 'Log not found or not yours.' });
    }

    await docRef.delete();
    res.json({ message: 'Log deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error deleting log.' });
  }
});

// --- SERVE FRONTEND ---
// In production, we serve the built frontend from the 'public' folder
const frontendPath = path.join(__dirname, 'public');
app.use(express.static(frontendPath));

app.get('*path', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Train Tribe Backend running on port ${PORT}`));
