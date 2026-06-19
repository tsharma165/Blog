// ─────────────────────────────────────────────
//  PostView.jsx
//  Shows the FULL content of a single blog post.
//  Has a back button and an edit button.
// ─────────────────────────────────────────────

import CategoryBadge from "./CategoryBadge";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PostView({ post, onBack, onEdit }) {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

      {/* Post image */}
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-56 object-cover"
        />
      )}

      <div className="p-8">
        {/* Back button */}
        <button
          onClick={onBack}
          className="text-sm text-gray-400 hover:text-gray-700 mb-6 flex items-center gap-1 transition-colors"
        >
          ← Back to all posts
        </button>

        {/* Category + date */}
        <div className="flex items-center gap-3 mb-4">
          <CategoryBadge category={post.category} />
          <span className="text-xs text-gray-400">{formatDate(post.date)}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{post.title}</h1>

        {/* Full content */}
        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
          {post.content}
        </p>

        {/* Edit button */}
        <button
          onClick={() => onEdit(post)}
          className="mt-8 text-sm border border-gray-200 text-gray-600 rounded-xl px-5 py-2.5 hover:bg-gray-50 transition-colors"
        >
          ✏️ Edit this post
        </button>
      </div>
    </div>
  );
}

export default PostView;
