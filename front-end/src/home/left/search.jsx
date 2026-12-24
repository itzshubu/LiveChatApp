import { FiSearch } from "react-icons/fi";

const Search = ({ value }) => {
  const { searchword, setsearchword } = value;
  return (
    <div className="relative flex-none px-4 pb-3 pt-1">
      <FiSearch
        aria-hidden="true"
        className="pointer-events-none absolute left-7 top-[1.05rem] text-lg text-base-content/70"
      />
      <input
        type="search"
        value={searchword}
        onChange={(e) => setsearchword(e.target.value)}
        aria-label="Search people"
        placeholder="Search people"
        className="text-field !h-11 !pl-10"
      />
    </div>
  );
};

export default Search;
