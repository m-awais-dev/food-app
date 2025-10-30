import React from "react";

const NoItemsFound = () => (
  <div className="py-20 flex items-start md:items-center justify-between gap-8">
    <div className="max-w-xl">
      <h3 className="text-3xl font-semibold text-gray-900 mb-2">No items found</h3>
      <p className="text-gray-600">Try searching for something else</p>
    </div>
  </div>
);

export default NoItemsFound;
