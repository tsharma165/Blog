// ─────────────────────────────────────────────
//  App.jsx  —  Main file
//
//  This is the "brain" of the app.
//  It holds all the data (posts) and decides
//  which screen to show: list, read, or form.
//
//  Project structure:
//  src/
//  ├── data/
//  │   ├── posts.js          ← starter blog posts
//  │   └── categories.js     ← category list + colors
//  ├── components/
//  │   ├── Header.jsx        ← top bar
//  │   ├── SearchBar.jsx     ← search input
//  │   ├── CategoryBadge.jsx ← colored category label
//  │   ├── PostCard.jsx      ← card in the list
//  │   ├── PostView.jsx      ← full post page
//  │   ├── PostForm.jsx      ← create / edit form
//  │   └── EmptyState.jsx    ← shown when no posts
//  └── App.jsx               ← YOU ARE HERE
// ─────────────────────────────────────────────

import { useState } from "react";

import starterPosts from "./data/posts";

import Header     from "./components/Header";
import SearchBar  from "./components/SearchBar";
import PostCard   from "./components/PostCard";
import PostView   from "./components/PostView";
import PostForm   from "./components/PostForm";
import EmptyState from "./components/EmptyState";

function App() {
  // ── State (data that can change) ────────────
  const [posts,     setPosts]     = useState(starterPosts); // all blog posts
  const [view,      setView]      = useState("list");       // which screen: "list" | "read" | "form"
  const [selected,  setSelected]  = useState(null);         // the post we are reading or editing
  const [isEditing, setIsEditing] = useState(false);        // are we editing (true) or creating (false)?
  const [search,    setSearch]    = useState("");            // search text

  // ── Filtered posts (for search) ─────────────
  // This runs every time "posts" or "search" changes.
  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.content.toLowerCase().includes(search.toLowerCase())
  );

  // ── Handlers (functions that respond to actions) ──

  // Open a post to read it fully
  function handleRead(post) {
    setSelected(post);
    setView("read");
  }

  // Open the form for a new post
  function handleNewPost() {
    setSelected(null);
    setIsEditing(false);
    setView("form");
  }

  // Open the form to edit an existing post
  function handleEdit(post) {
    setSelected(post);
    setIsEditing(true);
    setView("form");
  }

  // Delete a post (after confirmation)
  function handleDelete(id) {
    const confirmed = window.confirm("Are you sure you want to delete this post?");
    if (!confirmed) return;
    setPosts((prev) => prev.filter((p) => p.id !== id));
    setView("list"); // go back to list after deleting
  }

  // Save a new or edited post
  function handleSave(post) {
    if (isEditing) {
      // Replace the old version of the post with the new one
      setPosts((prev) => prev.map((p) => (p.id === post.id ? post : p)));
    } else {
      // Add the new post to the TOP of the list
      setPosts((prev) => [post, ...prev]);
    }
    setView("list"); // go back to list after saving
  }

  // ── Render ───────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top bar — always visible */}
      <Header
        totalPosts={posts.length}
        onNewPost={handleNewPost}
        showButton={view === "list"} // only show "New Post" button on list screen
      />

      {/* Page content */}
      <main className="px-4 py-8 lg:w-225 lg:mx-auto xl:w-300">

        {/* ── SCREEN 1: List of all posts ── */}
        {view === "list" && (
          <>
            <SearchBar value={search} onChange={setSearch} />

            {filteredPosts.length === 0 ? (
              <EmptyState isSearching={search.length > 0} />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onRead={handleRead}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* ── SCREEN 2: Full post view ── */}
        {view === "read" && selected && (
          <PostView
            post={selected}
            onBack={() => setView("list")}
            onEdit={handleEdit}
          />
        )}

        {/* ── SCREEN 3: Create or Edit form ── */}
        {view === "form" && (
          <PostForm
            existingPost={isEditing ? selected : null}
            onSave={handleSave}
            onCancel={() => setView("list")}
          />
        )}

      </main>
    </div>
  );
}

export default App;
