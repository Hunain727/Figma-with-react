import React from "react";
import {
  Home,
  ThumbsUp,
  History,
  Folder,
  Bookmark,
  Users,
  HelpCircle,
  Settings,
  Search,
  MoreVertical,
  Play
} from "lucide-react";
import { videos } from "./data";

const iconMap = {
  Home,
  ThumbsUp,
  History,
  Folder,
  Bookmark,
  Users,
  HelpCircle,
  Settings,
};

export default function App() {
  return (
    <div className="flex h-screen bg-[#0b0c0e] text-gray-200 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 border-r border-gray-800 flex flex-col justify-between p-4 bg-[#0d0f12]">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8 px-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">
              <Play className="w-4 h-4 fill-white" />
            </div>
            <span className="font-bold tracking-wide text-sm">PLAY</span>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {[
              { label: "Home", icon: "Home", active: true },
              { label: "Liked Videos", icon: "ThumbsUp" },
              { label: "History", icon: "History" },
              { label: "My content", icon: "Folder" },
              { label: "Collection", icon: "Bookmark" },
              { label: "Subscribers", icon: "Users" },
            ].map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <button
                  key={item.label}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition ${
                    item.active
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-gray-800 pt-4 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-gray-400 hover:bg-gray-800/50 hover:text-white">
            <HelpCircle className="w-4 h-4" />
            Support
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-gray-400 hover:bg-gray-800/50 hover:text-white">
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Navbar */}
        <header className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-[#0d0f12] sticky top-0 z-10">
          <div className="flex-1 max-w-md relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-[#16181d] border border-gray-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gray-700"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="text-gray-400 hover:text-white">
              <MoreVertical className="w-4 h-4" />
            </button>
            <button className="text-xs text-gray-300 hover:text-white font-medium">
              Log in
            </button>
            <button className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-4 py-1.5 rounded-lg font-medium transition">
              Sign up
            </button>
          </div>
        </header>

        {/* Video Grid Section */}
        <main className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {videos.map((video) => (
              <div
                key={video.id}
                className="bg-[#121418] border border-gray-800/60 rounded-xl overflow-hidden hover:border-gray-700 transition cursor-pointer group"
              >
                <div className="aspect-video w-full overflow-hidden bg-gray-900 relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-xs font-semibold text-white line-clamp-2 leading-snug mb-2">
                    {video.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gray-700 overflow-hidden flex-shrink-0">
                      <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                        alt="avatar"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="text-[11px] text-gray-400 truncate">
                      <span>{video.views}</span> • <span>{video.time}</span>
                      <p className="text-gray-400 font-medium">{video.author}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}