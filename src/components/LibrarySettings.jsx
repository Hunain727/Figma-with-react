import React, { useState } from "react";
import { Heart, History, ListMusic, Users, Lock, Plus } from "lucide-react";

const sectionContent = {
  liked: { title: "Liked Songs", description: "Your favorite songs are saved here.", icon: Heart, option: "Keep liked songs private" },
  history: { title: "Listening History", description: "Manage the songs you have recently played.", icon: History, option: "Save listening history" },
  collection: { title: "My Collection", description: "Create and manage your playlists in one place.", icon: ListMusic, option: "Show collections on my profile" },
  subscribers: { title: "Subscribers", description: "Manage who can follow your music channel.", icon: Users, option: "Allow new subscribers" },
};

export default function LibrarySettings({ section, user, onOpenAuth }) {
  const [enabled, setEnabled] = useState(true);
  const [playlistName, setPlaylistName] = useState("");
  const [playlists, setPlaylists] = useState([]);
  const details = sectionContent[section];
  const Icon = details.icon;

  const requireAccount = () => {
    if (!user) {
      onOpenAuth();
      return false;
    }
    return true;
  };

  const addPlaylist = () => {
    if (!requireAccount() || !playlistName.trim()) return;
    setPlaylists((current) => [...current, playlistName.trim()]);
    setPlaylistName("");
  };

  return (
    <main className="p-6 max-w-5xl mx-auto w-full text-white">
      <div className="flex items-start gap-4 mb-7">
        <div className="w-11 h-11 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center"><Icon className="w-5 h-5" /></div>
        <div><h1 className="text-xl font-bold">{details.title}</h1><p className="text-sm text-gray-400 mt-1">{details.description}</p></div>
      </div>

      {!user && <div className="mb-5 bg-blue-500/10 border border-blue-500/20 rounded-xl px-4 py-3 text-sm text-blue-200">Sign up or log in to save and manage your {details.title.toLowerCase()}.</div>}

      <section className="bg-[#121418] border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between gap-4">
          <div><h2 className="font-semibold text-sm">{details.option}</h2><p className="text-xs text-gray-500 mt-1">You can change this any time.</p></div>
          <button onClick={() => requireAccount() && setEnabled(!enabled)} className={`w-11 h-6 rounded-full p-1 transition ${enabled ? "bg-sky-500" : "bg-gray-700"}`} aria-label={details.option}><span className={`block w-4 h-4 rounded-full bg-white transition ${enabled ? "translate-x-5" : ""}`} /></button>
        </div>
      </section>

      {section === "collection" && <section className="bg-[#121418] border border-gray-800 rounded-xl p-5 mt-4">
        <h2 className="font-semibold text-sm mb-3">Create a playlist</h2>
        <div className="flex gap-2"><input value={playlistName} onChange={(event) => setPlaylistName(event.target.value)} placeholder="Playlist name" className="flex-1 bg-[#1a1d24] border border-gray-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-sky-500" /><button onClick={addPlaylist} className="bg-sky-500 hover:bg-sky-600 px-3 rounded-lg"><Plus className="w-4 h-4" /></button></div>
        {playlists.length > 0 && <div className="mt-4 space-y-2">{playlists.map((name) => <p key={name} className="text-sm bg-[#1a1d24] rounded-lg px-3 py-2">{name}</p>)}</div>}
      </section>}

      {section === "subscribers" && !user && <button onClick={onOpenAuth} className="mt-4 bg-sky-500 hover:bg-sky-600 text-sm font-medium px-4 py-2 rounded-lg">Create an account to enable subscribers</button>}
      {section === "history" && <button onClick={() => requireAccount()} className="mt-4 text-sm text-red-400 hover:text-red-300">Clear listening history</button>}
      {section === "liked" && <div className="mt-4 text-sm text-gray-500 flex items-center gap-2"><Lock className="w-4 h-4" /> Your liked songs will appear here after you like them.</div>}
    </main>
  );
}
