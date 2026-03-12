import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import { WebSocketServer, WebSocket } from "ws";
import http from "http";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("sbit_fest.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL, 
    rules TEXT,
    venue TEXT,
    date TEXT,
    time TEXT,
    description TEXT,
    student_coordinator TEXT,
    faculty_coordinator TEXT
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_name TEXT NOT NULL,
    college_id TEXT NOT NULL,
    contact_number TEXT,
    branch TEXT NOT NULL,
    year TEXT NOT NULL,
    event_id INTEGER,
    unique_reg_id TEXT UNIQUE,
    metadata TEXT, -- JSON string for custom fields
    FOREIGN KEY (event_id) REFERENCES events(id)
  );

  CREATE TABLE IF NOT EXISTS admin_settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS coordinators (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL, -- 'Faculty' or 'Student'
    contact TEXT,
    department TEXT,
    designation TEXT
  );

  INSERT OR IGNORE INTO admin_settings (key, value) VALUES ('college_name', 'Swarna Bharathi Institute of Science and Technology (SBIT)');
  INSERT OR IGNORE INTO admin_settings (key, value) VALUES ('college_location', 'Khammam, Telangana');
  INSERT OR IGNORE INTO admin_settings (key, value) VALUES ('fest_name', 'ELEGLEXTRON 2026');
  UPDATE admin_settings SET value = 'ELEGLEXTRON 2026' WHERE key = 'fest_name';
  INSERT OR IGNORE INTO admin_settings (key, value) VALUES ('fest_description', 'The ultimate celebration of electronics and communication engineering brilliance.');
