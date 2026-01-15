// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";

// import express from "express";
// import cors from "cors";

// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";
// import orderRoutes from "./routes/orderRoutes.js";

// /* ===============================
//    FIX FOR WINDOWS + ESM
// ================================ */
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// /* ===============================
//    LOAD ENV
// ================================ */
// dotenv.config({
//   path: path.join(__dirname, ".env"),
// });

// /* ===============================
//    APP INIT
// ================================ */
// const app = express();

// app.use(cors());
// app.use(express.json());

// /* ===============================
//    DB CONNECT
// ================================ */
// connectDB();

// /* ===============================
//    ROUTES
// ================================ */
// app.use("/api/auth", authRoutes);
// app.use("/api/orders", orderRoutes);

// /* ===============================
//    TEST ROUTE (OPTIONAL)
// ================================ */
// app.get("/api/test", (req, res) => {
//   res.json({ message: "API working ✅" });
// });

// /* ===============================
//    SERVER START (PORT FIXED)
// ================================ */
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`🔥 Server running on ${PORT}`);
// });












// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";
// import express from "express";
// import cors from "cors";

// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";

// /* FIX FOR ESM */
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// /* LOAD ENV */
// dotenv.config({ path: path.join(__dirname, ".env") });

// const app = express();

// /* MIDDLEWARE */
// app.use(cors());
// app.use(express.json());

// /* DB */
// connectDB();

// /* ROUTES */
// app.use("/api/auth", authRoutes);

// /* TEST */
// app.get("/api/test", (req, res) => {
//   res.json({ message: "API working ✅" });
// });

// /* START */
// const PORT = Number(process.env.PORT);
// app.listen(PORT, () => {
//   console.log(`🔥 Server running on http://localhost:${PORT}`);
// });
















// import dotenv from "dotenv";
// dotenv.config(); // 🔥 NO custom path

// import express from "express";
// import cors from "cors";

// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";

// /* DEBUG */
// console.log(
//   "MONGO_URI =",
//   process.env.MONGO_URI ? "LOADED ✅" : "NOT LOADED ❌"
// );

// const app = express();

// /* MIDDLEWARE */
// app.use(cors());
// app.use(express.json());

// /* DB */
// connectDB();

// /* ROUTES */
// app.use("/api/auth", authRoutes);

// /* TEST */
// app.get("/api/test", (req, res) => {
//   res.json({ message: "API working ✅" });
// });

// /* START */
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🔥 Server running on http://localhost:${PORT}`);
// });


// import dotenv from "dotenv";
// dotenv.config();

// import express from "express";
// import cors from "cors";

// import connectDB from "./config/db.js";
// import authRoutes from "./routes/authRoutes.js";

// const app = express();

// app.use(cors());
// app.use(express.json());

// connectDB();

// app.use("/api/auth", authRoutes);

// app.get("/api/test", (req, res) => {
//   res.json({ message: "API working ✅" });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🔥 Server running on http://localhost:${PORT}`);
// });
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROOT TEST ROUTE (IMPORTANT)
app.get("/", (req, res) => {
  res.send("CorVex Backend is Running 🚀");
});

// DB
connectDB();

// Routes
app.use("/api/auth", authRoutes);

app.get("/api/test", (req, res) => {
  res.json({ message: "API working ✅" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🔥 Server running on http://localhost:${PORT}`);
});
