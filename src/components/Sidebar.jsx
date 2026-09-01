import React from "react";
import { Home, ThumbsUp, History, Folder, Bookmark, Users, HelpCircle, Settings } from "lucide-react";

export default function Sidebar({ activeTab = "home", setActiveTab }) {
  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "liked", label: "Liked Videos", icon: ThumbsUp },
    { id: "history", label: "History", icon: History },
    { id: "my-content", label: "My content", icon: Folder },
    { id: "collection", label: "Collection", icon: Bookmark },
    { id: "subscribers", label: "Subscribers", icon: Users },
  ];

  return (
    <aside className="w-56 bg-[#121418] border-r border-gray-800 flex flex-col justify-between min-h-screen p-4 text-xs">
      <div className="space-y-6">
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab && setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition ${
                  isActive ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-gray-800 pt-4 space-y-1">
        <button 
          onClick={() => setActiveTab && setActiveTab("support")}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition ${
            activeTab === "support" ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Support</span>
        </button>
        <button 
          onClick={() => setActiveTab && setActiveTab("settings")}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition ${
            activeTab === "settings" ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white"
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Setting</span>
        </button>
      </div>
    </aside>
  );
}