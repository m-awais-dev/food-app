import React, { useMemo, useState } from "react";
import { useMenuData } from "../../hooks/useMenuData";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import FlavourFilter from "./FlavourFilter";
import MenuList from "./MenuList";
import CartSidebar from "./CartSidebar";
import NoItemsFound from "./NoItemsFound";

const MenuPage = () => {
  const { data, isLoading, isError } = useMenuData();
  const menus = data?.menus || [];
  const categories = data?.categories || [];
  const subcategories = data?.subcategories || [];

  const [search, setSearch] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [activeSubcategoryId, setActiveSubcategoryId] = useState(null);
  const [activeFlavour, setActiveFlavour] = useState(null);

  // 🧂 Extract unique flavours
  const flavours = [...new Set(menus.map((m) => m.flavour).filter(Boolean))];

  //  Filter logic
  const filtered = useMemo(() => {
    return menus.filter((m) => {
      const matchCategory =
        !activeCategoryId ||
        Number(m.manu_category_id) === Number(activeCategoryId);

      const matchSubCategory =
        !activeSubcategoryId ||
        Number(m.manu_subcategory_id) === Number(activeSubcategoryId);

      const matchFlavour =
        !activeFlavour ||
        (m.flavour || "").toLowerCase() === activeFlavour.toLowerCase();

      const matchSearch =
        !search.trim() ||
        (m.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (m.description || "").toLowerCase().includes(search.toLowerCase());

      return matchCategory && matchSubCategory && matchFlavour && matchSearch;
    });
  }, [menus, activeCategoryId, activeSubcategoryId, activeFlavour, search]);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 flex gap-8">
      {/* Left side: Products */}
      <div className="flex-1">
        <SearchBar value={search} onChange={setSearch} />

        <CategoryFilter
          categories={categories}
          subcategories={subcategories}
          activeCategoryId={activeCategoryId}
          onSelectCategory={(id) => {
            setActiveCategoryId(id);
            setActiveSubcategoryId(null);
          }}
          activeSubcategoryId={activeSubcategoryId}
          onSelectSubcategory={setActiveSubcategoryId}
        />
        {flavours.length > 0 && (
          <FlavourFilter
            flavours={flavours}
            activeFlavour={activeFlavour}
            onSelectFlavour={setActiveFlavour}
          />
        )}

        {isLoading ? (
          <div className="py-20 text-center">Loading...</div>
        ) : isError ? (
          <div className="py-20 text-center text-red-500">
            Failed to load
          </div>
        ) : filtered.length === 0 ? (
          <NoItemsFound />
        ) : (
          <MenuList items={filtered} />
        )}
      </div>

      
      <div className="w-80 sticky shrink-0  self-start h-fit">
        <CartSidebar />
      </div>
    </div>
  );
};

export default MenuPage;
