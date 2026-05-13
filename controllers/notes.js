// controllers/noteController.js

import Note from "../models/notes.js";
import User from "../models/auth.js";

// ================= CREATE NOTE =================
export const createNote = async (req, res) => {
  try {
    const { title, description } = req.body;

    const userId = req.user._id;

    // create note
    const note = await Note.create({
      title,
      description,
      user: userId,
    });

    // push note id into user
    await User.findByIdAndUpdate(userId, {
      $push: { notes: note._id },
    });

    // total notes
    const totalNotes = await Note.countDocuments({
      user: userId,
    });

    res.status(201).json({
      message: "Note created successfully",
      totalNotes,
      note,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= GET ALL NOTES =================
export const getAllNotes = async (req, res) => {
  try {
    const userId = req.user._id;

    const notes = await Note.find({
      user: userId,
    });

    res.status(200).json({
      total: notes.length,
      notes,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= GET SINGLE NOTE =================
export const getSingleNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      note,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= UPDATE NOTE =================
export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;

    const { title, description } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      id,
      {
        title,
        description,
      },
      {
        new: true,
      },
    );

    if (!updatedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      message: "Note updated successfully",
      updatedNote,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= DELETE NOTE =================
export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedNote = await Note.findByIdAndDelete(id);

    if (!deletedNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    // remove note from user notes array
    await User.findByIdAndUpdate(deletedNote.user, {
      $pull: { notes: deletedNote._id },
    });

    res.status(200).json({
      message: "Note deleted successfully",
      deletedNote,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
