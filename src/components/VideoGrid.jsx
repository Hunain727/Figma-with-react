import { Edit2, Trash2, Play, ThumbsUp } from "lucide-react";

export default function VideoGrid({ videos, onPlayVideo, onEditClick, onDeleteClick, onToggleLike }) {
  if (!videos?.length) return <div className="text-center py-16 text-gray-400 text-xs">No videos found.</div>;
  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {videos.map((video) => <div key={video.id} className="bg-[#121418] border border-gray-800 rounded-xl overflow-hidden group hover:border-gray-700 transition">
      <div className="relative aspect-video bg-black cursor-pointer overflow-hidden" onClick={() => onPlayVideo(video)}>
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded font-mono">{video.duration || "0:00"}</span>
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition"><div className="w-10 h-10 rounded-full bg-blue-600/90 text-white flex items-center justify-center"><Play className="w-5 h-5 fill-white ml-0.5" /></div></div>
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-2"><h3 onClick={() => onPlayVideo(video)} className="text-xs font-semibold text-white line-clamp-2 cursor-pointer hover:text-blue-400">{video.title}</h3><div className="flex gap-1"><button onClick={() => onEditClick(video)} className="p-1.5 text-gray-400 hover:text-blue-400"><Edit2 className="w-3.5 h-3.5" /></button><button onClick={() => onDeleteClick(video.id)} className="p-1.5 text-gray-400 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button></div></div>
        <p className="text-[11px] text-gray-400 font-medium">{video.channelName || "My Channel"}</p>
        <p className="text-[10px] text-gray-500 mt-0.5">{video.views} views · {video.uploadedAt}</p>
        <button onClick={() => onToggleLike?.(video.id)} className={`mt-2 flex items-center gap-1 text-[10px] ${video.liked ? "text-sky-400" : "text-gray-500 hover:text-sky-400"}`}><ThumbsUp className={`w-3.5 h-3.5 ${video.liked ? "fill-current" : ""}`} /> {video.likes?.toLocaleString() || 0}</button>
      </div>
    </div>)}
  </div>;
}
