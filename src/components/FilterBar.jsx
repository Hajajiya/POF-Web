import { Search, SlidersHorizontal } from "lucide-react";

export default function FilterBar({
  search,
  setSearch,
  brand,
  setBrand,
  brands,
}) {
  return (
    <div className="filter-wrapper">

      <div className="search-box">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search cars..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="select-box">
        <SlidersHorizontal size={18} />

        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="All">All Brands</option>

          {brands.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

    </div>
  );
}