`);

// Seed initial coordinators if none exist
const coordCount = db.prepare("SELECT COUNT(*) as count FROM coordinators").get() as { count: number };
if (coordCount.count === 0) {
  const seedCoord = db.prepare("INSERT INTO coordinators (name, type, contact, department, designation) VALUES (?, ?, ?, ?, ?)");
  seedCoord.run('Dr. Amit Bindaj Karpurapu', 'Faculty', '9848123456', 'ECE', 'HOD & Professor');
  seedCoord.run('gangadhar sir', 'Faculty', '9848654321', 'ECE', 'Assistant Professor');
  seedCoord.run('Bhanuteja', 'Student', '7780602604', 'ECE', 'Student Coordinator');
  seedCoord.run('Charatha', 'Student', '', 'ECE', 'Technical Event Coordinator');
  seedCoord.run('Venkatramarao', 'Student', '', 'ECE', 'Non-Technical Event Coordinator');
  seedCoord.run('BHANU TEJA AKULA', 'Student', '', 'ECE', 'Special Event Coordinator');
} else {
  // Update existing records if they match the old names
  db.prepare("UPDATE coordinators SET name = ? WHERE name = ?").run('Dr. Amit Bindaj Karpurapu', 'Dr. G. Rajendra Prasad');
  db.prepare("UPDATE coordinators SET name = ? WHERE name = ?").run('gangadhar sir', 'Mr. K. Ramu');
  
  // Also update events table if they are assigned as faculty coordinators
  db.prepare("UPDATE events SET faculty_coordinator = ? WHERE faculty_coordinator = ?").run('Dr. Amit Bindaj Karpurapu', 'Dr. G. Rajendra Prasad');
  db.prepare("UPDATE events SET faculty_coordinator = ? WHERE faculty_coordinator = ?").run('gangadhar sir', 'Mr. K. Ramu');

  // Insert new student coordinators if they don't exist
  const checkCoord = db.prepare("SELECT * FROM coordinators WHERE name = ?");
  const insertCoord = db.prepare("INSERT INTO coordinators (name, type, contact, department, designation) VALUES (?, ?, ?, ?, ?)");
  
  if (!checkCoord.get('Charatha')) insertCoord.run('Charatha', 'Student', '', 'ECE', 'Technical Event Coordinator');
  if (!checkCoord.get('Venkatramarao')) insertCoord.run('Venkatramarao', 'Student', '', 'ECE', 'Non-Technical Event Coordinator');
  if (!checkCoord.get('BHANU TEJA AKULA')) insertCoord.run('BHANU TEJA AKULA', 'Student', '', 'ECE', 'Special Event Coordinator');

  // Update student coordinators by event type
  db.prepare("UPDATE events SET student_coordinator = ? WHERE type = ?").run('Charatha', 'technical');
  db.prepare("UPDATE events SET student_coordinator = ? WHERE type = ?").run('Venkatramarao', 'non-technical');
  db.prepare("UPDATE events SET student_coordinator = ? WHERE type = ?").run('BHANU TEJA AKULA', 'special');
}

// Migration: Add coordinator columns if they don't exist
const eventTableInfo = db.prepare("PRAGMA table_info(events)").all() as any[];
if (!eventTableInfo.some(column => column.name === 'student_coordinator')) {
  db.exec("ALTER TABLE events ADD COLUMN student_coordinator TEXT");
}
if (!eventTableInfo.some(column => column.name === 'faculty_coordinator')) {
  db.exec("ALTER TABLE events ADD COLUMN faculty_coordinator TEXT");
}

// Migration: Add metadata column if it doesn't exist
const tableInfo = db.prepare("PRAGMA table_info(registrations)").all() as any[];
const hasMetadata = tableInfo.some(column => column.name === 'metadata');
if (!hasMetadata) {
  db.exec("ALTER TABLE registrations ADD COLUMN metadata TEXT");
}

const hasContactNumber = tableInfo.some(column => column.name === 'contact_number');
if (!hasContactNumber) {
  db.exec("ALTER TABLE registrations ADD COLUMN contact_number TEXT");
}

// Seed initial data if empty
const eventCount = db.prepare("SELECT COUNT(*) as count FROM events").get() as { count: number };
if (eventCount.count === 0) {
  const insertEvent = db.prepare("INSERT INTO events (name, type, rules, venue, date, time, description, student_coordinator, faculty_coordinator) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
  
  // Sports
  insertEvent.run("Cricket", "sport", "Standard T20 rules apply. 11 players per team.", "College Ground", "2026-03-15", "09:00 AM", "Inter-departmental cricket tournament.", "S. Rahul", "Mr. P. Srinivas");
  insertEvent.run("Badminton", "sport", "Singles and Doubles. Best of 3 sets.", "Indoor Stadium", "2026-03-16", "10:00 AM", "Fast-paced badminton matches.", "K. Divya", "Mrs. M. Lakshmi");
  insertEvent.run("Volleyball", "sport", "6 players per team. Rotation mandatory.", "Volleyball Court", "2026-03-15", "02:00 PM", "Exciting volleyball matches.", "M. Karthik", "Mr. T. Venkatesh");
  insertEvent.run("Throwball", "sport", "Standard throwball rules. 7 players per team.", "Sports Complex", "2026-03-15", "11:00 AM", "Inter-college throwball championship.", "P. Sneha", "Mrs. G. Swapna");
  insertEvent.run("Tug of War", "sport", "Strength and teamwork. Best of 3 pulls.", "Main Ground", "2026-03-16", "04:00 PM", "The ultimate test of strength.", "B. Naveen", "Mr. K. Ramesh");
  insertEvent.run("Chess", "sport", "Standard FIDE rules. 10 mins + 5 sec increment.", "Library Hall", "2026-03-17", "10:00 AM", "Strategic battle of minds.", "V. Anjali", "Mr. S. Prasad");
  insertEvent.run("Carrom", "sport", "Singles and Doubles. Knockout format.", "Student Lounge", "2026-03-17", "02:00 PM", "Precision and skill on the board.", "D. Sai", "Mr. J. Murali");

  // Technical
  insertEvent.run("JAM (Just A Minute)", "technical", "Speak for 60 seconds without hesitation, repetition, or deviation.", "Seminar Hall", "2026-03-17", "11:00 AM", "Test your spontaneous speaking skills.", "Charatha", "Dr. A. Ramu");
  insertEvent.run("E Brains", "technical", "Technical quiz and logic puzzles.", "Digital Lab", "2026-03-18", "10:00 AM", "Challenge your technical intellect.", "Charatha", "Dr. B. Satish");
  insertEvent.run("Circuit Tricks", "technical", "Design and debug complex circuits in limited time.", "ECE Lab", "2026-03-18", "02:00 PM", "Master the flow of electrons.", "Charatha", "Dr. K. Madhu");
  insertEvent.run("Poster Presentation", "technical", "Present your research or ideas through creative posters.", "Exhibition Hall", "2026-03-19", "09:00 AM", "Visual communication of technical concepts.", "Charatha", "Dr. V. Rao");
  insertEvent.run("Quiz", "technical", "General and technical rounds. Team of 2.", "Main Auditorium", "2026-03-19", "11:00 AM", "The ultimate battle of knowledge.", "Charatha", "Dr. P. Kumar");
  insertEvent.run("Slide Deck", "technical", "Presentation skills competition. 5 mins per team.", "Conference Room", "2026-03-19", "02:00 PM", "Deliver impactful technical presentations.", "Charatha", "Dr. S. Reddy");
  insertEvent.run("Project Expo", "technical", "Showcase your innovative engineering projects.", "Main Hall", "2026-03-20", "10:00 AM", "Display your engineering marvels to the world.", "Charatha", "Dr. G. Murthy");

  // Non-Technical
  insertEvent.run("Treasure Hunt", "non-technical", "Solve clues to find the hidden treasure across campus.", "Campus Wide", "2026-03-18", "11:00 AM", "An adventurous quest for clues.", "Venkatramarao", "Mr. B. Gopi");
  insertEvent.run("Photography", "non-technical", "Theme-based photography competition.", "Campus", "2026-03-19", "10:00 AM", "Capture the essence of ELEGLEXTRON.", "Venkatramarao", "Mr. D. Venu");
  insertEvent.run("Eagle Eye Challenge", "non-technical", "Visual observation and memory test.", "Seminar Hall B", "2026-03-20", "02:00 PM", "Test your attention to detail.", "Venkatramarao", "Mrs. K. Shanti");

  // Special Events
  insertEvent.run("ROBO FOOTBALL LEAGUE 2026", "special", "Remote controlled robots playing football.", "Robotics Arena", "2026-03-21", "10:00 AM", "The most anticipated robotic sports event.", "BHANU TEJA AKULA", "Dr. M. Krishna");
  insertEvent.run("DRONOSPACE-X2026", "special", "Drone racing and precision landing challenge.", "Open Field", "2026-03-21", "02:00 PM", "High-flying drone competition.", "BHANU TEJA AKULA", "Dr. T. Anil");

  // Cultural
  insertEvent.run("Dance", "cultural", "Solo and Group performances. Max 5 mins.", "Main Stage", "2026-03-22", "06:00 PM", "Express yourself through rhythm and movement.", "K. Meena", "Mrs. R. Sita");

  // Traditional Day
  insertEvent.run("RAMP WALK", "traditional", "Showcase traditional attire with elegance and style.", "Main Auditorium", "2026-03-20", "04:00 PM", "The grand celebration of our culture.", "A. Deepthi", "Mrs. V. Radhika");
}

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  const wss = new WebSocketServer({ server });

  app.use(express.json());
  const PORT = 3000;

  // WebSocket broadcast helper
  const broadcast = (data: any) => {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  };

  // Public APIs
  app.get("/api/events", (req, res) => {
    const events = db.prepare("SELECT * FROM events").all();
    res.json(events);
  });

  app.get("/api/settings", (req, res) => {
    const settings = db.prepare("SELECT * FROM admin_settings").all();
    const settingsMap = (settings as { key: string, value: string }[]).reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {} as Record<string, string>);
    res.json(settingsMap);
  });

  app.get("/api/coordinators", (req, res) => {
    const coordinators = db.prepare("SELECT * FROM coordinators").all();
    res.json(coordinators);
  });

  app.post("/api/admin/settings", (req, res) => {
    if (!isAdmin(req)) return res.status(401).send("Unauthorized");
    const settings = req.body;
    const stmt = db.prepare("INSERT OR REPLACE INTO admin_settings (key, value) VALUES (?, ?)");
    for (const [key, value] of Object.entries(settings)) {
      stmt.run(key, value);
    }
    res.json({ success: true });
  });

  app.get("/api/find-registration/:college_id", (req, res) => {
    const { college_id } = req.params;
    const registration = db.prepare(`
      SELECT r.*, e.name as event_name, e.type as event_type, e.venue as event_venue, e.date as event_date, e.time as event_time, e.student_coordinator, e.faculty_coordinator
      FROM registrations r 
      JOIN events e ON r.event_id = e.id
      WHERE r.college_id = ?
      ORDER BY r.id DESC
      LIMIT 1
    `).get(college_id) as any;

    if (registration) {
      res.json({
        success: true,
        registration: {
          ...registration,
          contact_number: registration.contact_number || '',
          metadata: JSON.parse(registration.metadata || '{}'),
          event: {
            name: registration.event_name,
            type: registration.event_type,
            venue: registration.event_venue,
            date: registration.event_date,
            time: registration.event_time,
            student_coordinator: registration.student_coordinator,
            faculty_coordinator: registration.faculty_coordinator
          }
        }
      });
    } else {
      res.status(404).json({ success: false, error: "No registration found for this College ID." });
    }
  });

  app.post("/api/register", (req, res) => {
    const { student_name, college_id, contact_number, branch, year, event_id, metadata } = req.body;
    
    // Basic validation
    if (!college_id) {
      return res.status(400).json({ error: "College ID is required." });
    }
    if (!event_id) {
      return res.status(400).json({ error: "Please select an event." });
    }

    // Check if event exists
    const event = db.prepare("SELECT * FROM events WHERE id = ?").get(event_id) as any;
    if (!event) {
      return res.status(404).json({ error: "Selected event not found." });
    }

    // Check if already registered for this event
    const existing = db.prepare("SELECT * FROM registrations WHERE college_id = ? AND event_id = ?").get(college_id, event_id) as any;
    if (existing) {
      return res.json({ 
        success: true, 
        registration: { 
          ...existing,
          contact_number: existing.contact_number || '',
          metadata: JSON.parse(existing.metadata || '{}'),
          event 
        } 
      });
    }

    const unique_reg_id = "ELEG-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    
    try {
      const stmt = db.prepare("INSERT INTO registrations (student_name, college_id, contact_number, branch, year, event_id, unique_reg_id, metadata) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
      const result = stmt.run(student_name, college_id, contact_number, branch, year, event_id, unique_reg_id, JSON.stringify(metadata || {}));
      
      const newRegistration = { 
        id: result.lastInsertRowid, 
        unique_reg_id,
        student_name,
        college_id,
        contact_number,
        branch,
        year,
        metadata: metadata || {},
        event_id,
        event_name: event.name
      };

      // Broadcast to all connected clients (Admin Dashboard)
      broadcast({ type: 'NEW_REGISTRATION', registration: newRegistration });

      res.json({ 
        success: true, 
        registration: { 
          ...newRegistration,
          event
        } 
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Registration failed. Maybe you already registered?" });
    }
  });

  // Admin APIs (Simple Auth)
  const isAdmin = (req: express.Request) => {
    const auth = req.headers.authorization;
    if (!auth) return false;
    const [username, password] = Buffer.from(auth.split(" ")[1], "base64").toString().split(":");
    return username === "Bhanuteja" && password === "7780602604";
  };

  app.get("/api/admin/registrations", (req, res) => {
    if (!isAdmin(req)) return res.status(401).send("Unauthorized");
    const registrations = db.prepare(`
      SELECT r.*, e.name as event_name 
      FROM registrations r 
      JOIN events e ON r.event_id = e.id
    `).all();
    
    // Parse metadata JSON
    const parsedRegistrations = registrations.map((r: any) => ({
      ...r,
      metadata: JSON.parse(r.metadata || '{}')
    }));
    
    res.json(parsedRegistrations);
  });

  app.post("/api/admin/events", (req, res) => {
    if (!isAdmin(req)) return res.status(401).send("Unauthorized");
    const { name, type, rules, venue, date, time, description, student_coordinator, faculty_coordinator } = req.body;
    const stmt = db.prepare("INSERT INTO events (name, type, rules, venue, date, time, description, student_coordinator, faculty_coordinator) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    stmt.run(name, type, rules, venue, date, time, description, student_coordinator, faculty_coordinator);
    res.json({ success: true });
  });

  app.put("/api/admin/events/:id", (req, res) => {
    if (!isAdmin(req)) return res.status(401).send("Unauthorized");
    const { id } = req.params;
    const { name, type, rules, venue, date, time, description, student_coordinator, faculty_coordinator } = req.body;
    const stmt = db.prepare("UPDATE events SET name=?, type=?, rules=?, venue=?, date=?, time=?, description=?, student_coordinator=?, faculty_coordinator=? WHERE id=?");
    stmt.run(name, type, rules, venue, date, time, description, student_coordinator, faculty_coordinator, id);
    res.json({ success: true });
  });

  app.delete("/api/admin/events/:id", (req, res) => {
    if (!isAdmin(req)) return res.status(401).send("Unauthorized");
    const { id } = req.params;
    db.prepare("DELETE FROM events WHERE id=?").run(id);
    res.json({ success: true });
  });

  // Coordinator Admin APIs
  app.post("/api/admin/coordinators", (req, res) => {
    if (!isAdmin(req)) return res.status(401).send("Unauthorized");
    const { name, type, contact, department, designation } = req.body;
    const stmt = db.prepare("INSERT INTO coordinators (name, type, contact, department, designation) VALUES (?, ?, ?, ?, ?)");
    stmt.run(name, type, contact, department, designation);
    res.json({ success: true });
  });

  app.put("/api/admin/coordinators/:id", (req, res) => {
    if (!isAdmin(req)) return res.status(401).send("Unauthorized");
    const { id } = req.params;
    const { name, type, contact, department, designation } = req.body;
    const stmt = db.prepare("UPDATE coordinators SET name=?, type=?, contact=?, department=?, designation=? WHERE id=?");
    stmt.run(name, type, contact, department, designation, id);
    res.json({ success: true });
  });

  app.delete("/api/admin/coordinators/:id", (req, res) => {
    if (!isAdmin(req)) return res.status(401).send("Unauthorized");
    const { id } = req.params;
    db.prepare("DELETE FROM coordinators WHERE id=?").run(id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
