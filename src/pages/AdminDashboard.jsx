import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import VideoGrid from "../components/VideoGrid";
import VideoList from "../components/VideoList";
import MyChannel from "./MyChannel";
import LibrarySettings from "../components/LibrarySettings";

export default function AdminDashboard({
  videos,
  onPlayVideo,
  onEditClick,
  onDeleteClick,
  onOpenUpload,
  user,
  onOpenAuth,
  onToggleLike,
}) {
  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState("home");

  // Filter Videos by Search and Category
  const filteredVideos = videos.filter((video) => {
    const matchesSearch = video.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || video.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex h-screen bg-[#0b0c0e] text-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {activeTab === "home" && <><Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} viewMode={viewMode} setViewMode={setViewMode} onOpenUpload={onOpenUpload} /><main className="p-6">{viewMode === "grid" ? <VideoGrid videos={filteredVideos} onPlayVideo={onPlayVideo} onEditClick={onEditClick} onDeleteClick={onDeleteClick} onToggleLike={onToggleLike} /> : <VideoList videos={filteredVideos} onPlayVideo={onPlayVideo} onEditClick={onEditClick} onDeleteClick={onDeleteClick} />}</main></>}
        {activeTab === "my-account" && <MyChannel user={user} videos={videos} onPlayVideo={onPlayVideo} onEditClick={onEditClick} onDeleteClick={onDeleteClick} onOpenUpload={onOpenUpload} onOpenAuth={onOpenAuth} onToggleLike={onToggleLike} />}
        {["liked", "history", "collection", "subscribers"].includes(activeTab) && <LibrarySettings section={activeTab} user={user} onOpenAuth={onOpenAuth} />}
      </div>
    </div>
  );
}
