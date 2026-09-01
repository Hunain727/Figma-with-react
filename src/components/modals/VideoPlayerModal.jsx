import React, { useState } from "react";
import { X, ThumbsUp, MessageSquare, Send } from "lucide-react";

export default function VideoPlayerModal({ video, isOpen, onClose }) {
  const [comments, setComments] = useState(video?.comments || []);
  const [newComment, setNewComment] = useState("");
  const [isLiked, setIsLiked] = useState(video?.liked || false);

  if (!isOpen || !video) return null;

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { id: Date.now().toString(), user: "You", text: newComment }]);
    setNewComment("");
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#121418] border border-gray-800 w-full max-w-4xl rounded-xl overflow-hidden text-white flex flex-col md:flex-row max-h-[90vh]">
        {/* Left Player Area */}
        <div className="w-full md:w-2/3 p-4 flex flex-col overflow-y-auto">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-bold truncate">{video.title}</h2>
            <button onClick={onClose} className="md:hidden text-gray-400"><X className="w-5 h-5" /></button>
          </div>
          
          <div className="aspect-video bg-black rounded-lg overflow-hidden mb-3">
            <video src={video.videoUrl} controls autoPlay className="w-full h-full object-contain" />
          </div>

          <div className="flex items-center justify-between py-2 border-b border-gray-800">
            <div>
              <p className="text-xs font-semibold text-blue-400">{video.channelName || "My Channel"}</p>
              <p className="text-[10px] text-gray-400">{video.views} views • {video.uploadedAt}</p>
            </div>
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${isLiked ? "bg-blue-600 border-blue-600 text-white" : "border-gray-800 text-gray-400"}`}
            >
              <ThumbsUp className="w-4 h-4" /> {isLiked ? "Liked" : "Like"}
            </button>
          </div>
          <p className="text-xs text-gray-300 mt-3">{video.description}</p>
        </div>

        {/* Right Comments Sidebar */}
        <div className="w-full md:w-1/3 bg-[#16191f] border-t md:border-t-0 md:border-l border-gray-800 p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-gray-800">
            <span className="text-xs font-bold flex items-center gap-1.5"><MessageSquare className="w-4 h-4" /> Comments</span>
            <button onClick={onClose} className="hidden md:block text-gray-400 hover:text-white"><X className="w-5 h-5" /></button>
          </div>

          <div className="flex-1 overflow-y-auto my-3 space-y-3 pr-1 text-xs">
            {comments.map((c) => (
              <div key={c.id} className="bg-[#121418] p-2.5 rounded-lg border border-gray-800/60">
                <span className="font-semibold text-blue-400 block mb-0.5">{c.user}</span>
                <span className="text-gray-300">{c.text}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddComment} className="flex gap-2 pt-2 border-t border-gray-800">
            <input
              type="text"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 bg-[#121418] border border-gray-800 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-blue-600"
            />
            <button type="submit" className="bg-blue-600 px-3 py-1.5 rounded-lg text-white hover:bg-blue-700 transition">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}