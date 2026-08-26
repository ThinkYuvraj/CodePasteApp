import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchPastes } from "../redux/pasteSlice.jsx";
import ShareModal from "./ShareModal.jsx";
import {
  Copy,
  Edit,
  Share2,
  Download,
  Calendar,
  Eye,
  Hash,
  FileText,
  Clock,
  ArrowLeft,
  Code,
  Tag,
} from "lucide-react";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.pastes?.pastes ?? []);
  const [isShareOpen, setIsShareOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchPastes());
  }, [dispatch]);

  const paste = allPastes.find((p) => p._id === id || p.customId === id);

  const handleCopy = () => {
    if (paste?.content) {
      navigator.clipboard.writeText(paste.content);
      toast.success("Snippet copied to clipboard!", { icon: "📋" });
    }
  };

  const handleDownload = () => {
    if (!paste?.content) return;
    const element = document.createElement("a");
    const file = new Blob([paste.content], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    const extMap = {
      javascript: "js",
      typescript: "ts",
      python: "py",
      cpp: "cpp",
      html: "html",
      css: "css",
      json: "json",
      markdown: "md",
      sql: "sql",
      plaintext: "txt",
    };
    const ext = extMap[paste.language] || "txt";
    element.download = `${paste.title ? paste.title.toLowerCase().replace(/[^a-z0-9]/g, "-") : "paste"}.${ext}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success("File downloaded successfully!");
  };

  const formatDate = (isoStr) => {
    if (!isoStr) return "Unknown";
    try {
      return new Date(isoStr).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return isoStr;
    }
  };

  if (!paste) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center">
        <div className="p-4 bg-rose-500/10 text-rose-400 rounded-2xl border border-rose-500/20 mb-4">
          <Code className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Paste Not Found</h2>
        <p className="text-slate-400 mb-6 max-w-sm">
          The requested snippet does not exist or may have been deleted.
        </p>
        <Link
          to="/pastes"
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Repository
        </Link>
      </div>
    );
  }

  const content = paste.content || "";
  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const lineCount = content ? content.split("\n").length : 0;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Navigation Breadcrumb */}
        <Link
          to="/pastes"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Snippets
        </Link>

        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {paste.title || "Untitled Snippet"}
              </h1>
              <span className="px-2.5 py-0.5 text-xs font-mono font-semibold uppercase bg-indigo-500/10 text-indigo-400 rounded-md border border-indigo-500/20">
                {paste.language || "javascript"}
              </span>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                Created {formatDate(paste.createdAt)}
              </span>
              {paste.views !== undefined && (
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  {paste.views} Views
                </span>
              )}
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center gap-2 flex-wrap">
            <Link
              to={`/?pasteId=${paste._id}`}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border border-slate-700"
            >
              <Edit className="w-4 h-4" /> Edit
            </Link>
            
            <button
              onClick={handleCopy}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border border-slate-700"
            >
              <Copy className="w-4 h-4" /> Copy
            </button>

            <button
              onClick={() => setIsShareOpen(true)}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border border-slate-700"
            >
              <Share2 className="w-4 h-4 text-purple-400" /> Share
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/30"
            >
              <Download className="w-4 h-4" /> Download
            </button>
          </div>
        </div>

        {/* Tags */}
        {paste.tags && paste.tags.length > 0 && (
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-indigo-400" />
            <div className="flex flex-wrap gap-1.5">
              {paste.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 text-xs font-medium bg-slate-900 text-indigo-300 rounded-lg border border-slate-800"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Code View Window */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950/90 shadow-2xl">
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 text-xs font-mono text-slate-400">
                {paste.title || "snippet"}.{paste.language === "javascript" ? "js" : paste.language}
              </span>
            </div>
            <span className="text-xs font-mono text-indigo-400 uppercase font-semibold">
              {paste.language || "code"}
            </span>
          </div>

          {/* Code Content */}
          <div className="p-6 overflow-x-auto">
            <pre className="font-mono text-sm text-slate-200 leading-relaxed whitespace-pre select-all">
              {paste.content}
            </pre>
          </div>
        </div>

        {/* Stats */}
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
              <Code className="w-4 h-4" />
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

        {/* Share Modal */}
        <ShareModal
          paste={paste}
          isOpen={isShareOpen}
          onClose={() => setIsShareOpen(false)}
        />

      </div>
    </div>
  );
};

export default ViewPaste;
