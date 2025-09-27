import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams,setSearchParams] = useSearchParams();
  const noteId = searchParams.get("noteId");
  const dispatch = useDispatch();

  function createNote(){
    const note = {
      title: title,
      content: value,
      _id: noteId || Date.now().toString(36),
      createdAt: Date().toString.toISOString(),
    }

    if(noteId){
      //update
      dispatch(updateToNotes(note));
    }
    else{
      //create
      dispatch(addToNotes(note));
    }

    //after creation and update
    setTitle('');
    setValue('');
    setSearchParams({});
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6">
        {/* Title & Button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            className="flex-1 bg-gray-50 border border-gray-300 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button 
          onClick={createNote}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition">
            {noteId ? "Update Notes" : "Create My Notes"}
          </button>
        </div>

        {/* Content */}
        <textarea
          value={value}
          placeholder="Enter content here..."
          onChange={(e) => setValue(e.target.value)}
          rows={15}
          className="w-full bg-gray-50 border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>
    </div>
  );
};

export default Home;
