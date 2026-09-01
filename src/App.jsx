import React, { useState, useEffect } from "react";
import AdminDashboard from "./pages/AdminDashboard";
import Settings from "./pages/Settings";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import Support from "./pages/Support";

// Corrected Paths with /modals/ subfolder
import AuthModal from "./components/AuthModal";
import UploadVideoModal from "./components/modals/UploadVideoModal";
import VideoPlayerModal from "./components/modals/VideoPlayerModal";
import EditVideoModal from "./components/modals/EditVideoModal";
import DeleteModal from "./components/modals/DeleteModal";
import CropHeaderModal from "./components/modals/CropHeaderModal";

import { initialVideos } from "./data";
import { auth, onAuthStateChanged, signOut } from "./firebase";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [videos, setVideos] = useState(initialVideos);
  const [user, setUser] = useState(null);

  // Modal States
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isCropOpen, setIsCropOpen] = useState(false);
  
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [editingVideo, setEditingVideo] = useState(null);
  const [deletingVideoId, setDeletingVideoId] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Video Actions
  const handleUploadVideo = (newVideo) => {
    setVideos([newVideo, ...videos]);
  };

  const handleEditVideo = (updatedVideo) => {
    setVideos(videos.map((v) => (v.id === updatedVideo.id ? updatedVideo : v)));
    setEditingVideo(null);
  };

  const handleDeleteVideo = () => {
    setVideos(videos.filter((v) => v.id !== deletingVideoId));
    setDeletingVideoId(null);
  };

  const handleOpenUpload = () => {
    if (!user) {
      setIsAuthOpen(true);
    } else {
      setIsUploadOpen(true);
    }
  };

  return (
    <div className="bg-[#0b0c0e] min-h-screen text-white font-sans">
      {/* Top Header / Navigation */}
      <header className="flex items-center justify-between px-6 py-3 bg-[#121418] border-b border-gray-800">
        <div 
          onClick={() => setCurrentPage("dashboard")} 
          className="flex items-center gap-2 cursor-pointer font-bold text-lg text-blue-500 tracking-wider"
        >
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-black">
            PLAY
          </div>
          PLAY
        </div>

        {/* Page Switcher Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-[#1a1d24] p-1 rounded-lg border border-gray-800 text-xs font-medium">
          {["dashboard", "settings", "support", "privacy", "terms"].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1.5 rounded-md capitalize transition ${
                currentPage === page ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {page === "privacy" ? "Privacy Policy" : page === "terms" ? "Terms" : page}
            </button>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3 text-xs">
              <span className="text-gray-400">{user.email?.split("@")[0]}</span>
              <button
                onClick={() => signOut(auth)}
                className="px-3 py-1.5 bg-red-600/20 text-red-400 hover:bg-red-600 hover:text-white rounded-lg transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthOpen(true)}
              className="px-4 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
            >
              Login / Sign Up
            </button>
          )}
        </div>
      </header>

      {/* Main Active Page View */}
      {currentPage === "dashboard" && (
        <AdminDashboard
          videos={videos}
          onPlayVideo={(v) => setSelectedVideo(v)}
          onEditClick={(v) => setEditingVideo(v)}
          onDeleteClick={(id) => setDeletingVideoId(id)}
          onOpenUpload={handleOpenUpload}
        />
      )}
      {currentPage === "settings" && <Settings onOpenCropModal={() => setIsCropOpen(true)} />}
      {currentPage === "support" && <Support />}
      {currentPage === "privacy" && <PrivacyPolicy />}
      {currentPage === "terms" && <TermsAndConditions />}

      {/* Modals Integration */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

      <UploadVideoModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUpload={handleUploadVideo}
        user={user}
      />

      <VideoPlayerModal
        video={selectedVideo}
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />

      <EditVideoModal
        video={editingVideo}
        isOpen={!!editingVideo}
        onClose={() => setEditingVideo(null)}
        onSave={handleEditVideo}
      />

      <DeleteModal
        isOpen={!!deletingVideoId}
        onClose={() => setDeletingVideoId(null)}
        onConfirm={handleDeleteVideo}
      />

      <CropHeaderModal isOpen={isCropOpen} onClose={() => setIsCropOpen(false)} />
    </div>
  );
}