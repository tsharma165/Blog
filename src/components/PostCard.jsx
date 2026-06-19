// ─────────────────────────────────────────────
//  PostCard.jsx
//  One card shown in the blog post list.
//  Displays: image, category, date, title,
//  a short preview, and action buttons.
// ─────────────────────────────────────────────

import CategoryBadge from "./CategoryBadge";

// Helper: turn "2026-05-20" → "May 20, 2026"
function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PostCard({ post, onRead, onEdit, onDelete }) {
  // Show only the first 100 characters of the content as a preview
  const preview =
    post.content.length > 100
      ? post.content.slice(0, 100) + "…"
      : post.content;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">

      {/* Post image (if available) */}
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-44 object-cover"
        />
      )}

      {/* Card body */}
      <div className="p-5 flex flex-col gap-3 flex-1">

        {/* Category badge + date */}
        <div className="flex items-center justify-between">
          <CategoryBadge category={post.category} />
          <span className="text-xs text-gray-400">{formatDate(post.date)}</span>
        </div>

        {/* Post title */}
        <h2 className="text-lg font-bold text-gray-800 leading-snug">
          {post.title}
        </h2>

        {/* Short preview of the content */}
        <p className="text-gray-500 text-sm leading-relaxed flex-1">{preview}</p>

        {/* Action buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onRead(post)}
            className="flex-1 text-sm bg-gray-900 text-white rounded-xl py-2 hover:bg-gray-700 transition-colors"
          >
            Read
          </button>
          <button
            onClick={() => onEdit(post)}
            className="flex-1 text-sm border border-gray-200 text-gray-600 rounded-xl py-2 hover:bg-gray-50 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(post.id)}
            className="flex-1 text-sm border border-red-100 text-red-400 rounded-xl py-2 hover:bg-red-50 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default PostCard;
