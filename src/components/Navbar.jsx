import React from "react";
import { Search, Bell, User, Music2 } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="h-16 border-b border-gray-800 bg-[#121418] px-6 flex items-center justify-between text-white">
      {/* Brand Logo & Title */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 via-blue-500 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <Music2 className="w-4 h-4" strokeWidth={2.5} />
        </div>
        <span className="font-serif font-semibold text-base tracking-wide">Music Ki Duniya</span>
      </div>

      {/* Search Bar */}
      <div className="relative w-full max-w-md hidden md:block">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search videos, creators..."
          className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-600 transition"
        />
      </div>

      {/* User Controls & Profile */}
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg bg-[#1a1d24] border border-gray-800 text-gray-300 hover:text-white hover:bg-gray-800 transition relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 border-l border-gray-800">
          <div className="w-8 h-8 rounded-full bg-gray-700 border border-gray-600 overflow-hidden flex items-center justify-center">
            <User className="w-4 h-4 text-gray-300" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-medium text-white leading-none">Yash Mittal</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Admin</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
