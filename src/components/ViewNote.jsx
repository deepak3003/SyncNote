import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const ViewNote = () => {
  const { id } = useParams();
  const allNotes = useSelector((state) => state.notes.notes);

  const note = allNotes.find((p) => p._id === id);

  if (!note) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-red-500 text-lg">Note not found!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6">
        <input
          className="w-full bg-gray-50 text-gray-900 border border-gray-300 p-3 rounded-xl outline-none"
          type="text"
          value={note.title}
          disabled
        />
        <textarea
          value={note.content}
          rows={15}
          disabled
          className="w-full bg-gray-50 text-gray-900 border border-gray-300 p-4 rounded-xl outline-none mt-4 resize-none"
        />
      </div>
    </div>
  );
};

export default ViewNote;
