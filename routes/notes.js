import authMiddleware from "../middleware/notes.js";

import { Router } from "express";

import {
  createNote,
  getAllNotes,
  getSingleNote,
  updateNote,
  deleteNote,
} from "../controllers/notes.js";

const router = Router();

router.post("/create", authMiddleware, createNote);

router.get("/all", authMiddleware, getAllNotes);

router.get("/:id", authMiddleware, getSingleNote);

router.put("/update/:id", authMiddleware, updateNote);

router.delete("/delete/:id", authMiddleware, deleteNote);

export default router;
