import React from 'react'
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice.jsx";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const ViewPaste = () => {

  const { id } = useParams();
  const allPastes = useSelector((state) => state.pastes?.pastes ?? []);
  const paste = allPastes.find((p) => p._id === id) ?? { title: "", content: "" };
  return (
  
        <div className="min-h-screen bg-gray-900 min-w-screen text-white flex justify-center pt-10">
      <div className="w-11/12 md:w-4/5 lg:w-3/5">
        {/* Top Section */}
        <div className="flex gap-4 mb-6">
          <input
             disabled
            className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-600 outline-none focus:border-blue-500"
            type="text"
            placeholder="Enter Title"
            value={paste.title ?? ""}
            readOnly
          />

        </div>
        {/* Textarea */}
        <textarea
          className="w-full h-125 p-4 rounded-lg bg-gray-800 border border-gray-600 outline-none resize-none focus:border-blue-500"
          value={paste.content ?? ""}
          readOnly
          rows={20}
          placeholder="Enter your code here..."
        />
      </div>
    </div>

  )
}

export default ViewPaste
