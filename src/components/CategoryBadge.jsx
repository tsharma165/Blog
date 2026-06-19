// ─────────────────────────────────────────────
//  CategoryBadge.jsx
//  A small colored label that shows the category
//  of a blog post (e.g. "Tech", "Writing").
// ─────────────────────────────────────────────

import categories from "../data/categories";

function CategoryBadge({ category }) {
  // Find the matching category object to get its color
  const found = categories.find((c) => c.name === category);
  const colorClass = found ? found.color : "bg-gray-100 text-gray-600";

  return (
    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${colorClass}`}>
      {category}
    </span>
  );
}

export default CategoryBadge;
