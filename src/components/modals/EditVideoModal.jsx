import React, { useState, useEffect } from "react";
import { X, Edit3 } from "lucide-react";

export default function EditVideoModal({ video, isOpen, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (video) {
      setTitle(video.title || "");
      setDescription(video.description || "");
    }
  }, [video]);

  if (!isOpen || !video) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...video, title, description });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#121418] border border-gray-800 w-full max-w-md rounded-xl p-6 text-white relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
        <h2 className="text-base font-bold mb-4 flex items-center gap-2"><Edit3 className="w-5 h-5 text-blue-500" /> Edit Video Details</h2>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block text-gray-400 mb-1">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-1">Description</label>
            <textarea
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-600"
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-2.5 rounded-lg font-semibold text-white transition mt-2">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}