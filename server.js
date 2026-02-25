const express = require("express");
const app = express();

app.use(express.json());

app.use("/master", require("./routes/masterRoutes"));
app.use("/applicants", require("./routes/applicantRoutes"));
app.use("/admissions", require("./routes/admissionRoutes"));
app.use("/dashboard", require("./routes/dashboardRoutes"));

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});