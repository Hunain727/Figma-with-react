import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import VideoGrid from "../components/VideoGrid";
import VideoList from "../components/VideoList";

export default function AdminDashboard({
  videos,
  onPlayVideo,
  onEditClick,
  onDeleteClick,
  onOpenUpload,
}) {
  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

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
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          viewMode={viewMode}
          setViewMode={setViewMode}
          onOpenUpload={onOpenUpload}
        />

        <main className="p-6">
          {viewMode === "grid" ? (
            <VideoGrid
              videos={filteredVideos}
              onPlayVideo={onPlayVideo}
              onEditClick={onEditClick}
              onDeleteClick={onDeleteClick}
            />
          ) : (
            <VideoList
              videos={filteredVideos}
              onPlayVideo={onPlayVideo}
              onEditClick={onEditClick}
              onDeleteClick={onDeleteClick}
            />
          )}
        </main>
      </div>
    </div>
  );
}