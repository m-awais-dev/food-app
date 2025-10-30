import React from "react";

const CategoryFilter = ({
  categories = [],
  subcategories = [],
  flavours = [],
  activeCategoryId,
  onSelectCategory,
  activeSubcategoryId,
  onSelectSubcategory,
  activeFlavourId,
  onSelectFlavour,
}) => {
  // 🟢 Subcategories only for selected category
  const subsForActive = subcategories.filter(
    (s) => Number(s.manu_category_id) === Number(activeCategoryId)
  );

  // 🟠 Flavours only for selected category + subcategory (if selected)
  const flavoursForActive = flavours.filter((f) => {
    if (!activeCategoryId) return false; // no category selected, no flavours

    // if subcategory selected → must match both
    if (activeSubcategoryId) {
      return (
        Number(f.manu_category_id) === Number(activeCategoryId) &&
        Number(f.manu_subcategory_id) === Number(activeSubcategoryId)
      );
    }

    // otherwise show only flavours with same category and no subcategory
    return (
      Number(f.manu_category_id) === Number(activeCategoryId) &&
      (!f.manu_subcategory_id || f.manu_subcategory_id === 0)
    );
  });

  return (
    <div className="mb-6 space-y-4">
      {/* 🟢 Categories */}
      <div className="flex items-center gap-3 overflow-x-auto">
        <button
          onClick={() => {
            onSelectCategory(null);
            onSelectSubcategory(null);
            onSelectFlavour(null);
          }}
          className={`px-3 py-2 rounded-md whitespace-nowrap border ${
            !activeCategoryId
              ? "bg-primary text-white border-primary"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          All
        </button>

        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              onSelectCategory(c.id);
              onSelectSubcategory(null);
              onSelectFlavour(null);
            }}
            className={`px-3 py-2 rounded-md whitespace-nowrap border ${
              activeCategoryId === c.id
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* 🟣 Subcategories */}
      {activeCategoryId && subsForActive.length > 0 && (
        <div className="flex items-center gap-3 overflow-x-auto">
          <button
            onClick={() => {
              onSelectSubcategory(null);
              onSelectFlavour(null);
            }}
            className={`px-3 py-2 rounded-md whitespace-nowrap border ${
              !activeSubcategoryId
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            All
          </button>

          {subsForActive.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                onSelectSubcategory(s.id);
                onSelectFlavour(null);
              }}
              className={`px-3 py-2 rounded-md whitespace-nowrap border ${
                activeSubcategoryId === s.id
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      )}

      {/* 🧡 Flavours */}
      {flavoursForActive.length > 0 && (
        <div className="flex items-center gap-3 overflow-x-auto">
          <button
            onClick={() => onSelectFlavour(null)}
            className={`px-3 py-2 rounded-md whitespace-nowrap border ${
              !activeFlavourId
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            All
          </button>

          {flavoursForActive.map((f) => (
            <button
              key={f.id}
              onClick={() => onSelectFlavour(f.id)}
              className={`px-3 py-2 rounded-md whitespace-nowrap border flex items-center gap-2 ${
                activeFlavourId === f.id
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {f.image && (
                <img
                  src={`https://backend.mykaptaan.com${f.image}`}
                  alt={f.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              )}
              {f.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryFilter;
