// ─────────────────────────────────────────────
//  EmptyState.jsx
//  Shown when there are no posts to display —
//  either the list is empty or search found nothing.
// ─────────────────────────────────────────────

function EmptyState({ isSearching }) {
  return (
    <div className="text-center py-24 text-gray-400">
      <p className="text-6xl mb-4">📭</p>
      <p className="text-lg font-semibold text-gray-500">No posts found</p>
      <p className="text-sm mt-2">
        {isSearching
          ? "Try a different search term."
          : "Click '+ New Post' to write your first one!"}
      </p>
    </div>
  );
}

export default EmptyState;
