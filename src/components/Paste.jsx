import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function Paste() {
  const pastes = useSelector((state) => state.pastes.pastes);
  const [searchTerm, setSearchTerm] = useState("");

  const dispatch = useDispatch();

const filteredData = pastes.filter((paste) => {
  const term = searchTerm.trim().toLowerCase();
  if (!term) return true;
  return (
    paste.title?.toLowerCase().includes(term) ||
    paste.content?.toLowerCase().includes(term)
  );
});

  function handleDelete(id) {
    dispatch(removeFromPastes(id));
  }

  function handleCopy(content) {
    navigator.clipboard.writeText(content);
    toast.success("Copied Successfully", { duration: 2000});
  }

  function handleShare(paste) {
    if (navigator.share) {
      navigator.share({
        title: paste.title,
        text: paste.content,
      });
    } else {
      navigator.clipboard.writeText(paste.content);
      toast.success("Content Copied for Sharing", { duration: 2000});
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 min-w-screen text-white flex justify-center pt-10">
    <div className="flex flex-col items-center mt-5 ">

      {/* Search Bar */}
      <input
        className="flex flex-row py-2 rounded-lg bg-gray-800 border border-gray-600 w-175  outline-none focus:border-blue-500"
        type="search"
        placeholder="Search Here..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Paste List */}
      <div className="flex flex-col gap-5 mt-5 w-175">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => {
            return (
              <div
                key={paste._id}
                className="border rounded-lg p-4 flex flex-col gap-4"
              >
                {/* Title */}
                <div className="text-2xl font-bold">
                  {paste.title}
                </div>

                {/* Content */}
                <div className="whitespace-pre-wrap">
                  {paste.content}
                </div>

                {/* Buttons */}
                <div className="flex justify-evenly">

                  {/* Edit */}
                  <Link to={`/?pasteId=${paste?._id}`}>
                    <button className="border px-4 py-2 rounded hover:bg-blue-500 hover:text-white">
                      Edit
                    </button>
                  </Link>

                  {/* View */}
                  <Link to={`/paste/${paste?._id}`}>
                    <button className="border px-4 py-2 rounded hover:bg-green-500 hover:text-white">
                      View
                    </button>
                  </Link>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(paste._id)}
                    className="border px-4 py-2 rounded hover:bg-red-500 hover:text-white"
                  >
                    Delete
                  </button>

                  {/* Copy */}
                  <button
                    onClick={() => handleCopy(paste.content)}
                    className="border px-4 py-2 rounded hover:bg-yellow-500 hover:text-white"
                  >
                    Copy
                  </button>

                  {/* Share */}
                  <button
                    onClick={() => handleShare(paste)}
                    className="border px-4 py-2 rounded hover:bg-purple-500 hover:text-white"
                  >
                    Share
                  </button>

                </div>

                {/* Date */}
                <div className="text-sm mt-2 flex items-center justify-center text-gray-500">
                  Created on: {paste.createdAt}
                </div>

              </div>
            );
          })
        ) : (
          <div className="text-center text-xl font-semibold mt-10">
            No Pastes Found
          </div>
        )}
      </div>
    </div>
    </div> 
  );
}

export default Paste;