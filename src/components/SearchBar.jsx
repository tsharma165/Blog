// ─────────────────────────────────────────────
//  SearchBar.jsx
//  A simple search input.
//  The parent (App.jsx) controls the value
//  and gets notified when it changes.
// ─────────────────────────────────────────────

function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="🔍 Search posts by title or content…"
      className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-6 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900"
    />
  );
}

export default SearchBar;
