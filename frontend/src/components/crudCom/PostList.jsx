import React from "react";
import { Eye, Edit2, Trash2 } from "lucide-react";

const PostCard = ({ item, loggedInUserId, handleDelete, navigate }) => {
  // Note: loggedInUserId is passed but not used for visibility - all buttons shown
  return (
    <div
      className="
        group
        relative
        bg-white/10
        backdrop-blur-md
        border
        border-white/20
        shadow-xl
        transition-all
        duration-300
        hover:shadow-2xl
        hover:shadow-purple-500/20
        hover:scale-[1.02]
        overflow-hidden
      "
    >
      {/* Top gradient bar (sharp edges) */}
      <div className="h-1.5 w-full bg-gradient-to-r from-purple-500 to-pink-500" />

      {/* Card Content */}
      <div className="p-5">
        {/* Header: Title + ID badge */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <h2 className="text-xl font-bold text-white break-words flex-1">
            {item.title}
          </h2>
          <span className="bg-white/20 px-2.5 py-1 text-xs font-mono text-purple-200">
            #{item._id?.slice(0, 6)}
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-purple-200 text-sm mb-4 line-clamp-2">
          {item.subtitle}
        </p>

        {/* Content preview */}
        <p className="text-gray-200 text-sm leading-relaxed line-clamp-4 mb-5">
          {item.content}
        </p>

        {/* Three Buttons - all visible, sharp corners */}
        <div className="flex gap-3 mt-2">
          {/* Edit Button */}
          <button
            onClick={() => navigate(`/product/update/${item._id}`)}
            className="
              flex-1
              bg-gradient-to-r from-blue-500 to-indigo-500
              hover:from-blue-600 hover:to-indigo-600
              text-white
              py-2.5
              font-medium
              text-sm
              transition-all
              duration-200
              hover:shadow-lg
              flex
              items-center
              justify-center
              gap-2
            "
          >
            <Edit2 size={16} /> Edit
          </button>

          {/* Delete Button */}
          <button
            onClick={() => handleDelete(item._id)}
            className="
              flex-1
              bg-gradient-to-r from-red-500 to-rose-500
              hover:from-red-600 hover:to-rose-600
              text-white
              py-2.5
              font-medium
              text-sm
              transition-all
              duration-200
              hover:shadow-lg
              flex
              items-center
              justify-center
              gap-2
            "
          >
            <Trash2 size={16} /> Delete
          </button>

          {/* View Details Button */}
          <button
            onClick={() => navigate(`/product/details/${item._id}`)}
            className="
              flex-1
              bg-white/10
              hover:bg-white/20
              border
              border-white/30
              text-white
              py-2.5
              font-medium
              text-sm
              transition-all
              duration-200
              flex
              items-center
              justify-center
              gap-2
              group/btn
            "
          >
            View Details
            <Eye size={16} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;