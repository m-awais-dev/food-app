import React, { useMemo, useState } from "react";
import { useMenuData } from "../../hooks/useMenuData";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import MenuList from "./MenuList";
import CartSidebar from "./CartSidebar";
import NoItemsFound from "./NoItemsFound";

const MenuPage = () => {
  const { data, isLoading, isError } = useMenuData();
  const menus = data?.menus || [];
  const categories = data?.categories || [];
  const subcategories = data?.subcategories || [];
  const flavours = data?.flavours || [];

  const [search, setSearch] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [activeSubcategoryId, setActiveSubcategoryId] = useState(null);
  const [activeFlavourId, setActiveFlavourId] = useState(null);

  const filtered = useMemo(() => {
    return menus.filter((m) => {
      const matchCategory =
        !activeCategoryId ||
        Number(m.manu_category_id) === Number(activeCategoryId);

      const matchSubCategory =
        !activeSubcategoryId ||
        Number(m.manu_subcategory_id) === Number(activeSubcategoryId);

      const matchFlavour =
        !activeFlavourId || Number(m.flavour_id) === Number(activeFlavourId);

      const matchSearch =
        !search.trim() ||
        (m.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (m.description || "").toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSubCategory && matchFlavour && matchSearch;
    });
  }, [menus, activeCategoryId, activeSubcategoryId, activeFlavourId, search]);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 flex gap-8">
      <div className="flex-1">
        <SearchBar value={search} onChange={setSearch} />

        {/* ✅ Category + Subcategory + Flavour filter in one */}
        <CategoryFilter
          categories={categories}
          subcategories={subcategories}
          // ✅ Only show flavours that belong to the selected subcategory
          flavours={flavours.filter(
            (f) =>
              !activeSubcategoryId ||
              f.manu_subcategory_id === activeSubcategoryId
          )}
          activeCategoryId={activeCategoryId}
          onSelectCategory={(id) => {
            setActiveCategoryId(id);
            setActiveSubcategoryId(null);
            setActiveFlavourId(null);
          }}
          activeSubcategoryId={activeSubcategoryId}
          onSelectSubcategory={(id) => {
            setActiveSubcategoryId(id);
            setActiveFlavourId(null);
          }}
          activeFlavourId={activeFlavourId}
          onSelectFlavour={setActiveFlavourId}
        />

        {/* ✅ Conditional Rendering */}
        {isLoading ? (
          <div className="py-20 text-center">Loading...</div>
        ) : isError ? (
          <div className="py-20 text-center text-red-500">Failed to load</div>
        ) : filtered.length === 0 ? (
          <NoItemsFound />
        ) : (
          <MenuList items={filtered} />
        )}
      </div>

      <div className="w-80 sticky shrink-0 top-6 self-start h-fit">
        <CartSidebar />
      </div>
    </div>
  );
};

export default MenuPage;
