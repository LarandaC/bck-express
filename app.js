import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import PlanetasRutas from "./routes/PlanetasRutas.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

app.use("/planetas", PlanetasRutas);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "html", "miweb.html"));
});


app.use((req, res, next) => {
  res.status(404).sendFile(path.join(__dirname, "html", "error.html"));
});
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({ error: "Error interno del servidor" });
});

export default app;
