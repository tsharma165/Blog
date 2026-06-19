// ─────────────────────────────────────────────
//  Header.jsx
//  The top bar of the app.
//  Shows the blog title, post count,
//  and the "New Post" button (only on list page).
// ─────────────────────────────────────────────

function Header({ totalPosts, onNewPost, showButton }) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
      <div className="px-4 py-4 lg:w-225 lg:mx-auto xl:w-300 flex items-center justify-between">

        {/* Left side: title + post count */}
        <div>
          <h1 className="text-2xl xl:text-4xl font-bold text-gray-900">📝 My Blog</h1>
          <p className="text-xs xl:text-lg text-gray-400 mt-0.5 ml-2">
            {totalPosts} post{totalPosts !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Right side: New Post button — only shown on list screen */}
        {showButton && (
          <button
            onClick={onNewPost}
            className="bg-gray-900 text-white text-sm rounded-xl px-5 py-2.5 font-semibold hover:bg-gray-700 transition-colors"
          >
            + New Post
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
