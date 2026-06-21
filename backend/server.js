const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let jobs = [];
let applications = [];

/* ================= REGISTER ================= */
app.post("/register", (req, res) => {
  const { email, password } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) return res.json({ message: "User already exists" });

  users.push({ email, password });
  res.json({ message: "Registered successfully" });
});

/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) return res.json({ message: "Invalid credentials" });

  res.json({ message: "Login successful", user });
});

/* ================= JOBS ================= */
app.get("/jobs", (req, res) => {
  res.json(jobs);
});

app.post("/jobs", (req, res) => {
  const { title, company, salary } = req.body;

  const job = {
    id: Date.now(),
    title,
    company,
    salary
  };

  jobs.push(job);
  res.json(job);
});

app.delete("/jobs/:id", (req, res) => {
  jobs = jobs.filter(j => j.id != req.params.id);
  res.json({ message: "Deleted" });
});

/* ================= APPLY ================= */
app.post("/apply", (req, res) => {
  const { jobId, userEmail } = req.body;

  applications.push({
    id: Date.now(),
    jobId,
    userEmail
  });

  res.json({ message: "Applied successfully" });
});

/* ================= START ================= */
app.listen(5000, () => {
  console.log("🚀 NextHire Running Perfectly");
});