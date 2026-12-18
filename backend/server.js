require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const connectDB = require("./config/db");

// Import routerów
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
const reportRoutes = require("./routes/reportRoutes");

if (!process.env.JWT_SECRET) {
  console.error("Missing JWT_SECRET environment variable. Exiting.");
  process.exit(1);
}

const app = express();

// --- Middleware CORS ---
// Domyślnie dozwolone jest każde źródło (frontend na Netlify).
// Aby zawęzić dostęp, ustaw CORS_STRICT=true – wtedy dozwolone są tylko adresy z CLIENT_URL
// (kilka adresów rozdziel przecinkami).
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""))
  .filter(Boolean);
const corsStrict = process.env.CORS_STRICT === "true" && allowedOrigins.length > 0;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!corsStrict || !origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Middleware JSON
app.use(express.json());

// Połączenie z MongoDB
connectDB();

// Root Route
app.get("/", (req, res) => {
  res.status(200).json({ status: "OK", message: "TaskManager API is running successfully!" });
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/reports", reportRoutes);

// Statyczne pliki (np. upload)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 404 dla nieznanych ścieżek
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Globalna obsługa błędów (m.in. błędy Multera: zły format pliku, za duży plik)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const message = err.code === "LIMIT_FILE_SIZE" ? "Plik jest za duży (max 5 MB)" : err.message;
    return res.status(400).json({ message });
  }
  if (err && err.message === "Nieobsługiwany format pliku") {
    return res.status(400).json({ message: err.message });
  }
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

// Serwer
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
