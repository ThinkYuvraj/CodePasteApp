import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createPaste, updatePaste, fetchPastes } from "../redux/pasteSlice.jsx";
import {
  Code,
  Tag,
  Save,
  RotateCcw,
  Sparkles,
  Layers,
  FileText,
  Clock,
  Hash,
  ClipboardPaste,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

const LANGUAGES = [
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "python", label: "Python" },
  { id: "cpp", label: "C++" },
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
  { id: "json", label: "JSON" },
  { id: "sql", label: "SQL" },
  { id: "markdown", label: "Markdown" },
  { id: "plaintext", label: "Plain Text" },
];

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);

  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const allPastes = useSelector((state) => state.pastes.pastes);

  useEffect(() => {
    dispatch(fetchPastes());
  }, [dispatch]);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title || "");
        setValue(paste.content || "");
        setLanguage(paste.language || "javascript");
        setTags(paste.tags || []);
      }
    } else {
      setTitle("");
      setValue("");
      setLanguage("javascript");
      setTags([]);
    }
  }, [pasteId, allPastes]);

  const handleAddTag = (e) => {
    if ((e.key === "Enter" || e.key === ",") && tagInput.trim()) {
      e.preventDefault();
      const cleaned = tagInput.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
      if (cleaned && !tags.includes(cleaned)) {
        setTags([...tags, cleaned]);
      }
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setValue((prev) => prev + text);
      toast.success("Pasted from clipboard!");
    } catch {
      toast.error("Clipboard permission denied");
    }
  };

  const handleClear = () => {
    setTitle("");
    setValue("");
    setTags([]);
    setSearchParams({});
    toast("Editor cleared", { icon: "🧹" });
  };

  const handleSave = async () => {
    if (!title.trim()) {
      toast.error("Please enter a title for your paste");
      return;
    }
    if (!value.trim()) {
      toast.error("Paste content cannot be empty");
      return;
    }

    const pasteData = {
      _id: pasteId || Date.now().toString(36),
      title: title.trim(),
      content: value,
      language,
      tags,
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      await dispatch(updatePaste(pasteData));
    } else {
      await dispatch(createPaste(pasteData));
    }

    setTitle("");
    setValue("");
    setTags([]);
    setSearchParams({});
    navigate("/pastes");
  };

  // Derived stats
  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const lineCount = value ? value.split("\n").length : 0;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Banner Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-3 text-white">
              <Sparkles className="w-7 h-7 text-indigo-400 animate-pulse" />
              {pasteId ? "Edit Code Snippet" : "Create New Snippet"}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Store, format, and share code snippets with cloud synchronization.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleClear}
              className="px-4 py-2.5 bg-slate-800/90 hover:bg-slate-800 text-slate-300 rounded-xl text-sm font-semibold border border-slate-700 transition-all flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {pasteId ? "Update Snippet" : "Save Snippet"}
            </button>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Title Input */}
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-400" /> Title
            </label>
            <input
              type="text"
              placeholder="e.g., Express MongoDB Connection Setup"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-slate-900/90 border border-slate-800 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-100 placeholder-slate-500 outline-none text-sm transition-all shadow-inner"
            />
          </div>

          {/* Language Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-indigo-400" /> Language Syntax
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 bg-slate-900/90 border border-slate-800 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-100 outline-none text-sm cursor-pointer transition-all shadow-inner"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.id} value={lang.id} className="bg-slate-900">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Tags Section */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-indigo-400" /> Tags (Press Enter)
          </label>
          <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-900/90 border border-slate-800 rounded-xl">
            {tags.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-lg text-xs font-medium flex items-center gap-1.5"
              >
                #{t}
                <button
                  onClick={() => handleRemoveTag(t)}
                  className="hover:text-red-400 transition-colors text-slate-400 font-bold"
                >
                  &times;
                </button>
              </span>
            ))}
            <input
              type="text"
              placeholder={tags.length === 0 ? "Add tags e.g. express, node, api..." : "Add more..."}
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none min-w-[150px]"
            />
          </div>
        </div>

        {/* Code Editor Area */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" /> Code Snippet
            </label>
            <button
              onClick={handlePasteClipboard}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1 transition-colors"
            >
              <ClipboardPaste className="w-3.5 h-3.5" /> Paste from Clipboard
            </button>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950/90 shadow-2xl">
            {/* Window bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-xs font-mono text-slate-400">
                  {title || "untitled"}.{language === "javascript" ? "js" : language}
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest">
                {language}
              </span>
            </div>

            {/* Main Textarea */}
            <textarea
              rows={16}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="// Paste or write your code here..."
              className="w-full p-4 bg-transparent font-mono text-sm text-slate-200 placeholder-slate-600 outline-none resize-y leading-relaxed focus:bg-slate-950/40 transition-colors"
            />
          </div>
        </div>

        {/* Live Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-900/60 border border-slate-800/80 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
              <Hash className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Characters</p>
              <p className="text-sm font-bold text-slate-200">{charCount}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-500/10 text-violet-400 rounded-lg">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Words</p>
              <p className="text-sm font-bold text-slate-200">{wordCount}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Lines</p>
              <p className="text-sm font-bold text-slate-200">{lineCount}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Read Time</p>
              <p className="text-sm font-bold text-slate-200">~{readingTime} min</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
