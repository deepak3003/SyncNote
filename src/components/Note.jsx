import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromNotes } from "../redux/notesSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Note = () => {
  const notes = useSelector((state) => state.notes.notes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  // Filter by search term and sort by latest created first
  const filteredData = notes
    .filter((note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const handleDelete = (id) => {
    dispatch(removeFromNotes(id));
    
  };

  return (
    <div className="px-6 py-8 bg-gradient-to-b from-purple-50 to-blue-50 min-h-screen">
      <input
        className="w-full max-w-3xl mx-auto p-3 rounded-xl border border-gray-300 bg-gray-100 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-400 transition"
        type="search"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-w-5xl mx-auto">
        {filteredData.length > 0 ? (
          filteredData.map((note) => (
            <div
              key={note._id}
              className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition-shadow duration-300 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold mb-2 text-gray-900">
                  {note.title}
                </h2>
                <p className="text-gray-700 mb-4">
                  {note.content.length > 300
                    ? note.content.slice(0, 300) + "..."
                    : note.content}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                <Link
                  to={`/?noteId=${note._id}`}
                  className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  Edit
                </Link>

                <Link
                  to={`/notes/${note._id}`}
                  className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  View
                </Link>

                <button
                  className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  onClick={() => handleDelete(note._id)}
                >
                  Delete
                </button>

                <button
                  className="px-3 py-1 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                  onClick={() => {
                    navigator.clipboard.writeText(note.content);
                    toast.success("Copied to clipboard!");
                  }}
                >
                  Copy
                </button>

                <button
                  className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  onClick={() => {
                    if (navigator.share) {
                      navigator
                        .share({
                          title: note.title,
                          text: note.content,
                          url: `${window.location.origin}/notes/${note._id}`,
                        })
                        .catch(() => toast.error("Error sharing this note."));
                    } else {
                      toast.error("Sharing not supported in this browser.");
                    }
                  }}
                >
                  Share
                </button>
              </div>

              <div className="text-sm text-gray-400 mt-4">
                {new Date(note.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full mt-8">
            No notes found
          </p>
        )}
      </div>
    </div>
  );
};

export default Note;
