import React from "react";
import { Edit2, Trash2, Play } from "lucide-react";

export default function VideoList({ videos, onPlayVideo, onEditClick, onDeleteClick }) {
  if (!videos || videos.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400 text-xs">
        No videos found.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {videos.map((video) => (
        <div
          key={video.id}
          className="bg-[#121418] border border-gray-800 rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group hover:border-gray-700 transition"
        >
          {/* Thumbnail + Details */}
          <div className="flex items-center gap-3 w-full sm:w-auto cursor-pointer" onClick={() => onPlayVideo(video)}>
            <div className="relative w-32 aspect-video bg-black rounded-lg overflow-hidden shrink-0">
              <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
              <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] px-1.5 py-0.5 rounded font-mono">
                {video.duration || "05:00"}
              </span>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-white group-hover:text-blue-400 transition line-clamp-1">
                {video.title}
              </h3>
              <p className="text-[11px] text-gray-400 mt-1">{video.channelName || "My Channel"}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">
                {video.views} views • {video.uploadedAt}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              onClick={() => onPlayVideo(video)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600/10 text-blue-400 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-medium transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Play
            </button>
            <button
              onClick={() => onEditClick(video)}
              className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-800 rounded-lg transition"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDeleteClick(video.id)}
              className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded-lg transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}