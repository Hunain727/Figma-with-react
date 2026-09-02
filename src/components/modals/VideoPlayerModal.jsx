import { useState } from "react";
import { X, ThumbsUp, MessageSquare, Send, Share2, Bookmark, Check } from "lucide-react";
import { initialVideos } from "../../data.js";

export default function VideoPlayerModal({ video, videos = [], isOpen, onClose, onPlayVideo, onToggleLike }) {
  const [playingVideo, setPlayingVideo] = useState(video);
  const [comments, setComments] = useState(video?.comments || []);
  const [newComment, setNewComment] = useState("");
  const [isLiked, setIsLiked] = useState(video?.liked || false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isShared, setIsShared] = useState(false);

  if (!isOpen || !video) return null;

  const activeVideo = playingVideo || video;
  const youtubeId = activeVideo.videoUrl?.match(/[?&]v=([^&]+)/)?.[1] || activeVideo.videoUrl?.match(/youtu\.be\/([^?&]+)/)?.[1];
  const availableVideos = [...videos, ...initialVideos].reduce((uniqueVideos, item) => {
    if (!uniqueVideos.some((videoItem) => videoItem.id === item.id)) uniqueVideos.push(item);
    return uniqueVideos;
  }, []);
  const relatedVideos = availableVideos.filter((item) => item.id !== activeVideo.id);

  const handleRelatedVideoClick = (event, relatedVideo) => {
    event.preventDefault();
    event.stopPropagation();
    setPlayingVideo({ ...relatedVideo });
    setComments(relatedVideo.comments || []);
    setIsLiked(relatedVideo.liked || false);
    setIsSaved(false);
    setIsShared(false);
    onPlayVideo?.({ ...relatedVideo });
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { id: Date.now().toString(), user: "You", text: newComment }]);
    setNewComment("");
  };

  const handleShare = async () => {
    const shareData = { title: activeVideo.title, text: activeVideo.description, url: activeVideo.videoUrl };
    if (navigator.share) {
      await navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(activeVideo.videoUrl);
    }
    setIsShared(true);
    window.setTimeout(() => setIsShared(false), 1800);
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-6">
      <div className="bg-[#121418] border border-gray-800 w-full max-w-7xl rounded-xl overflow-hidden text-white max-h-[94vh] overflow-y-auto">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="p-4 sm:p-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-base font-bold truncate pr-4">{activeVideo.title}</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Close video"><X className="w-5 h-5" /></button>
            </div>
          
          <div className="aspect-video bg-black rounded-lg overflow-hidden mb-3">
            {youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                title={activeVideo.title}
                className="w-full h-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={activeVideo.videoUrl} controls autoPlay className="w-full h-full object-contain" />
            )}
          </div>

            <div className="py-3 border-b border-gray-800">
              <h1 className="text-lg font-semibold leading-snug">{activeVideo.title}</h1>
              <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                <div>
                  <p className="text-xs font-semibold text-blue-400">{activeVideo.channelName || "My Channel"}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{activeVideo.views} views • {activeVideo.uploadedAt}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => { setIsLiked(!isLiked); onToggleLike?.(activeVideo.id); }} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${isLiked ? "bg-blue-600 border-blue-600 text-white" : "border-gray-800 text-gray-400 hover:text-white"}`}>
                    <ThumbsUp className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} /> {activeVideo.likes?.toLocaleString() || 0}
                  </button>
                  <button onClick={handleShare} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-800 text-gray-400 hover:text-white">
                    {isShared ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />} {isShared ? "Copied" : "Share"}
                  </button>
                  <button onClick={() => setIsSaved(!isSaved)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${isSaved ? "border-blue-600 text-blue-400" : "border-gray-800 text-gray-400 hover:text-white"}`}>
                    <Bookmark className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} /> {isSaved ? "Saved" : "Save"}
                  </button>
                  <button onClick={() => setIsSubscribed(!isSubscribed)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${isSubscribed ? "bg-gray-800 text-gray-300" : "bg-red-600 hover:bg-red-500 text-white"}`}>{isSubscribed ? "Subscribed" : "Subscribe"}</button>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-300 mt-3">{activeVideo.description}</p>

            <section className="mt-6">
              <div className="flex items-center gap-1.5 pb-3 border-b border-gray-800 text-xs font-bold"><MessageSquare className="w-4 h-4" /> {comments.length} Comments</div>
              <form onSubmit={handleAddComment} className="flex gap-2 py-4 border-b border-gray-800">
                <input type="text" placeholder="Add a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} className="flex-1 bg-[#1a1d24] border border-gray-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-blue-600" />
                <button type="submit" className="bg-blue-600 px-3 py-2 rounded-lg text-white hover:bg-blue-700 transition" aria-label="Post comment"><Send className="w-3.5 h-3.5" /></button>
              </form>
              <div className="space-y-3 pt-4 text-xs">
                {comments.map((c) => <div key={c.id} className="bg-[#16191f] p-3 rounded-lg border border-gray-800/60">
                  <span className="font-semibold text-blue-400 block mb-0.5">{c.user}</span><span className="text-gray-300">{c.text}</span>
                </div>)}
              </div>
            </section>
          </div>

          <aside className="bg-[#16191f] border-t lg:border-t-0 lg:border-l border-gray-800 p-4">
            <h2 className="text-sm font-bold mb-4">Up next <span className="text-gray-500 font-normal">({relatedVideos.length})</span></h2>
            <div className="space-y-3">
              {relatedVideos.map((relatedVideo) => <button type="button" key={relatedVideo.id} onClick={(event) => handleRelatedVideoClick(event, relatedVideo)} className="w-full flex flex-col sm:flex-row gap-3 text-left group">
                <div className="relative w-full sm:w-40 lg:w-32 aspect-video bg-black rounded-lg overflow-hidden shrink-0"><img src={relatedVideo.thumbnail} alt={relatedVideo.title} className="w-full h-full object-cover group-hover:scale-105 transition" /><span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] px-1 py-0.5 rounded">{relatedVideo.duration || "0:00"}</span></div>
                <div className="min-w-0"><h3 className="text-xs font-semibold line-clamp-2 group-hover:text-blue-400">{relatedVideo.title}</h3><p className="text-[10px] text-gray-400 mt-1">{relatedVideo.channelName || "My Channel"}</p><p className="text-[10px] text-gray-500 mt-0.5">{relatedVideo.views} views</p></div>
              </button>)}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
