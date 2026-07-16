import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice.jsx";
import { useSelector } from "react-redux";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPaste = useSelector((state) => state.pastes.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPaste.find((paste) => paste._id === pasteId);
      setTitle(paste?.title ?? "");
      setValue(paste?.content ?? "");
    } else {
      setTitle("");
      setValue("");
    }
  }, [pasteId, allPaste]);

  
  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      // update
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
      // Read
    }
    // after creation or updating
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="min-h-screen bg-gray-900 min-w-screen text-white flex justify-center pt-10">
      <div className="w-11/12 md:w-4/5 lg:w-3/5">
        {/* Top Section */}
        <div className="flex gap-4 mb-6">
          <input
            className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-600 outline-none focus:border-blue-500"
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition duration-200"
            onClick={createPaste}
          >
            {pasteId ? "Update Paste" : "Create My Paste"}
          </button>
        </div>

        {/* Textarea */}
        <textarea
          className="w-full h-125 p-4 rounded-lg bg-gray-800 border border-gray-600 outline-none resize-none focus:border-blue-500"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter your code here..."
        />
      </div>
    </div>
  );
};

export default Home;
