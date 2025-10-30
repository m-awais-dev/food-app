import React from "react";
import debounce from "lodash.debounce";

const SearchBar = ({ value, onChange }) => {
  const debounced = React.useMemo(
    () =>
      debounce((v) => {
        onChange(v);
      }, 300),
    [onChange]
  );

  React.useEffect(() => {
    return () => debounced.cancel();
  }, [debounced]);

  return (
    <div className="mb-6">
      <div className="relative">
        <input
          defaultValue={value}
          onChange={(e) => debounced(e.target.value)}
          placeholder="Search in menu..."
          className="w-full bg-white border rounded-md py-3 px-4 shadow-sm focus:outline-none"
        />
      </div>
    </div>
  );
};

export default SearchBar;
