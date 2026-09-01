import React, { useState } from "react";
import { Camera, Save, CheckCircle2 } from "lucide-react";

export default function Settings({ onOpenCropModal }) {
  const [bannerUrl, setBannerUrl] = useState("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop");
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 text-white space-y-8">
      <div>
        <h1 className="text-xl font-bold">Account Settings</h1>
        <p className="text-xs text-gray-400 mt-1">Manage your channel banner and account preferences.</p>
      </div>

      {/* Header Banner Section */}
      <div className="bg-[#121418] border border-gray-800 rounded-xl p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-200">Header Banner Settings</h2>
          <p className="text-xs text-gray-400 mt-0.5">Customize how your banner looks at the top of your channel.</p>
        </div>

        {/* Current Banner Preview */}
        <div className="relative w-full h-40 bg-gray-900 rounded-lg overflow-hidden border border-gray-800 group">
          <img src={bannerUrl} alt="Header Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
            <button
              onClick={onOpenCropModal}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
            >
              <Camera className="w-4 h-4" />
              Change Header Banner
            </button>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={onOpenCropModal}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-4 py-2 rounded-lg transition"
          >
            <Camera className="w-4 h-4" />
            Change Header Banner
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-800">
        {isSaved && (
          <span className="text-xs text-green-400 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Changes saved successfully!
          </span>
        )}
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-5 py-2 rounded-lg transition"
        >
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>
    </div>
  );
}