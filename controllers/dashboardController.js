const db = require("../database/db");

exports.dashboard = (req, res) => {

  db.all(
    `SELECT P.name, P.intake, COUNT(A.id) as admitted
     FROM Programs P
     LEFT JOIN Admissions A ON P.id = A.program_id
     GROUP BY P.id`,
    (err, programs) => {

      db.all("SELECT * FROM Quotas", (err, quotas) => {

        db.all(
          "SELECT * FROM Admissions WHERE fee_status = 'Pending'",
          (err, feePending) => {

            res.json({
              programs,
              quotas,
              feePending
            });
          }
        );
      });
    }
  );
};