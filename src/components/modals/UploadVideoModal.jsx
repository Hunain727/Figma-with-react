import React, { useState } from "react";
import { X, Upload, Link, ImagePlus, FileVideo } from "lucide-react";

export default function UploadVideoModal({ isOpen, onClose, onUpload, user }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [uploadMethod, setUploadMethod] = useState("url");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoFile, setVideoFile] = useState(null);

  if (!isOpen) return null;

  const formatDuration = (seconds) => {
    const totalSeconds = Math.max(0, Math.floor(seconds || 0));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const remainingSeconds = totalSeconds % 60;
    return hours > 0
      ? `${hours}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`
      : `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  const readDuration = (source) => new Promise((resolve) => {
    const media = document.createElement("video");
    media.preload = "metadata";
    media.onloadedmetadata = () => resolve(formatDuration(media.duration));
    media.onerror = () => resolve("0:00");
    media.src = source;
  });

  const createThumbnail = (source) => new Promise((resolve) => {
    const media = document.createElement("video");
    media.preload = "metadata";
    media.muted = true;
    media.onloadeddata = () => { media.currentTime = Math.min(1, media.duration / 2 || 0); };
    media.onseeked = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = media.videoWidth || 640;
        canvas.height = media.videoHeight || 360;
        canvas.getContext("2d").drawImage(media, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      } catch { resolve(""); }
    };
    media.onerror = () => resolve("");
    media.src = source;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || (uploadMethod === "url" && !videoUrl) || (uploadMethod === "gallery" && !videoFile)) return;

    const uploadedVideoUrl = uploadMethod === "gallery" ? URL.createObjectURL(videoFile) : videoUrl;
    const duration = await readDuration(uploadedVideoUrl);
    const generatedThumbnail = await createThumbnail(uploadedVideoUrl);

    await onUpload({
      id: Date.now().toString(),
      title,
      description,
      thumbnail: generatedThumbnail || thumbnail || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop",
      videoUrl: uploadedVideoUrl,
      views: "0",
      likes: Math.floor(Math.random() * 900) + 100,
      subscribers: `${Math.floor(Math.random() * 90) + 10}K subscribers`,
      uploadedAt: "Just now",
      duration,
      category: "All",
      channelName: user?.email ? user.email.split("@")[0] : "My Channel",
      userId: user?.uid,
      author: user?.email,
      channelImage: user?.photoURL || "",
      comments: []
    }, videoFile);

    setTitle("");
    setDescription("");
    setThumbnail("");
    setVideoUrl("");
    setVideoFile(null);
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
            <label className="block text-gray-400 mb-2">Video Source</label>
            <div className="grid grid-cols-2 gap-2 mb-3 rounded-lg bg-[#1a1d24] p-1">
              <button type="button" onClick={() => setUploadMethod("url")} className={`flex justify-center items-center gap-1.5 py-2 rounded-md transition ${uploadMethod === "url" ? "bg-blue-600 text-white" : "text-gray-400"}`}><Link className="w-3.5 h-3.5" /> Video URL</button>
              <button type="button" onClick={() => setUploadMethod("gallery")} className={`flex justify-center items-center gap-1.5 py-2 rounded-md transition ${uploadMethod === "gallery" ? "bg-blue-600 text-white" : "text-gray-400"}`}><ImagePlus className="w-3.5 h-3.5" /> Gallery</button>
            </div>
            {uploadMethod === "url" ? (
              <input type="url" required value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg p-2.5 text-white outline-none focus:border-blue-600" placeholder="https://example.com/video.mp4" />
            ) : (
              <label className="block border border-dashed border-gray-700 hover:border-blue-500 rounded-lg p-4 text-center cursor-pointer transition">
                <FileVideo className="w-5 h-5 mx-auto text-blue-400 mb-1" />
                <span className="text-gray-300">Choose a video from gallery</span>
                <span className="block text-gray-500 mt-1">{videoFile ? videoFile.name : "MP4, WebM, MOV"}</span>
                <input type="file" accept="video/*" required onChange={(e) => setVideoFile(e.target.files?.[0] || null)} className="hidden" />
              </label>
            )}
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
