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
  const subsForActive = subcategories.filter(
    (s) => Number(s.manu_category_id) === Number(activeCategoryId)
  );

  const flavoursForActive = flavours.filter(
    (f) =>
      (!activeSubcategoryId && Number(f.category_id) === Number(activeCategoryId)) ||
      Number(f.subcategory_id) === Number(activeSubcategoryId)
  );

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
          className={`px-3 py-2 rounded-md whitespace-nowrap ${
            !activeCategoryId ? "bg-primary text-white" : "bg-white"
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
            className={`px-3 py-2 rounded-md whitespace-nowrap ${
              activeCategoryId === c.id ? "bg-primary text-white" : "bg-white"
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
            className={`px-3 py-2 rounded-md whitespace-nowrap ${
              !activeSubcategoryId ? "bg-primary text-white" : "bg-white"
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
              className={`px-3 py-2 rounded-md whitespace-nowrap ${
                activeSubcategoryId === s.id
                  ? "bg-primary text-white"
                  : "bg-white"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      )}

      {/* 🟠 Flavours */}
      {(activeCategoryId || activeSubcategoryId) && flavoursForActive.length > 0 && (
        <div className="flex items-center gap-3 overflow-x-auto">
          <button
            onClick={() => onSelectFlavour(null)}
            className={`px-3 py-2 rounded-md whitespace-nowrap ${
              !activeFlavourId ? "bg-primary text-white" : "bg-white"
            }`}
          >
            All
          </button>

          {flavoursForActive.map((f) => (
            <button
              key={f.id}
              onClick={() => onSelectFlavour(f.id)}
              className={`px-3 py-2 rounded-md whitespace-nowrap ${
                activeFlavourId === f.id
                  ? "bg-primary text-white"
                  : "bg-white"
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryFilter;
