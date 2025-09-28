import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToNotes, updateToNotes } from "../redux/notesSlice";
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const noteId = searchParams.get("noteId");
  const dispatch = useDispatch();
  const allNotes = useSelector((state) => state.notes.notes);

  useEffect(() => {
    if (noteId) {
      const note = allNotes.find((p) => p._id === noteId);
      if (note) {
        setTitle(note.title);
        setValue(note.content);
      }
    }
  }, [noteId, allNotes]);

  function createNote() {
    if (!title.trim() && !value.trim()) {
      toast.error("Cannot create an empty note!");
      return;
    }

    const note = {
      title: title.trim(),
      content: value.trim(),
      _id: noteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (noteId) {
      dispatch(updateToNotes(note));
    } else {
      dispatch(addToNotes(note));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50 flex justify-center items-start p-6 overflow-hidden">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6 overflow-auto scrollbar-hide">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            className="flex-1 bg-gray-100 text-gray-800 border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-400"
            type="text"
            placeholder="Enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={createNote}
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-xl transition duration-300 shadow-sm hover:shadow-md"
          >
            {noteId ? "Update Note" : "Create Note"}
          </button>
        </div>
        <textarea
          value={value}
          placeholder="Enter content here..."
          onChange={(e) => setValue(e.target.value)}
          rows={13}
          className="w-full bg-gray-100 text-gray-800 border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-purple-400 resize-none placeholder-gray-400"
        />
      </div>
    </div>
  );
};

export default Home;
