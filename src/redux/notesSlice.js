import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

// ✅ Initial state always has { notes: [] }
const initialState = localStorage.getItem("notes")
  ? JSON.parse(localStorage.getItem("notes"))
  : { notes: [] };

export const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    // ✅ Create note
    addToNotes: (state, action) => {
      const note = action.payload;
      state.notes.push(note);
      localStorage.setItem("notes", JSON.stringify(state));
      toast.success("✅ Note created successfully");
    },

    // ✅ Update note
    updateToNotes: (state, action) => {
      const updatedNote = action.payload;
      const index = state.notes.findIndex((n) => n._id === updatedNote._id);

      if (index !== -1) {
        state.notes[index] = updatedNote;
        localStorage.setItem("notes", JSON.stringify(state));
        toast.success("✏️ Note updated successfully");
      } else {
        toast.error("⚠️ Note not found!");
      }
    },

    // ✅ Delete note
    removeFromNotes: (state, action) => {
      const id = action.payload;
      state.notes = state.notes.filter((n) => n._id !== id);
      localStorage.setItem("notes", JSON.stringify(state));
      toast.success("🗑️ Note deleted");
    },

    // ✅ Reset all notes
    resetAllNotes: (state) => {
      state.notes = [];
      localStorage.setItem("notes", JSON.stringify(state));
      toast("♻️ All notes cleared");
    },
  },
});

// Action creators
export const { addToNotes, updateToNotes, removeFromNotes, resetAllNotes } =
  notesSlice.actions;

export default notesSlice.reducer;
