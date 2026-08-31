https://figma-with-react-one.vercel.app/

import React from "react";

export default function VideoGrid({ videos }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {videos.map((video) => (
        <div key={video.id} className="group cursor-pointer">
          <div className="aspect-video rounded-lg overflow-hidden bg-gray-900 mb-3">
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
          <h3 className="text-sm font-semibold text-white line-clamp-2 leading-snug group-hover:text-blue-400 transition">
            {video.title}
          </h3>
          <div className="text-[11px] text-gray-400 flex items-center gap-2 mt-1">
            <span>{video.views}</span>
            <span>•</span>
            <span>{video.time}</span>
          </div>
          <p className="text-[11px] text-gray-500 mt-0.5">{video.author}</p>
        </div>
      ))}
    </div>
  );
}
