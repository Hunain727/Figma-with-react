import React from "react";
import { Music2, Home, Heart, History, UserRound, LibraryBig, Users } from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "liked", label: "Liked Videos", icon: Heart },
    { id: "history", label: "History", icon: History },
    { id: "my-account", label: "My Account", icon: UserRound },
    { id: "collection", label: "Collection", icon: LibraryBig },
    { id: "subscribers", label: "Subscribers", icon: Users },
  ];

  return (
    <aside className="hidden md:flex w-64 shrink-0 bg-gradient-to-b from-[#12151d] to-[#0c0e13] p-4 border-r border-gray-800 flex-col gap-2 shadow-2xl shadow-black/20">
      <div className="text-base font-bold text-sky-300 px-3 py-3 flex items-center gap-3">
        <span className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 ring-1 ring-white/20">
          <Music2 className="w-5 h-5" strokeWidth={2.8} />
          <i className="absolute -right-1 -top-1 w-2.5 h-2.5 rounded-full bg-fuchsia-300 border-2 border-[#12151d]" />
        </span>
        <span className="font-serif text-lg tracking-wide">Music Ki Duniya</span>
      </div>
      <p className="px-3 mt-5 text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-500">Your Library</p>
      <nav className="flex flex-col gap-1 mt-2">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition text-left ${
                isActive
                  ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold shadow-lg shadow-blue-900/25"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-sky-400"}`} />
              {item.label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
