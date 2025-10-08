import { IoSearch } from "react-icons/io5";

const SearchBar = () => {
  return (
    <div>
      <div className="w-full flex bg-zinc-200 px-2 py-1 md:px-5 md:py-1 rounded-full border-2 border-white text-nowrap hover:bg-white hover:border-[#ec5e95]/60">
        <input
          className="px-2 text-nowrap py-1 w-full  outline-none  rounded-4xl placeholder:text-sm sm:text-lg placeholder:md:text-[17px]"
          type="text"
          placeholder="What type of design are you intrested in?"
        />
        <button className="text-white  bg-[#ec5e95] p-4 rounded-full">
          <IoSearch />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
