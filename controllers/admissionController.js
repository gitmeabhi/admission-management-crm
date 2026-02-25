const db = require("../database/db");

// Allocate Seat
exports.allocateSeat = (req, res) => {
  const { applicant_id, program_id, quota_type } = req.body;

  db.get(
    "SELECT * FROM Quotas WHERE program_id = ? AND quota_type = ?",
    [program_id, quota_type],
    (err, quota) => {

      if (!quota) return res.status(404).json({ message: "Quota not found" });

      if (quota.filled_seats >= quota.total_seats) {
        return res.status(400).json({ message: "Quota Full" });
      }

      db.run(
        "INSERT INTO Admissions (applicant_id, program_id, quota_id) VALUES (?, ?, ?)",
        [applicant_id, program_id, quota.id],
        function () {

          db.run(
            "UPDATE Quotas SET filled_seats = filled_seats + 1 WHERE id = ?",
            [quota.id]
          );

          res.json({ message: "Seat Allocated", admission_id: this.lastID });
        }
      );
    }
  );
};

// Mark Fee Paid
exports.markFeePaid = (req, res) => {
  const { admission_id } = req.body;

  db.run(
    "UPDATE Admissions SET fee_status = 'Paid' WHERE id = ?",
    [admission_id],
    function () {
      res.json({ message: "Fee Marked Paid" });
    }
  );
};

// Confirm Admission
exports.confirmAdmission = (req, res) => {
  const { admission_id } = req.body;

  db.get("SELECT * FROM Admissions WHERE id = ?", [admission_id], (err, admission) => {

    if (!admission) return res.status(404).json({ message: "Not found" });

    if (admission.admission_number)
      return res.status(400).json({ message: "Already Confirmed" });

    if (admission.fee_status !== "Paid")
      return res.status(400).json({ message: "Fee Not Paid" });

    db.get("SELECT COUNT(*) as count FROM Admissions WHERE confirmed = 1", (err, result) => {

      const admissionNumber = `INST/2026/000${result.count + 1}`;

      db.run(
        "UPDATE Admissions SET admission_number = ?, confirmed = 1 WHERE id = ?",
        [admissionNumber, admission_id],
        function () {
          res.json({ message: "Admission Confirmed", admissionNumber });
        }
      );
    });
  });
};