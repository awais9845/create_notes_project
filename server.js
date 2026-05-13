// server.js or index.js

import express from "express";
import { config } from "dotenv";
import connectDB from "./config/connection.js";
import routerauth from "./routes/auth.js";
import routernotes from "./routes/notes.js";
import cors from "cors";

config();

connectDB();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", routerauth);
app.use("/notes", routernotes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Triggering restart
