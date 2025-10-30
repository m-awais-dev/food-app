import React from "react";
import MenuCard from "./MenuCard";

const MenuList = ({ items }) => {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ">
      {items.map((it) => (
        <MenuCard key={it.id} item={it} />
      ))}
    </div>
  );
};

export default MenuList;
