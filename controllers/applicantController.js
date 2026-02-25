const db = require("../database/db");

// Create Applicant
exports.createApplicant = (req, res) => {
  const { name, category, entry_type, quota_type, marks } = req.body;

  db.run(
    `INSERT INTO Applicants (name, category, entry_type, quota_type, marks)
     VALUES (?, ?, ?, ?, ?)`,
    [name, category, entry_type, quota_type, marks],
    function (err) {
      if (err) return res.status(500).json(err.message);
      res.json({ message: "Applicant Created", id: this.lastID });
    }
  );
};

// Update Document Status
exports.updateDocuments = (req, res) => {
  const { id } = req.params;
  const { document_status } = req.body;

  db.run(
    "UPDATE Applicants SET document_status = ? WHERE id = ?",
    [document_status, id],
    function () {
      res.json({ message: "Document status updated" });
    }
  );
};