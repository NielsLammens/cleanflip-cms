import express from 'express';
import cors from 'cors';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { initDb, runAsync, getAsync, allAsync } from './db.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const ADMIN_EMAIL = 'admin@cleanflip.be';
const ADMIN_PASSWORD = 'ChangeMeOnFirstLogin123!';

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    req.userEmail = decoded.email;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Auth endpoints
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await getAsync('SELECT * FROM users WHERE email = ?', [email]);

    if (!user || !await bcryptjs.compare(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const hash = await bcryptjs.hash(password, 10);

    const result = await runAsync(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
      [email, hash, name]
    );

    const token = jwt.sign({ id: result.id, email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: result.id, email, name } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Content endpoints
app.get('/api/content', async (req, res) => {
  try {
    const content = await allAsync('SELECT page, section, key, value FROM content ORDER BY page, section');
    const grouped = {};

    content.forEach(item => {
      if (!grouped[item.page]) grouped[item.page] = {};
      if (!grouped[item.page][item.section]) grouped[item.page][item.section] = {};
      grouped[item.page][item.section][item.key] = item.value;
    });

    res.json(grouped);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/content/:page/:section', async (req, res) => {
  try {
    const { page, section } = req.params;
    const content = await allAsync(
      'SELECT key, value FROM content WHERE page = ? AND section = ?',
      [page, section]
    );

    const result = {};
    content.forEach(item => {
      result[item.key] = item.value;
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/content/:page/:section/:key', authMiddleware, async (req, res) => {
  try {
    const { page, section, key } = req.params;
    const { value } = req.body;

    const old = await getAsync(
      'SELECT value FROM content WHERE page = ? AND section = ? AND key = ?',
      [page, section, key]
    );

    await runAsync(
      `INSERT INTO content (page, section, key, value) VALUES (?, ?, ?, ?)
       ON CONFLICT(page, section, key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP`,
      [page, section, key, value]
    );

    await runAsync(
      'INSERT INTO audit_log (user_id, action, page, section, old_value, new_value) VALUES (?, ?, ?, ?, ?, ?)',
      [req.userId, 'update', page, section, old?.value || '', value]
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Audit log endpoint
app.get('/api/audit-log', authMiddleware, async (req, res) => {
  try {
    const logs = await allAsync(
      `SELECT al.*, u.email as user_email FROM audit_log al
       LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC LIMIT 100`
    );
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Initialize and start
initDb().then(() => {
  // Create default admin user if it doesn't exist
  getAsync('SELECT * FROM users WHERE email = ?', [ADMIN_EMAIL])
    .then(user => {
      if (!user) {
        bcryptjs.hash(ADMIN_PASSWORD, 10).then(hash => {
          runAsync('INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
            [ADMIN_EMAIL, hash, 'Admin']);
          console.log(`\n✅ Admin user created: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
          console.log(`⚠️  CHANGE THIS PASSWORD IMMEDIATELY in the admin panel!\n`);
        });
      }
    });

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`\n🚀 CMS Server running at http://localhost:${PORT}`);
    console.log(`📊 Admin panel: http://localhost:${PORT}/admin.html\n`);
  });
}).catch(err => {
  console.error('Database initialization failed:', err);
  process.exit(1);
});
