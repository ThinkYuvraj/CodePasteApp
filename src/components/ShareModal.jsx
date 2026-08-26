import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { X, Copy, Check, Share2, Download } from "lucide-react";
import toast from "react-hot-toast";

const ShareModal = ({ paste, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  if (!isOpen || !paste) return null;

  const shareUrl = `${window.location.origin}/paste/${paste._id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([paste.content || ""], { type: "text/plain" });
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
    toast.success("File downloaded!");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md p-6 bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl text-white space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">Share Snippet</h3>
              <p className="text-xs text-slate-400 truncate max-w-[220px]">
                {paste.title || "Untitled Paste"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Code */}
        <div className="flex flex-col items-center justify-center space-y-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800">
          <div className="p-3 bg-white rounded-xl shadow-inner">
            <QRCodeSVG value={shareUrl} size={150} level="H" includeMargin={false} />
          </div>
          <span className="text-xs text-slate-400 font-medium">Scan to view on mobile</span>
        </div>

        {/* Copy Link Input */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Shareable URL
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-300 focus:outline-none select-all font-mono"
            />
            <button
              onClick={handleCopyLink}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20"
            >
              {copied ? <Check className="w-4 h-4 text-green-300" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        {/* Extra Actions */}
        <div className="flex justify-between items-center pt-2">
          <button
            onClick={handleDownload}
            className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 border border-slate-700/60"
          >
            <Download className="w-4 h-4" /> Download Raw Code
          </button>
        </div>

      </div>
    </div>
  );
};

export default ShareModal;
