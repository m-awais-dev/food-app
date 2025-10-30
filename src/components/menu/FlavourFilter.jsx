import React from "react";

const FlavourFilter = ({ flavours = [], activeFlavour, onSelectFlavour }) => {
  return (
    <div className="mb-6">
      <h4 className="font-semibold text-gray-700 mb-2">Flavours</h4>
      <div className="flex gap-3 overflow-x-auto">
        <button
          onClick={() => onSelectFlavour(null)}
          className={`px-3 py-2 rounded-md ${
            !activeFlavour ? "bg-primary text-white" : "bg-white border"
          }`}
        >
          All
        </button>

        {flavours.map((f) => (
          <button
            key={f}
            onClick={() => onSelectFlavour(f)}
            className={`px-3 py-2 rounded-md whitespace-nowrap ${
              activeFlavour === f ? "bg-primary text-white" : "bg-white border"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FlavourFilter;
