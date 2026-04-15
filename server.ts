import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_dev';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());
  app.use(cookieParser());

  // --- Mock Database ---
  const users: any[] = [];
  const appointments: any[] = [];
  const blogs: any[] = [
    {
      id: '1',
      title: 'Understanding Heart Health',
      content: 'Heart disease is the leading cause of death worldwide. Learn how to keep your heart healthy through diet and exercise...',
      author: 'Dr. Sarah Johnson',
      date: '2026-04-10',
      image: 'https://picsum.photos/seed/heart/800/400'
    },
    {
      id: '2',
      title: 'The Importance of Mental Wellness',
      content: 'Mental health is just as important as physical health. In this post, we explore techniques for stress management...',
      author: 'Dr. Michael Chen',
      date: '2026-04-12',
      image: 'https://picsum.photos/seed/mental/800/400'
    }
  ];

  const doctors = [
    { id: 'd1', name: 'Dr. Sarah Johnson', specialty: 'Cardiology', experience: '15 years', image: 'https://picsum.photos/seed/doc1/400/400', availability: ['Mon', 'Wed', 'Fri'] },
    { id: 'd2', name: 'Dr. Michael Chen', specialty: 'Neurology', experience: '12 years', image: 'https://picsum.photos/seed/doc2/400/400', availability: ['Tue', 'Thu', 'Sat'] },
    { id: 'd3', name: 'Dr. Emily White', specialty: 'Pediatrics', experience: '10 years', image: 'https://picsum.photos/seed/doc3/400/400', availability: ['Mon', 'Tue', 'Thu'] },
    { id: 'd4', name: 'Dr. David Smith', specialty: 'Orthopedics', experience: '20 years', image: 'https://picsum.photos/seed/doc4/400/400', availability: ['Wed', 'Fri', 'Sat'] },
  ];

  // --- Auth Routes ---
  app.post('/api/auth/register', async (req, res) => {
    const { email, password, name, role } = req.body;
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: Date.now().toString(), email, password: hashedPassword, name, role };
    users.push(newUser);
    const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET);
    res.json({ token, user: { id: newUser.id, email, name, role } });
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
  });

  // --- Appointment Routes ---
  app.get('/api/appointments', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'Unauthorized' });
    const token = authHeader.split(' ')[1];
    try {
      const decoded: any = jwt.verify(token, JWT_SECRET);
      if (decoded.role === 'doctor') {
        // Doctors see all appointments for them (mocked as all for now)
        res.json(appointments);
      } else {
        // Patients see only their appointments
        res.json(appointments.filter(a => a.patientId === decoded.id));
      }
    } catch (err) {
      res.status(401).json({ message: 'Invalid token' });
    }
  });

  app.post('/api/appointments', (req, res) => {
    const { patientName, contact, doctorId, date, time, patientId } = req.body;
    const doctor = doctors.find(d => d.id === doctorId);
    const newAppointment = {
      id: Date.now().toString(),
      patientName,
      contact,
      doctorName: doctor?.name || 'Unknown',
      doctorId,
      date,
      time,
      patientId,
      status: 'pending'
    };
    appointments.push(newAppointment);
    res.json(newAppointment);
  });

  // --- Blog Routes ---
  app.get('/api/blogs', (req, res) => {
    res.json(blogs);
  });

  app.post('/api/blogs', (req, res) => {
    const { title, content, author, image } = req.body;
    const newBlog = {
      id: Date.now().toString(),
      title,
      content,
      author,
      date: new Date().toISOString().split('T')[0],
      image: image || 'https://picsum.photos/seed/blog/800/400'
    };
    blogs.push(newBlog);
    res.json(newBlog);
  });

  // --- Doctor Routes ---
  app.get('/api/doctors', (req, res) => {
    res.json(doctors);
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
