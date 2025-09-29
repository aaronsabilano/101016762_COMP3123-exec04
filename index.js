import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});


app.get("/hello", (req, res) => {
  res.type("text").send("Hello Express JS");
});

app.get("/user", (req, res) => {
  const firstname = req.query.firstname || "Aaron";
  const lastname = req.query.lastname || "Sabilano";
  res.json({ firstname, lastname });
});

app.post("/user/:firstname/:lastname", (req, res) => {
  const { firstname, lastname } = req.params;
  res.json({ firstname, lastname });
});


app.post("/users", (req, res) => {
  const payload = req.body;
  if (!Array.isArray(payload)) {
    return res
      .status(400)
      .json({ error: "Body must be an array of { firstname, lastname } objects." });
  }

  const out = payload.map(u => ({
    firstname: u?.firstname != null ? String(u.firstname) : "",
    lastname:  u?.lastname  != null ? String(u.lastname)  : ""
  }));

  res.json(out);
});


app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Static file: http://localhost:${PORT}/instruction.html`);
});
