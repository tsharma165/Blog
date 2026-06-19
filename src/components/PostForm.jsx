// ─────────────────────────────────────────────
//  PostForm.jsx
//  A form used for BOTH creating and editing posts.
//  If "existingPost" is passed → Edit mode.
//  If nothing is passed → Create mode.
// ─────────────────────────────────────────────

import { useState } from "react";
import categories from "../data/categories";

function PostForm({ existingPost, onSave, onCancel }) {
  // Pre-fill fields if editing, otherwise start empty
  const [title,    setTitle]    = useState(existingPost?.title    || "");
  const [category, setCategory] = useState(existingPost?.category || "General");
  const [image,    setImage]    = useState(existingPost?.image    || "");
  const [content,  setContent]  = useState(existingPost?.content  || "");
  const [error,    setError]    = useState("");

  const isEditing = Boolean(existingPost);

  function handleSubmit() {
    // Basic validation — title and content are required
    if (!title.trim()) {
      setError("Please add a title.");
      return;
    }
    if (!content.trim()) {
      setError("Please add some content.");
      return;
    }

    // Build the post object and send it up to App.jsx
    onSave({
      id:       existingPost?.id || Date.now(), // new posts get a unique number id
      title:    title.trim(),
      category,
      image:    image.trim(),
      content:  content.trim(),
      date:     existingPost?.date || new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {isEditing ? "✏️ Edit Post" : "📝 New Post"}
      </h2>

      {/* Error message */}
      {error && (
        <div className="bg-red-50 text-red-500 text-sm rounded-xl px-4 py-3 mb-5">
          {error}
        </div>
      )}

      {/* Title */}
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Title <span className="text-red-400">*</span>
      </label>
      <input
        type="text"
        value={title}
        onChange={(e) => { setTitle(e.target.value); setError(""); }}
        placeholder="Enter your post title…"
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 mb-5 focus:outline-none focus:ring-2 focus:ring-gray-900"
      />

      {/* Category */}
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Category
      </label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 mb-5 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900"
      >
        {categories.map((c) => (
          <option key={c.name} value={c.name}>{c.name}</option>
        ))}
      </select>

      {/* Image URL (optional) */}
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Image URL <span className="text-gray-400 font-normal">(optional)</span>
      </label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        placeholder="https://example.com/photo.jpg"
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 mb-5 focus:outline-none focus:ring-2 focus:ring-gray-900"
      />

      {/* Image preview */}
      {image && (
        <img
          src={image}
          alt="Preview"
          className="w-full h-40 object-cover rounded-xl mb-5"
          onError={(e) => { e.target.style.display = "none"; }}
        />
      )}

      {/* Content */}
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Content <span className="text-red-400">*</span>
      </label>
      <textarea
        value={content}
        onChange={(e) => { setContent(e.target.value); setError(""); }}
        placeholder="Write your post here…"
        rows={8}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 mb-6 focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
      />

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          className="flex-1 bg-gray-900 text-white rounded-xl py-3 font-semibold hover:bg-gray-700 transition-colors"
        >
          {isEditing ? "Save Changes" : "Publish Post"}
        </button>
        <button
          onClick={onCancel}
          className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-3 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default PostForm;
