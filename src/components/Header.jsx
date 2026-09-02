import React from "react";

export default function Header({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  viewMode,
  setViewMode,
  onOpenUpload,
}) {
  const categories = ["All", "Sad", "Romantic", "Heartbreak"];

  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-[#121316] border-b border-gray-800 text-white">
      {/* Search Input */}
      <div className="flex items-center gap-3 w-full md:w-1/3 bg-[#1a1c20] px-3 py-2 rounded-xl border border-gray-800">
        <input
          type="text"
          placeholder="Search videos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent border-none outline-none w-full text-sm text-gray-200 placeholder-gray-500"
        />
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              selectedCategory === cat
                ? "bg-sky-500 text-white"
                : "bg-[#1a1c20] text-gray-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* View Controls */}
      <div className="flex items-center gap-3">
        {viewMode && setViewMode && (
          <div className="flex bg-[#1a1c20] p-1 rounded-lg border border-gray-800 text-xs">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1 rounded-md transition ${
                viewMode === "grid" ? "bg-gray-700 text-white" : "text-gray-400"
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1 rounded-md transition ${
                viewMode === "list" ? "bg-gray-700 text-white" : "text-gray-400"
              }`}
            >
              List
            </button>
          </div>
        )}

      </div>
    </header>
  );
}
