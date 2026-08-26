import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deletePaste, fetchPastes } from "../redux/pasteSlice.jsx";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import ShareModal from "./ShareModal.jsx";
import {
  Search,
  Copy,
  Edit,
  Eye,
  Trash2,
  Share2,
  Calendar,
  Code2,
  X,
  FileCode,
  Tag,
  PlusCircle,
} from "lucide-react";

function Paste() {
  const pastes = useSelector((state) => state.pastes?.pastes ?? []);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [activeSharePaste, setActiveSharePaste] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPastes());
  }, [dispatch]);

  // Extract all unique tags
  const allTags = Array.from(
    new Set(pastes.flatMap((p) => p.tags || []))
  ).filter(Boolean);

  const filteredData = pastes.filter((paste) => {
    const term = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !term ||
      paste.title?.toLowerCase().includes(term) ||
      paste.content?.toLowerCase().includes(term);

    const matchesTag = !selectedTag || (paste.tags && paste.tags.includes(selectedTag));

    return matchesSearch && matchesTag;
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this paste?")) {
      dispatch(deletePaste(id));
    }
  };

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
    toast.success("Snippet copied to clipboard!", { icon: "📋" });
  };

  const formatDate = (isoStr) => {
    if (!isoStr) return "Just now";
    try {
      const date = new Date(isoStr);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return isoStr;
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-3 text-white">
              <FileCode className="w-7 h-7 text-indigo-400" />
              Snippet Repository
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Search, view, manage, and share all saved code snippets.
            </p>
          </div>

          <Link
            to="/"
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2 self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" /> Create New
          </Link>
        </div>

        {/* Search Bar & Tag Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search pastes by title, keyword, or code snippet..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 bg-slate-900/90 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm transition-all shadow-inner"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Quick Tag Filter Pills */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-400 flex items-center gap-1 font-semibold mr-1">
                <Tag className="w-3.5 h-3.5 text-indigo-400" /> Tags:
              </span>
              <button
                onClick={() => setSelectedTag("")}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  !selectedTag
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800"
                }`}
              >
                All ({pastes.length})
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    selectedTag === tag
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                      : "bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-800"
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Paste Cards List */}
        <div className="space-y-4">
          {filteredData.length > 0 ? (
            filteredData.map((paste) => (
              <div
                key={paste._id}
                className="group relative bg-slate-900/80 border border-slate-800 hover:border-slate-700/90 rounded-2xl p-5 shadow-xl transition-all duration-200 hover:shadow-2xl hover:shadow-indigo-500/5"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  
                  {/* Content Info */}
                  <div className="flex-1 space-y-3 min-w-0">
                    
                    {/* Header line */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors truncate max-w-md">
                        {paste.title || "Untitled Snippet"}
                      </h2>
                      <span className="px-2.5 py-0.5 text-xs font-mono font-medium uppercase bg-slate-800 text-indigo-400 rounded-md border border-slate-700">
                        {paste.language || "code"}
                      </span>
                      {paste.views !== undefined && (
                        <span className="px-2 py-0.5 text-xs font-medium text-slate-400 bg-slate-950/60 rounded-md border border-slate-800 flex items-center gap-1">
                          <Eye className="w-3 h-3 text-slate-400" /> {paste.views} views
                        </span>
                      )}
                    </div>

                    {/* Code Snippet Box */}
                    <div className="relative rounded-xl overflow-hidden bg-slate-950/90 border border-slate-800/80 p-3 max-h-36">
                      <pre className="font-mono text-xs text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed line-clamp-4 select-all">
                        {paste.content}
                      </pre>
                    </div>

                    {/* Tags & Metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {paste.tags && paste.tags.length > 0 ? (
                          paste.tags.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 text-[11px] font-medium bg-indigo-500/10 text-indigo-300 rounded-md border border-indigo-500/20"
                            >
                              #{t}
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-slate-500">No tags</span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        <span>Created {formatDate(paste.createdAt)}</span>
                      </div>
                    </div>

                  </div>

                  {/* Actions Toolbar */}
                  <div className="flex md:flex-col items-center justify-end gap-2 border-t md:border-t-0 md:border-l border-slate-800 pt-3 md:pt-0 md:pl-4">
                    
                    <Link
                      to={`/paste/${paste._id}`}
                      className="p-2.5 bg-slate-800 hover:bg-emerald-600/90 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="hidden sm:inline">View</span>
                    </Link>

                    <Link
                      to={`/?pasteId=${paste._id}`}
                      className="p-2.5 bg-slate-800 hover:bg-indigo-600/90 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                      title="Edit Snippet"
                    >
                      <Edit className="w-4 h-4" />
                      <span className="hidden sm:inline">Edit</span>
                    </Link>

                    <button
                      onClick={() => handleCopy(paste.content)}
                      className="p-2.5 bg-slate-800 hover:bg-amber-600/90 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                      title="Copy Code"
                    >
                      <Copy className="w-4 h-4" />
                      <span className="hidden sm:inline">Copy</span>
                    </button>

                    <button
                      onClick={() => setActiveSharePaste(paste)}
                      className="p-2.5 bg-slate-800 hover:bg-purple-600/90 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                      title="Share Snippet"
                    >
                      <Share2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Share</span>
                    </button>

                    <button
                      onClick={() => handleDelete(paste._id)}
                      className="p-2.5 bg-slate-800 hover:bg-rose-600/90 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                      title="Delete Paste"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Delete</span>
                    </button>

                  </div>

                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-900/50 border border-slate-800 rounded-3xl text-center space-y-4">
              <div className="p-4 bg-indigo-500/10 text-indigo-400 rounded-2xl border border-indigo-500/20">
                <Code2 className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white">No Snippets Found</h3>
                <p className="text-sm text-slate-400 max-w-sm">
                  {searchTerm
                    ? `No pastes match "${searchTerm}". Try a different keyword.`
                    : "Your code vault is empty. Create your first paste to get started!"}
                </p>
              </div>
              <Link
                to="/"
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/25 transition-all flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" /> Create Paste Now
              </Link>
            </div>
          )}
        </div>

        {/* Share Modal */}
        <ShareModal
          paste={activeSharePaste}
          isOpen={!!activeSharePaste}
          onClose={() => setActiveSharePaste(null)}
        />

      </div>
    </div>
  );
}

export default Paste;