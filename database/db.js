const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./admission.db", (err) => {
  if (err) console.error(err.message);
  else console.log("Connected to SQLite Database");
});

// CREATE TABLES
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS Programs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      department TEXT,
      academic_year TEXT,
      course_type TEXT,
      entry_type TEXT,
      intake INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS Quotas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      program_id INTEGER,
      quota_type TEXT,
      total_seats INTEGER,
      filled_seats INTEGER DEFAULT 0,
      FOREIGN KEY(program_id) REFERENCES Programs(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS Applicants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      category TEXT,
      entry_type TEXT,
      quota_type TEXT,
      marks REAL,
      document_status TEXT DEFAULT 'Pending'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS Admissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      applicant_id INTEGER,
      program_id INTEGER,
      quota_id INTEGER,
      admission_number TEXT UNIQUE,
      fee_status TEXT DEFAULT 'Pending',
      confirmed INTEGER DEFAULT 0,
      FOREIGN KEY(applicant_id) REFERENCES Applicants(id)
    )
  `);
});

module.exports = db;