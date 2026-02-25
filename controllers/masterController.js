const db = require("../database/db");

// Create Program
exports.createProgram = (req, res) => {
  const { name, department, academic_year, course_type, entry_type, intake } = req.body;

  db.run(
    `INSERT INTO Programs (name, department, academic_year, course_type, entry_type, intake)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, department, academic_year, course_type, entry_type, intake],
    function (err) {
      if (err) return res.status(500).json(err.message);
      res.json({ message: "Program Created", id: this.lastID });
    }
  );
};

// Create Quota with validation
exports.createQuota = (req, res) => {
  const { program_id, quota_type, total_seats } = req.body;

  db.get("SELECT intake FROM Programs WHERE id = ?", [program_id], (err, program) => {
    if (!program) return res.status(404).json({ message: "Program not found" });

    db.get(
      "SELECT SUM(total_seats) as total FROM Quotas WHERE program_id = ?",
      [program_id],
      (err, result) => {

        const currentTotal = result.total || 0;

        if (currentTotal + total_seats > program.intake) {
          return res.status(400).json({ message: "Quota exceeds intake" });
        }

        db.run(
          "INSERT INTO Quotas (program_id, quota_type, total_seats) VALUES (?, ?, ?)",
          [program_id, quota_type, total_seats],
          function () {
            res.json({ message: "Quota Created" });
          }
        );
      }
    );
  });
};