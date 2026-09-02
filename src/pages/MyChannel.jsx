import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import VideoGrid from "../components/VideoGrid";

export default function MyContent({ user, videos, onPlayVideo, onEditClick, onDeleteClick, onOpenUpload, onOpenAuth, onToggleLike }) {
  const [channelName, setChannelName] = useState("");
  const [createdChannel, setCreatedChannel] = useState("");
  const [channelImage, setChannelImage] = useState("");
  const imageInputRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    setCreatedChannel(localStorage.getItem(`music-ki-duniya-channel-${user.uid}`) || "");
    setChannelImage(localStorage.getItem(`music-ki-duniya-channel-image-${user.uid}`) || user.photoURL || "");
  }, [user]);

  const selectChannelImage = (event) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;
    const reader = new FileReader();
    reader.onload = () => {
      const image = reader.result;
      localStorage.setItem(`music-ki-duniya-channel-image-${user.uid}`, image);
      setChannelImage(image);
    };
    reader.readAsDataURL(file);
  };

  const createChannel = (event) => {
    event.preventDefault();
    if (!channelName.trim() || !user) return;
    const name = channelName.trim();
    localStorage.setItem(`music-ki-duniya-channel-${user.uid}`, name);
    setCreatedChannel(name);
  };

  if (!user) {
    return (
      <main className="p-3 sm:p-6 max-w-3xl mx-auto w-full text-white">
        <div className="bg-[#121418] border border-gray-800 rounded-2xl p-8 text-center">
          <h1 className="text-xl font-bold">Create your music channel</h1>
          <p className="text-sm text-gray-400 mt-2">To create and manage a channel, please sign up or log in first.</p>
          <button onClick={onOpenAuth} className="mt-5 bg-sky-500 hover:bg-sky-600 px-5 py-2.5 rounded-xl text-sm font-medium">Sign Up / Log In</button>
        </div>
      </main>
    );
  }

  if (!createdChannel) {
    return (
      <main className="p-3 sm:p-6 max-w-3xl mx-auto w-full text-white">
        <div className="bg-[#121418] border border-gray-800 rounded-2xl p-7">
          <h1 className="text-xl font-bold">Create your channel</h1>
          <p className="text-sm text-gray-400 mt-1">Choose the name your listeners will see.</p>
          <form onSubmit={createChannel} className="mt-5 flex flex-col sm:flex-row gap-3">
            <input value={channelName} onChange={(event) => setChannelName(event.target.value)} required placeholder="Your channel name" className="flex-1 bg-[#1a1d24] border border-gray-700 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-sky-500" />
            <button className="bg-sky-500 hover:bg-sky-600 px-5 py-2.5 rounded-lg text-sm font-medium">Create Channel</button>
          </form>
        </div>
      </main>
    );
  }

  // Show only videos uploaded by the signed-in user.
  const myVideos = videos.filter((v) => v.userId === user?.uid || v.author === user?.email);

  return (
    <div className="p-3 sm:p-6 text-white max-w-7xl mx-auto">
      {/* Profile Header */}
      <div className="bg-[#18191c] p-6 rounded-2xl border border-gray-800 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 shrink-0 rounded-full bg-sky-500 flex items-center justify-center text-2xl font-bold uppercase overflow-hidden">
            {channelImage ? <img src={channelImage} alt="Channel" className="w-full h-full object-cover" /> : user?.email?.charAt(0) || "U"}
            <button type="button" onClick={() => imageInputRef.current?.click()} aria-label="Change channel image" className="absolute inset-0 bg-black/55 opacity-0 hover:opacity-100 transition flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </button>
            <input ref={imageInputRef} type="file" accept="image/*" onChange={selectChannelImage} className="hidden" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{createdChannel}</h1>
            <p className="text-gray-400 text-sm">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={onOpenUpload}
          className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition"
        >
          + Upload New Video
        </button>
      </div>

      {/* User's Videos Section */}
      <h2 className="text-xl font-semibold mb-4">Uploaded Videos ({myVideos.length})</h2>
      {myVideos.length > 0 ? (
        <VideoGrid
          videos={myVideos}
          onPlayVideo={onPlayVideo}
          onEditClick={onEditClick}
          onDeleteClick={onDeleteClick}
          onToggleLike={onToggleLike}
        />
      ) : (
        <div className="text-center py-16 bg-[#121316] rounded-2xl border border-dashed border-gray-800">
          <p className="text-gray-400 mb-4">You have not uploaded any videos yet.</p>
          <button
            onClick={onOpenUpload}
            className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            Upload Your First Video
          </button>
        </div>
      )}
    </div>
  );
}
