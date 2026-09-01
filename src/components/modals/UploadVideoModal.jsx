import React, { useState } from "react";
import { X, Upload } from "lucide-react";

export default function UploadVideoModal({ isOpen, onClose, onUpload, user }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    onUpload({
      id: Date.now().toString(),
      title,
      description,
      thumbnail: thumbnail || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      views: "0",
      uploadedAt: "Just now",
      duration: "05:00",
      channelName: user?.email ? user.email.split("@")[0] : "My Channel",
      comments: []
    });

    setTitle("");
    setDescription("");
    setThumbnail("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#121418] border border-gray-800 w-full max-w-md rounded-xl p-6 text-white relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
        <h2 className="text-base font-bold mb-4 flex items-center gap-2"><Upload className="w-5 h-5 text-blue-500" /> Create / Upload Video</h2>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block text-gray-400 mb-1">Video Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-600"
              placeholder="Enter video title"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-1">Description</label>
            <textarea
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-600"
              placeholder="What is this video about?"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-1">Thumbnail Image URL</label>
            <input
              type="url"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-600"
              placeholder="https://..."
            />
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-2.5 rounded-lg font-semibold text-white transition mt-2">
            Publish Video
          </button>
        </form>
      </div>
    </div>
  );
}